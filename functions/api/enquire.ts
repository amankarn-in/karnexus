/**
 * Cloudflare Pages Function: /api/enquire (and shared handler for /api/leads)
 * Enforces payload size cap, per-IP rate limiting, env-gated Cloudflare Turnstile,
 * Phase 1/2 validation, internal + prospect email delivery, and non-blocking CRM adapter.
 */

import { sendViaGmailSmtp } from './_gmail-smtp';
import {
  EnquiryPayload,
  EmailMessage,
  validateAndPrepareEnquiry,
} from './_enquiry-templates';
import {
  checkRateLimit,
  extractClientIp,
  MAX_LEAD_PAYLOAD_BYTES,
  parseJsonBodyWithLimit,
  verifyTurnstileToken,
} from './_lead-security';
import { dispatchToCrmAdapter } from './_crm-adapter';

export interface PagesLeadEnv {
  GMAIL_USER?: string;
  GMAIL_APP_PASSWORD?: string;
  SMTP_USER?: string;
  SMTP_PASS?: string;
  RESEND_API_KEY?: string;
  BREVO_API_KEY?: string;
  SENDGRID_API_KEY?: string;
  NOTIFICATION_EMAIL?: string;
  FROM_EMAIL?: string;
  TURNSTILE_SECRET_KEY?: string;
  CRM_WEBHOOK_URL?: string;
  CRM_WEBHOOK_SECRET?: string;
  CRM_PROVIDER?: string;
  [key: string]: string | undefined;
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

async function dispatchEmail(
  env: PagesLeadEnv,
  params: { to: string; replyTo: string; message: EmailMessage }
): Promise<{ configured: boolean; provider: string }> {
  const fromEmail = env.FROM_EMAIL?.trim() || 'onboarding@resend.dev';
  const formattedFrom = fromEmail.includes('<') ? fromEmail : `Karnexus <${fromEmail}>`;

  const resendKey = env.RESEND_API_KEY?.trim();
  if (resendKey) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: formattedFrom,
        to: [params.to],
        reply_to: params.replyTo,
        subject: params.message.subject,
        text: params.message.text,
        html: params.message.html,
      }),
    });
    if (!res.ok) {
      const err = await res.text();
      throw new Error(`Resend delivery failed: ${res.status} ${err}`);
    }
    return { configured: true, provider: 'Resend' };
  }

  const gmailUser = (env.GMAIL_USER || env.SMTP_USER)?.trim();
  const gmailPass = (env.GMAIL_APP_PASSWORD || env.SMTP_PASS)?.trim();
  if (gmailUser && gmailPass) {
    await sendViaGmailSmtp({
      user: gmailUser,
      appPassword: gmailPass,
      to: params.to,
      replyTo: params.replyTo,
      subject: params.message.subject,
      text: params.message.text,
      html: params.message.html,
    });
    return { configured: true, provider: 'Gmail SMTP' };
  }

  const brevoKey = env.BREVO_API_KEY?.trim();
  if (brevoKey) {
    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': brevoKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        sender: { name: 'Karnexus', email: fromEmail },
        to: [{ email: params.to }],
        replyTo: { email: params.replyTo },
        subject: params.message.subject,
        textContent: params.message.text,
        htmlContent: params.message.html,
      }),
    });
    if (!res.ok) {
      throw new Error(`Brevo delivery failed: ${res.status}`);
    }
    return { configured: true, provider: 'Brevo' };
  }

  const sendgridKey = env.SENDGRID_API_KEY?.trim();
  if (sendgridKey) {
    const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${sendgridKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        personalizations: [{ to: [{ email: params.to }] }],
        from: { email: fromEmail, name: 'Karnexus' },
        reply_to: { email: params.replyTo },
        subject: params.message.subject,
        content: [
          { type: 'text/plain', value: params.message.text },
          { type: 'text/html', value: params.message.html },
        ],
      }),
    });
    if (!res.ok) {
      throw new Error(`SendGrid delivery failed: ${res.status}`);
    }
    return { configured: true, provider: 'SendGrid' };
  }

  return { configured: false, provider: 'None' };
}

export async function onRequestOptions(): Promise<Response> {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestPost(context: {
  request: Request;
  env: PagesLeadEnv;
}): Promise<Response> {
  const { request, env } = context;

  // 1. Sliding-window per-IP rate limiting
  const clientIp = extractClientIp(request.headers);
  const rateCheck = checkRateLimit(clientIp);
  if (!rateCheck.allowed) {
    return new Response(
      JSON.stringify({
        success: false,
        error:
          'Too many submissions from this network in a short period. Please wait a few minutes or email contact@karnexus.com directly.',
        contactEmail: 'contact@karnexus.com',
      }),
      {
        status: 429,
        headers: {
          'Content-Type': 'application/json',
          'Retry-After': String(rateCheck.retryAfterSeconds),
          ...CORS_HEADERS,
        },
      }
    );
  }

  // 2. Bounded JSON body parsing (<= 32 KB)
  const bodyResult = await parseJsonBodyWithLimit<EnquiryPayload>(
    request,
    MAX_LEAD_PAYLOAD_BYTES
  );
  if (!bodyResult.ok) {
    return new Response(JSON.stringify({ success: false, error: bodyResult.error }), {
      status: bodyResult.status,
      headers: { 'Content-Type': 'application/json', ...CORS_HEADERS },
    });
  }

  const payload = bodyResult.data;

  // 3. Env-gated Cloudflare Turnstile human verification
  const turnstileCheck = await verifyTurnstileToken({
    secretKey: env.TURNSTILE_SECRET_KEY,
    token: payload.turnstileToken,
    remoteIp: clientIp,
  });
  if (!turnstileCheck.verified) {
    return new Response(
      JSON.stringify({
        success: false,
        error: turnstileCheck.error || 'Human verification failed. Please retry.',
      }),
      { status: 400, headers: { 'Content-Type': 'application/json', ...CORS_HEADERS } }
    );
  }

  // 4. Field validation, sanitization & template building
  const prepared = validateAndPrepareEnquiry(payload);
  if (!prepared.ok) {
    return new Response(JSON.stringify({ success: false, error: prepared.error }), {
      status: 400,
      headers: { 'Content-Type': 'application/json', ...CORS_HEADERS },
    });
  }

  const destinationEmail = env.NOTIFICATION_EMAIL?.trim() || 'contact@karnexus.com';

  try {
    // 5. Primary destination: Internal notification email
    const dispatch = await dispatchEmail(env, {
      to: destinationEmail,
      replyTo: prepared.data.prospectEmail,
      message: prepared.data.internalEmail,
    });

    if (!dispatch.configured) {
      return new Response(
        JSON.stringify({
          success: false,
          configured: false,
          error:
            'Online enquiry dispatch is not currently configured on this Cloudflare environment. Please contact us directly at contact@karnexus.com with your project details.',
          contactEmail: 'contact@karnexus.com',
        }),
        { status: 503, headers: { 'Content-Type': 'application/json', ...CORS_HEADERS } }
      );
    }

    // 6. Non-blocking prospect acknowledgement + optional env-gated CRM adapter
    let acknowledgementSent = false;
    try {
      await dispatchEmail(env, {
        to: prepared.data.prospectEmail,
        replyTo: destinationEmail,
        message: prepared.data.acknowledgementEmail,
      });
      acknowledgementSent = true;
    } catch (ackErr: unknown) {
      console.warn('Prospect acknowledgement email skipped/failed:', ackErr);
    }

    const crmResult = await dispatchToCrmAdapter(env, prepared.data.leadRecord);

    return new Response(
      JSON.stringify({
        success: true,
        configured: true,
        provider: dispatch.provider,
        acknowledgementSent,
        crmDelivered: crmResult.delivered,
        submittedAt: prepared.data.submittedAt,
        message: 'Thank you for contacting Karnexus. Your enquiry has been received.',
      }),
      { status: 200, headers: { 'Content-Type': 'application/json', ...CORS_HEADERS } }
    );
  } catch (error: unknown) {
    console.error('Email dispatch error at edge function:', error);
    return new Response(
      JSON.stringify({
        success: false,
        configured: true,
        error:
          'An internal error occurred while dispatching the message. Please contact us directly at contact@karnexus.com.',
        contactEmail: 'contact@karnexus.com',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json', ...CORS_HEADERS } }
    );
  }
}
