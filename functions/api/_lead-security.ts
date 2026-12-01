/**
 * Edge-compatible request security primitives for `/api/leads` and `/api/enquire`.
 * Enforces payload byte limits, sliding-window per-IP rate limiting, and
 * env-gated Cloudflare Turnstile verification across Worker, Pages Functions, and Express.
 */

export const MAX_LEAD_PAYLOAD_BYTES = 32 * 1024; // 32 KB hard ceiling

export interface RateLimitConfig {
  maxRequests: number;
  windowMs: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

const DEFAULT_RATE_LIMIT: RateLimitConfig = {
  maxRequests: 6,
  windowMs: 10 * 60 * 1000, // 6 submissions per 10 minutes per IP
};

const ipRequestTimestamps = new Map<string, number[]>();
const MAX_TRACKED_IPS = 2000;

export function extractClientIp(headers: {
  get: (name: string) => string | null;
}): string {
  const cfIp = headers.get('cf-connecting-ip')?.trim();
  if (cfIp) return cfIp;

  const forwarded = headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  if (forwarded) return forwarded;

  const realIp = headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;

  return 'unknown';
}

export function checkRateLimit(
  clientIp: string,
  config: RateLimitConfig = DEFAULT_RATE_LIMIT
): RateLimitResult {
  const now = Date.now();
  const windowStart = now - config.windowMs;
  const key = clientIp || 'unknown';

  // Opportunistic pruning so in-memory map stays bounded
  if (ipRequestTimestamps.size > MAX_TRACKED_IPS) {
    for (const [ip, timestamps] of ipRequestTimestamps.entries()) {
      const fresh = timestamps.filter((ts) => ts > windowStart);
      if (fresh.length === 0) {
        ipRequestTimestamps.delete(ip);
      } else {
        ipRequestTimestamps.set(ip, fresh);
      }
    }
  }

  const existing = ipRequestTimestamps.get(key) || [];
  const recent = existing.filter((ts) => ts > windowStart);

  if (recent.length >= config.maxRequests) {
    const oldestInWindow = recent[0] ?? now;
    const retryAfterMs = Math.max(1000, oldestInWindow + config.windowMs - now);
    ipRequestTimestamps.set(key, recent);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
    };
  }

  recent.push(now);
  ipRequestTimestamps.set(key, recent);

  return {
    allowed: true,
    remaining: Math.max(0, config.maxRequests - recent.length),
    retryAfterSeconds: 0,
  };
}

export async function parseJsonBodyWithLimit<T>(
  request: Request,
  maxBytes: number = MAX_LEAD_PAYLOAD_BYTES
): Promise<{ ok: true; data: T } | { ok: false; status: number; error: string }> {
  const contentLengthHeader = request.headers.get('content-length');
  if (contentLengthHeader) {
    const declaredBytes = Number.parseInt(contentLengthHeader, 10);
    if (Number.isFinite(declaredBytes) && declaredBytes > maxBytes) {
      return {
        ok: false,
        status: 413,
        error: 'Request payload is too large. Please keep your submission concise and try again.',
      };
    }
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return {
      ok: false,
      status: 400,
      error: 'Unable to read request body.',
    };
  }

  const byteLength = new TextEncoder().encode(rawText).byteLength;
  if (byteLength > maxBytes) {
    return {
      ok: false,
      status: 413,
      error: 'Request payload exceeds the maximum allowed size (32 KB).',
    };
  }

  try {
    const parsed = JSON.parse(rawText) as T;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {
        ok: false,
        status: 400,
        error: 'Invalid JSON object payload.',
      };
    }
    return { ok: true, data: parsed };
  } catch {
    return {
      ok: false,
      status: 400,
      error: 'Invalid JSON payload.',
    };
  }
}

export interface TurnstileVerificationResult {
  enforced: boolean;
  verified: boolean;
  error?: string;
}

export async function verifyTurnstileToken(params: {
  secretKey?: string;
  token?: string;
  remoteIp?: string;
}): Promise<TurnstileVerificationResult> {
  const secret = params.secretKey?.trim();

  // Env-gated behavior: when secret key is not set, Turnstile is inactive
  // and submissions rely on honeypot + rate limiting + field validation.
  if (!secret) {
    return { enforced: false, verified: true };
  }

  const token = typeof params.token === 'string' ? params.token.trim() : '';
  if (!token) {
    return {
      enforced: true,
      verified: false,
      error: 'Please complete the human verification challenge before submitting.',
    };
  }

  const formBody = new URLSearchParams();
  formBody.set('secret', secret);
  formBody.set('response', token);
  if (params.remoteIp && params.remoteIp !== 'unknown') {
    formBody.set('remoteip', params.remoteIp);
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formBody.toString(),
      signal: controller.signal,
    });

    if (!res.ok) {
      return {
        enforced: true,
        verified: false,
        error: 'Human verification service returned an unexpected error. Please retry.',
      };
    }

    const result = (await res.json()) as {
      success?: boolean;
      'error-codes'?: string[];
    };

    if (!result.success) {
      return {
        enforced: true,
        verified: false,
        error: 'Verification expired or failed. Please complete the challenge again.',
      };
    }

    return { enforced: true, verified: true };
  } catch {
    return {
      enforced: true,
      verified: false,
      error: 'Could not verify human challenge right now. Please try again shortly.',
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
