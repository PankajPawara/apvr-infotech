import { contactFormSchema, CONTACT_ERROR_MESSAGE, CONTACT_SUCCESS_MESSAGE } from './validation';
import {
  DEFAULT_RATE_LIMIT_CONFIG,
  enforceContactRateLimit,
  type RateLimitConfig,
  type RateLimitStore,
} from './rateLimit';

export const MAX_CONTACT_PAYLOAD_BYTES = 16 * 1024; // 16 KB hard limit

export interface ContactHandlerDeps {
  rateLimitStore: RateLimitStore;
  rateLimitConfig?: RateLimitConfig;
  turnstileSecretKey?: string;
  verifyTurnstile?: (token: string, ip: string, secret: string) => Promise<boolean>;
  sendEmail: (payload: {
    subject: string;
    replyTo: string;
    text: string;
    html: string;
  }) => Promise<void>;
}

export interface ContactRequestInput {
  rawBody: string;
  ip: string;
  turnstileToken?: string;
  nowMs?: number;
}

export interface ContactHandlerResponse {
  status: number;
  body: {
    ok: boolean;
    message: string;
    errorCategory?: 'payload_too_large' | 'invalid_json' | 'validation' | 'spam' | 'rate_limited' | 'provider_error';
    fieldErrors?: Record<string, string>;
    retryAfterSeconds?: number;
  };
}

export function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

async function defaultVerifyTurnstile(
  token: string,
  ip: string,
  secret: string
): Promise<boolean> {
  if (!token) return false;
  const form = new URLSearchParams({
    secret,
    response: token,
    remoteip: ip,
  });
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form.toString(),
  });
  if (!res.ok) return false;
  const data = (await res.json()) as { success?: boolean };
  return Boolean(data.success);
}

/**
 * Framework-agnostic server handler ready to mount inside Firebase Cloud Functions
 * for POST /api/contact with Resend.
 */
export async function handleContactSubmission(
  input: ContactRequestInput,
  deps: ContactHandlerDeps
): Promise<ContactHandlerResponse> {
  // 1. Payload size cap
  const bytes = new TextEncoder().encode(input.rawBody).length;
  if (bytes > MAX_CONTACT_PAYLOAD_BYTES) {
    return {
      status: 413,
      body: {
        ok: false,
        message: 'Request payload is too large. Please shorten your message and try again.',
        errorCategory: 'payload_too_large',
      },
    };
  }

  // 2. Safe JSON parse
  let json: unknown;
  try {
    json = JSON.parse(input.rawBody);
  } catch {
    return {
      status: 400,
      body: {
        ok: false,
        message: CONTACT_ERROR_MESSAGE,
        errorCategory: 'invalid_json',
      },
    };
  }

  // 3. Authoritative server-side Zod validation
  const parsed = contactFormSchema.safeParse(json);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? 'form');
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return {
      status: 400,
      body: {
        ok: false,
        message: CONTACT_ERROR_MESSAGE,
        errorCategory: 'validation',
        fieldErrors,
      },
    };
  }

  // 4. Honeypot check
  if (parsed.data.websiteHoneypot.trim().length > 0) {
    return {
      status: 400,
      body: {
        ok: false,
        message: CONTACT_ERROR_MESSAGE,
        errorCategory: 'spam',
      },
    };
  }

  // 5. Cloudflare Turnstile verification (when secret is configured)
  if (deps.turnstileSecretKey) {
    const verifier = deps.verifyTurnstile ?? defaultVerifyTurnstile;
    const validToken = await verifier(input.turnstileToken ?? '', input.ip, deps.turnstileSecretKey);
    if (!validToken) {
      return {
        status: 403,
        body: {
          ok: false,
          message: 'Verification failed. Please complete the security check and try again.',
          errorCategory: 'spam',
        },
      };
    }
  }

  // 6. Multi-layer rate limiting (protects paid Resend email quota!)
  const limit = await enforceContactRateLimit(
    deps.rateLimitStore,
    { ip: input.ip, email: parsed.data.email, nowMs: input.nowMs },
    deps.rateLimitConfig ?? DEFAULT_RATE_LIMIT_CONFIG
  );
  if (!limit.allowed) {
    return {
      status: 429,
      body: {
        ok: false,
        message: 'Too many enquiries received recently. Please wait a little while or contact us directly via WhatsApp or email.',
        errorCategory: 'rate_limited',
        retryAfterSeconds: limit.retryAfterSeconds,
      },
    };
  }

  // 7. Sanitized email payload (zero PII logged)
  const { name, email, company, serviceInterest, message, budgetRange, timeline } = parsed.data;
  const subject = `[APVR Enquiry] ${serviceInterest} — ${name}`;
  const text = [
    `Name: ${name}`,
    `Work email: ${email}`,
    company ? `Company: ${company}` : null,
    `Area of interest: ${serviceInterest}`,
    budgetRange ? `Budget range: ${budgetRange}` : null,
    timeline ? `Timeline: ${timeline}` : null,
    '',
    'Project challenge:',
    message,
  ]
    .filter((line) => line !== null)
    .join('\n');

  const html = `
    <h2>New Website Project Enquiry</h2>
    <table cellpadding="6" cellspacing="0" style="border-collapse:collapse;font-family:Inter,Arial,sans-serif;font-size:14px;">
      <tr><td><strong>Name</strong></td><td>${escapeHtml(name)}</td></tr>
      <tr><td><strong>Work email</strong></td><td>${escapeHtml(email)}</td></tr>
      ${company ? `<tr><td><strong>Company</strong></td><td>${escapeHtml(company)}</td></tr>` : ''}
      <tr><td><strong>Area of interest</strong></td><td>${escapeHtml(serviceInterest)}</td></tr>
      ${budgetRange ? `<tr><td><strong>Budget range</strong></td><td>${escapeHtml(budgetRange)}</td></tr>` : ''}
      ${timeline ? `<tr><td><strong>Timeline</strong></td><td>${escapeHtml(timeline)}</td></tr>` : ''}
    </table>
    <h3>Project challenge</h3>
    <p style="white-space:pre-wrap;font-family:Inter,Arial,sans-serif;font-size:14px;">${escapeHtml(message)}</p>
  `.trim();

  try {
    await deps.sendEmail({
      subject,
      replyTo: email,
      text,
      html,
    });
    return {
      status: 200,
      body: {
        ok: true,
        message: CONTACT_SUCCESS_MESSAGE,
      },
    };
  } catch {
    return {
      status: 502,
      body: {
        ok: false,
        message: 'We could not deliver your enquiry right now. Please try again shortly or reach us via WhatsApp or email.',
        errorCategory: 'provider_error',
      },
    };
  }
}
