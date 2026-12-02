/**
 * Cloudflare Worker for Karnexus
 *
 * 1. Handles `/api/health`, `/api/leads`, and `/api/enquire` with 32 KB payload caps,
 *    per-IP sliding-window rate limiting, env-gated Cloudflare Turnstile verification,
 *    internal & prospect emails, and a non-blocking env-gated CRM adapter.
 * 2. Serves static SPA assets from `env.ASSETS` and applies Edge `HTMLRewriter`
 *    for HTML document requests so crawlers & social cards receive accurate per-route
 *    title, description, canonical URL, OpenGraph/Twitter tags, Schema.org JSON-LD,
 *    and genuine HTTP 404 responses for unknown routes.
 */

import { sendViaGmailSmtp } from '../functions/api/_gmail-smtp';
import {
  EnquiryPayload,
  EmailMessage,
  validateAndPrepareEnquiry,
} from '../functions/api/_enquiry-templates';
import {
  checkRateLimit,
  extractClientIp,
  MAX_LEAD_PAYLOAD_BYTES,
  parseJsonBodyWithLimit,
  verifyTurnstileToken,
} from '../functions/api/_lead-security';
import { dispatchToCrmAdapter } from '../functions/api/_crm-adapter';
import { resolveRouteSeo, SITE_ORIGIN } from '../src/config/seo';
import {
  isHiddenProductPath,
  PRODUCTS_ENABLED,
  PRODUCTS_REDIRECT_TARGET,
} from '../src/config/featureFlags';

interface HtmlElementLike {
  getAttribute(name: string): string | null;
  setAttribute(name: string, value: string): void;
  setInnerContent(content: string, options?: { html?: boolean }): void;
}

declare class HTMLRewriter {
  on(
    selector: string,
    handlers: {
      element?: (element: HtmlElementLike) => void;
    }
  ): this;
  transform(response: Response): Response;
}

export interface Env {
  ASSETS?: {
    fetch: (request: Request) => Promise<Response>;
  };
  RESEND_API_KEY?: string;
  BREVO_API_KEY?: string;
  SENDGRID_API_KEY?: string;
  GMAIL_USER?: string;
  GMAIL_APP_PASSWORD?: string;
  SMTP_USER?: string;
  SMTP_PASS?: string;
  NOTIFICATION_EMAIL?: string;
  FROM_EMAIL?: string;
  ALLOWED_ORIGIN?: string;
  TURNSTILE_SECRET_KEY?: string;
  CRM_WEBHOOK_URL?: string;
  CRM_WEBHOOK_SECRET?: string;
  CRM_PROVIDER?: string;
  ENVIRONMENT?: string;
}

const getCorsHeaders = (origin: string | null, allowedOrigin?: string) => ({
  'Access-Control-Allow-Origin': allowedOrigin || origin || '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
});

async function dispatchEmailViaProvider(
  env: Env,
  params: {
    to: string;
    replyTo: string;
    message: EmailMessage;
  }
): Promise<{ configured: boolean; provider: string }> {
  const fromEmail = env.FROM_EMAIL?.trim() || 'onboarding@resend.dev';
  const formattedFrom = fromEmail.includes('<') ? fromEmail : `Karnexus <${fromEmail}>`;

  const resendKey = env.RESEND_API_KEY?.trim();
  if (resendKey) {
    const resendRes = await fetch('https://api.resend.com/emails', {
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

    if (!resendRes.ok) {
      const err = await resendRes.text();
      throw new Error(`Resend delivery failed: ${resendRes.status} ${err}`);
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
    const brevoRes = await fetch('https://api.brevo.com/v3/smtp/email', {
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

    if (!brevoRes.ok) {
      const err = await brevoRes.text();
      throw new Error(`Brevo delivery failed: ${brevoRes.status} ${err}`);
    }
    return { configured: true, provider: 'Brevo' };
  }

  const sendgridKey = env.SENDGRID_API_KEY?.trim();
  if (sendgridKey) {
    const sendgridRes = await fetch('https://api.sendgrid.com/v3/mail/send', {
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

    if (!sendgridRes.ok) {
      const err = await sendgridRes.text();
      throw new Error(`SendGrid delivery failed: ${sendgridRes.status} ${err}`);
    }
    return { configured: true, provider: 'SendGrid' };
  }

  return { configured: false, provider: 'None' };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function applySecurityAndCacheHeaders(
  headers: Headers,
  url: URL,
  contentType: string,
  options: { isStaging: boolean; isKnownRoute: boolean }
): void {
  // Baseline security headers (intentionally omitting X-Frame-Options to preserve iframe previews)
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

  if (url.protocol === 'https:') {
    headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  }

  // Prevent search engines from indexing staging deployments or 404 pages
  if (options.isStaging || !options.isKnownRoute) {
    headers.set('X-Robots-Tag', 'noindex, nofollow');
  }

  // Controlled Cache-Control by asset class
  if (url.pathname.startsWith('/assets/')) {
    headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  } else if (
    url.pathname === '/og-karnexus.jpg' ||
    url.pathname === '/sitemap.xml' ||
    url.pathname === '/rss.xml' ||
    url.pathname === '/site.webmanifest' ||
    url.pathname === '/robots.txt' ||
    url.pathname === '/favicon.svg'
  ) {
    headers.set('Cache-Control', 'public, max-age=86400');
  } else if (contentType.includes('text/html')) {
    headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
  }
}

function rewriteHtmlForRoute(
  assetResponse: Response,
  url: URL,
  isStaging: boolean
): Response {
  const seo = resolveRouteSeo(url.pathname);
  const canonicalUrl =
    seo.canonicalPath === '/' ? SITE_ORIGIN : `${SITE_ORIGIN}${seo.canonicalPath}`;
  const serializedJsonLd = JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c');

  const status = seo.isKnownRoute ? assetResponse.status : 404;
  const headers = new Headers(assetResponse.headers);
  const contentType = headers.get('content-type') || 'text/html; charset=utf-8';
  applySecurityAndCacheHeaders(headers, url, contentType, {
    isStaging,
    isKnownRoute: seo.isKnownRoute,
  });

  const baseResponse = new Response(assetResponse.body, {
    status,
    statusText: seo.isKnownRoute ? assetResponse.statusText : 'Not Found',
    headers,
  });

  if (typeof HTMLRewriter === 'undefined') {
    return baseResponse;
  }

  const productsCrawlerLink = PRODUCTS_ENABLED ? ' · <a href="/products">Products</a>' : '';
  const crawlerSummaryHtml = `<div style="max-width:780px;margin:40px auto;padding:0 20px;font-family:system-ui,sans-serif;color:#101B2D"><h1>${escapeHtml(
    seo.title
  )}</h1><p>${escapeHtml(
    seo.description
  )}</p><nav aria-label="Karnexus Core Navigation"><a href="/services">Services</a> · <a href="/solutions">Solutions</a>${productsCrawlerLink} · <a href="/work">Work</a> · <a href="/insights">Insights</a> · <a href="/project-enquiry">Discuss a Project</a></nav></div>`;

  return new HTMLRewriter()
    .on('title', {
      element(el) {
        el.setInnerContent(seo.title);
      },
    })
    .on('meta[name="description"]', {
      element(el) {
        el.setAttribute('content', seo.description);
      },
    })
    .on('link[rel="canonical"]', {
      element(el) {
        el.setAttribute('href', canonicalUrl);
      },
    })
    .on('meta[property="og:type"]', {
      element(el) {
        el.setAttribute('content', seo.ogType);
      },
    })
    .on('meta[property="og:title"]', {
      element(el) {
        el.setAttribute('content', seo.title);
      },
    })
    .on('meta[property="og:description"]', {
      element(el) {
        el.setAttribute('content', seo.description);
      },
    })
    .on('meta[property="og:url"]', {
      element(el) {
        el.setAttribute('content', canonicalUrl);
      },
    })
    .on('meta[property="og:image"]', {
      element(el) {
        el.setAttribute('content', seo.ogImage);
      },
    })
    .on('meta[property="og:image:alt"]', {
      element(el) {
        el.setAttribute('content', seo.ogImageAlt);
      },
    })
    .on('meta[name="twitter:title"]', {
      element(el) {
        el.setAttribute('content', seo.title);
      },
    })
    .on('meta[name="twitter:description"]', {
      element(el) {
        el.setAttribute('content', seo.description);
      },
    })
    .on('meta[name="twitter:image"]', {
      element(el) {
        el.setAttribute('content', seo.ogImage);
      },
    })
    .on('script[type="application/ld+json"]', {
      element(el) {
        el.setInnerContent(serializedJsonLd, { html: false });
      },
    })
    .on('noscript#knx-crawler-summary', {
      element(el) {
        el.setInnerContent(crawlerSummaryHtml, { html: true });
      },
    })
    .transform(baseResponse);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin');
    const corsHeaders = getCorsHeaders(origin, env.ALLOWED_ORIGIN);

    if (request.method === 'OPTIONS' && url.pathname.startsWith('/api/')) {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (url.pathname === '/api/health' || url.pathname === '/health') {
      const hasResend = Boolean(env.RESEND_API_KEY?.trim());
      const hasGmail = Boolean(
        (env.GMAIL_USER || env.SMTP_USER)?.trim() &&
          (env.GMAIL_APP_PASSWORD || env.SMTP_PASS)?.trim()
      );
      const hasBrevo = Boolean(env.BREVO_API_KEY?.trim());
      const hasSendGrid = Boolean(env.SENDGRID_API_KEY?.trim());
      const isEmailConfigured = hasResend || hasGmail || hasBrevo || hasSendGrid;
      const provider = hasResend
        ? 'Resend API'
        : hasGmail
          ? 'Gmail SMTP (cloudflare:sockets)'
          : hasBrevo
            ? 'Brevo API'
            : hasSendGrid
              ? 'SendGrid API'
              : 'None';

      return new Response(
        JSON.stringify({
          status: 'ok',
          service: 'Karnexus Cloudflare Worker',
          environment: env.ENVIRONMENT || 'production',
          runtime: 'Cloudflare Edge V8',
          provider,
          emailConfigured: isEmailConfigured,
          turnstileEnabled: Boolean(env.TURNSTILE_SECRET_KEY?.trim()),
          crmAdapterEnabled: Boolean(env.CRM_WEBHOOK_URL?.trim()),
          endpoints: ['/api/leads', '/api/enquire', '/api/health'],
          envDetected: {
            RESEND_API_KEY: hasResend,
            FROM_EMAIL: Boolean(env.FROM_EMAIL?.trim()),
            NOTIFICATION_EMAIL: Boolean(env.NOTIFICATION_EMAIL?.trim()),
            TURNSTILE_SECRET_KEY: Boolean(env.TURNSTILE_SECRET_KEY?.trim()),
            CRM_WEBHOOK_URL: Boolean(env.CRM_WEBHOOK_URL?.trim()),
          },
          timestamp: new Date().toISOString(),
        }),
        { status: 200, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
      );
    }

    const isLeadEndpoint =
      (url.pathname === '/api/leads' || url.pathname === '/api/enquire') &&
      request.method === 'POST';

    if (isLeadEndpoint) {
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
              ...corsHeaders,
            },
          }
        );
      }

      // 2. Payload size cap (<= 32 KB) + safe JSON parsing
      const bodyResult = await parseJsonBodyWithLimit<EnquiryPayload>(
        request,
        MAX_LEAD_PAYLOAD_BYTES
      );
      if (!bodyResult.ok) {
        return new Response(JSON.stringify({ success: false, error: bodyResult.error }), {
          status: bodyResult.status,
          headers: { 'Content-Type': 'application/json', ...corsHeaders },
        });
      }

      const payload = bodyResult.data;

      // 3. Env-gated Cloudflare Turnstile verification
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
          { status: 400, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
        );
      }

      // 4. Validation, sanitization & template building
      const prepared = validateAndPrepareEnquiry(payload);
      if (!prepared.ok) {
        return new Response(JSON.stringify({ success: false, error: prepared.error }), {
          status: 400,
          headers: { 'Content-Type': 'application/json', ...corsHeaders },
        });
      }

      const destinationEmail = env.NOTIFICATION_EMAIL?.trim() || 'contact@karnexus.com';

      try {
        // 5. Critical path: Internal notification email
        const dispatch = await dispatchEmailViaProvider(env, {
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
                'Online enquiry dispatch is not currently configured on this Cloudflare environment. Please contact us directly at contact@karnexus.com.',
              contactEmail: 'contact@karnexus.com',
            }),
            { status: 503, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
          );
        }

        // 6. Non-blocking best-effort prospect acknowledgement email
        let acknowledgementSent = false;
        try {
          await dispatchEmailViaProvider(env, {
            to: prepared.data.prospectEmail,
            replyTo: destinationEmail,
            message: prepared.data.acknowledgementEmail,
          });
          acknowledgementSent = true;
        } catch (ackErr: unknown) {
          console.warn('Prospect acknowledgement email skipped/failed:', ackErr);
        }

        // 7. Non-blocking env-gated CRM adapter dispatch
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
          { status: 200, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
        );
      } catch (err: unknown) {
        console.error('Worker lead dispatch error:', err);
        return new Response(
          JSON.stringify({
            success: false,
            configured: true,
            error:
              'An internal error occurred while dispatching the message. Please contact us directly at contact@karnexus.com.',
            contactEmail: 'contact@karnexus.com',
          }),
          { status: 500, headers: { 'Content-Type': 'application/json', ...corsHeaders } }
        );
      }
    }

    // Temporary HTTP 302 redirect while Products & Module Support are hidden behind feature flag
    if (
      (request.method === 'GET' || request.method === 'HEAD') &&
      isHiddenProductPath(url.pathname)
    ) {
      const redirectHeaders = new Headers({
        Location: new URL(PRODUCTS_REDIRECT_TARGET, url.origin).toString(),
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
      });
      if (url.protocol === 'https:') {
        redirectHeaders.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
      }
      return new Response(null, {
        status: 302,
        headers: redirectHeaders,
      });
    }

    if (env.ASSETS) {
      const assetResponse = await env.ASSETS.fetch(request);
      const contentType = assetResponse.headers.get('content-type') || '';
      const isStaging = (env.ENVIRONMENT || '').toLowerCase() === 'staging';

      // Apply per-route Edge SEO metadata, crawler noscript summary, security/cache headers & true 404 status
      if (request.method === 'GET' && contentType.includes('text/html')) {
        return rewriteHtmlForRoute(assetResponse, url, isStaging);
      }

      const headers = new Headers(assetResponse.headers);
      applySecurityAndCacheHeaders(headers, url, contentType, {
        isStaging,
        isKnownRoute: true,
      });

      return new Response(assetResponse.body, {
        status: assetResponse.status,
        statusText: assetResponse.statusText,
        headers,
      });
    }

    return new Response(JSON.stringify({ error: 'Endpoint not found' }), {
      status: 404,
      headers: { 'Content-Type': 'application/json', ...corsHeaders },
    });
  },
};
