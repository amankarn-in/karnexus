import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';
import {
  EnquiryPayload,
  EmailMessage,
  validateAndPrepareEnquiry,
} from './functions/api/_enquiry-templates';
import { checkRateLimit, verifyTurnstileToken } from './functions/api/_lead-security';
import { dispatchToCrmAdapter } from './functions/api/_crm-adapter';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

// Enforce strict 32 KB body ceiling for lead submissions
app.use(express.json({ limit: '32kb' }));

app.get('/api/health', (_req: Request, res: Response) => {
  const hasGmail = Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);
  const hasResend = Boolean(process.env.RESEND_API_KEY);
  const hasBrevo = Boolean(process.env.BREVO_API_KEY);
  const hasSmtp = Boolean(
    process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS
  );
  const isEmailConfigured = hasGmail || hasResend || hasBrevo || hasSmtp;

  res.json({
    status: 'ok',
    service: 'Karnexus API (Cloudflare & Local Dev)',
    provider: hasResend
      ? 'Resend'
      : hasGmail
        ? 'Gmail SMTP'
        : hasBrevo
          ? 'Brevo'
          : hasSmtp
            ? 'SMTP'
            : 'None',
    emailConfigured: isEmailConfigured,
    turnstileEnabled: Boolean(process.env.TURNSTILE_SECRET_KEY?.trim()),
    crmAdapterEnabled: Boolean(process.env.CRM_WEBHOOK_URL?.trim()),
    endpoints: ['/api/leads', '/api/enquire', '/api/health'],
  });
});

async function dispatchServerEmail(params: {
  to: string;
  replyTo: string;
  message: EmailMessage;
}): Promise<{ configured: boolean; provider: string }> {
  const senderEmail = process.env.FROM_EMAIL || 'onboarding@resend.dev';
  const formattedFrom = senderEmail.includes('<') ? senderEmail : `Karnexus <${senderEmail}>`;

  if (process.env.RESEND_API_KEY) {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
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

    if (!resendRes.ok) {
      const errorText = await resendRes.text();
      throw new Error(`Resend delivery failed: ${errorText}`);
    }
    return { configured: true, provider: 'Resend' };
  }

  if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD.replace(/\s+/g, ''),
      },
    });

    await transporter.sendMail({
      from: `"Karnexus" <${process.env.GMAIL_USER}>`,
      to: params.to,
      replyTo: params.replyTo,
      subject: params.message.subject,
      text: params.message.text,
      html: params.message.html,
    });
    return { configured: true, provider: 'Gmail SMTP' };
  }

  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Karnexus" <${senderEmail}>`,
      to: params.to,
      replyTo: params.replyTo,
      subject: params.message.subject,
      text: params.message.text,
      html: params.message.html,
    });
    return { configured: true, provider: 'SMTP' };
  }

  return { configured: false, provider: 'None' };
}

async function handleLeadSubmission(req: Request, res: Response): Promise<void> {
  const clientIp =
    (typeof req.headers['cf-connecting-ip'] === 'string' && req.headers['cf-connecting-ip']) ||
    (typeof req.headers['x-forwarded-for'] === 'string' &&
      req.headers['x-forwarded-for'].split(',')[0]?.trim()) ||
    req.ip ||
    'unknown';

  const rateCheck = checkRateLimit(clientIp);
  if (!rateCheck.allowed) {
    res.setHeader('Retry-After', String(rateCheck.retryAfterSeconds));
    res.status(429).json({
      success: false,
      error:
        'Too many submissions from this network in a short period. Please wait a few minutes or email contact@karnexus.com directly.',
      contactEmail: 'contact@karnexus.com',
    });
    return;
  }

  const payload = (req.body || {}) as EnquiryPayload;

  const turnstileCheck = await verifyTurnstileToken({
    secretKey: process.env.TURNSTILE_SECRET_KEY,
    token: payload.turnstileToken,
    remoteIp: clientIp,
  });
  if (!turnstileCheck.verified) {
    res.status(400).json({
      success: false,
      error: turnstileCheck.error || 'Human verification failed. Please retry.',
    });
    return;
  }

  const prepared = validateAndPrepareEnquiry(payload);
  if (!prepared.ok) {
    res.status(400).json({ success: false, error: prepared.error });
    return;
  }

  const destinationEmail = process.env.NOTIFICATION_EMAIL || 'contact@karnexus.com';

  try {
    const dispatch = await dispatchServerEmail({
      to: destinationEmail,
      replyTo: prepared.data.prospectEmail,
      message: prepared.data.internalEmail,
    });

    if (!dispatch.configured) {
      res.status(503).json({
        success: false,
        configured: false,
        error:
          'Online enquiry dispatch is not currently configured on this environment. Please email us directly at contact@karnexus.com with your project details.',
        contactEmail: 'contact@karnexus.com',
      });
      return;
    }

    let acknowledgementSent = false;
    try {
      await dispatchServerEmail({
        to: prepared.data.prospectEmail,
        replyTo: destinationEmail,
        message: prepared.data.acknowledgementEmail,
      });
      acknowledgementSent = true;
    } catch (ackErr: unknown) {
      console.warn('Prospect acknowledgement email skipped/failed:', ackErr);
    }

    const crmResult = await dispatchToCrmAdapter(
      {
        CRM_WEBHOOK_URL: process.env.CRM_WEBHOOK_URL,
        CRM_WEBHOOK_SECRET: process.env.CRM_WEBHOOK_SECRET,
        CRM_PROVIDER: process.env.CRM_PROVIDER,
      },
      prepared.data.leadRecord
    );

    res.json({
      success: true,
      configured: true,
      provider: dispatch.provider,
      acknowledgementSent,
      crmDelivered: crmResult.delivered,
      submittedAt: prepared.data.submittedAt,
      message: 'Thank you for contacting Karnexus. Your enquiry has been received.',
    });
  } catch (error: unknown) {
    console.error('Failed to send email:', error);
    res.status(500).json({
      success: false,
      configured: true,
      error:
        'An internal error occurred while dispatching the message. Please contact us directly at contact@karnexus.com.',
      contactEmail: 'contact@karnexus.com',
    });
  }
}

app.post('/api/leads', handleLeadSubmission);
app.post('/api/enquire', handleLeadSubmission);

// Handle oversized JSON payloads gracefully with HTTP 413
app.use(
  (
    err: { status?: number; type?: string },
    _req: Request,
    res: Response,
    next: express.NextFunction
  ) => {
    if (err && (err.type === 'entity.too.large' || err.status === 413)) {
      res.status(413).json({
        success: false,
        error: 'Request payload exceeds the maximum allowed size (32 KB).',
      });
      return;
    }
    next(err);
  }
);

async function startServer() {
  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Karnexus server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
