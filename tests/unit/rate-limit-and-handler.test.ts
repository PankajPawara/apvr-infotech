import { describe, expect, it, vi } from 'vitest';
import {
  enforceContactRateLimit,
  InMemoryRateLimitStore,
  type RateLimitConfig,
} from '../../src/lib/rateLimit';
import {
  escapeHtml,
  handleContactSubmission,
  MAX_CONTACT_PAYLOAD_BYTES,
} from '../../src/lib/contactHandler';

const validBody = JSON.stringify({
  name: 'Rakesh Patel',
  email: 'rakesh@example.com',
  company: 'Acme Co',
  serviceInterest: 'Data Engineering',
  message: 'We want to build reliable ETL pipelines and a clean executive BI dashboard.',
  consent: true,
  websiteHoneypot: '',
});

describe('multi-layer email rate limiter', () => {
  const baseNow = Date.UTC(2026, 11, 26, 10, 0, 0);

  it('blocks repeated submissions from the same email during cooldown', async () => {
    const store = new InMemoryRateLimitStore();
    const config: RateLimitConfig = {
      ipBurstLimit15m: 5,
      ipDailyLimit24h: 10,
      emailCooldownMinutes: 10,
      globalDailyCap: 100,
    };

    const first = await enforceContactRateLimit(store, { ip: '1.1.1.1', email: 'a@b.com', nowMs: baseNow }, config);
    const second = await enforceContactRateLimit(
      store,
      { ip: '2.2.2.2', email: 'A@B.COM', nowMs: baseNow + 60_000 },
      config
    );

    expect(first.allowed).toBe(true);
    expect(second.allowed).toBe(false);
    expect(second.reason).toBe('email_cooldown');
  });

  it('blocks burst spam from the same IP within 15 minutes', async () => {
    const store = new InMemoryRateLimitStore();
    const config: RateLimitConfig = {
      ipBurstLimit15m: 2,
      ipDailyLimit24h: 10,
      emailCooldownMinutes: 10,
      globalDailyCap: 100,
    };

    expect((await enforceContactRateLimit(store, { ip: '9.9.9.9', email: '1@x.com', nowMs: baseNow }, config)).allowed).toBe(true);
    expect((await enforceContactRateLimit(store, { ip: '9.9.9.9', email: '2@x.com', nowMs: baseNow + 1000 }, config)).allowed).toBe(true);

    const third = await enforceContactRateLimit(store, { ip: '9.9.9.9', email: '3@x.com', nowMs: baseNow + 2000 }, config);
    expect(third.allowed).toBe(false);
    expect(third.reason).toBe('ip_burst_limit');
  });

  it('stops all sends once global daily cap is reached (protects paid Resend quota)', async () => {
    const store = new InMemoryRateLimitStore();
    const config: RateLimitConfig = {
      ipBurstLimit15m: 10,
      ipDailyLimit24h: 10,
      emailCooldownMinutes: 1,
      globalDailyCap: 2,
    };

    expect((await enforceContactRateLimit(store, { ip: '1.1.1.1', email: '1@x.com', nowMs: baseNow }, config)).allowed).toBe(true);
    expect((await enforceContactRateLimit(store, { ip: '2.2.2.2', email: '2@x.com', nowMs: baseNow }, config)).allowed).toBe(true);

    const blocked = await enforceContactRateLimit(store, { ip: '3.3.3.3', email: '3@x.com', nowMs: baseNow }, config);
    expect(blocked.allowed).toBe(false);
    expect(blocked.reason).toBe('global_daily_cap');
  });
});

describe('handleContactSubmission', () => {
  it('delivers valid submission and returns exact approved success message', async () => {
    const sendEmail = vi.fn().mockResolvedValue(undefined);
    const res = await handleContactSubmission(
      { rawBody: validBody, ip: '10.0.0.1' },
      { rateLimitStore: new InMemoryRateLimitStore(), sendEmail }
    );

    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(res.body.message).toBe('Thank you for reaching out. Your enquiry has been submitted.');
    expect(sendEmail).toHaveBeenCalledTimes(1);
  });

  it('rejects oversized payloads (> 16 KB) before parsing', async () => {
    const sendEmail = vi.fn();
    const huge = 'x'.repeat(MAX_CONTACT_PAYLOAD_BYTES + 10);
    const res = await handleContactSubmission(
      { rawBody: huge, ip: '10.0.0.1' },
      { rateLimitStore: new InMemoryRateLimitStore(), sendEmail }
    );

    expect(res.status).toBe(413);
    expect(sendEmail).not.toHaveBeenCalled();
  });

  it('rejects failed Turnstile check with 403 and does not send email', async () => {
    const sendEmail = vi.fn();
    const res = await handleContactSubmission(
      { rawBody: validBody, ip: '10.0.0.1', turnstileToken: 'bad' },
      {
        rateLimitStore: new InMemoryRateLimitStore(),
        turnstileSecretKey: 'secret',
        verifyTurnstile: async () => false,
        sendEmail,
      }
    );

    expect(res.status).toBe(403);
    expect(sendEmail).not.toHaveBeenCalled();
  });

  it('returns 429 when rate limited and never invokes sendEmail', async () => {
    const store = new InMemoryRateLimitStore();
    const sendEmail = vi.fn().mockResolvedValue(undefined);

    await handleContactSubmission({ rawBody: validBody, ip: '10.0.0.1' }, { rateLimitStore: store, sendEmail });
    const blocked = await handleContactSubmission(
      { rawBody: validBody, ip: '10.0.0.1' },
      { rateLimitStore: store, sendEmail }
    );

    expect(blocked.status).toBe(429);
    expect(blocked.body.errorCategory).toBe('rate_limited');
    expect(sendEmail).toHaveBeenCalledTimes(1);
  });

  it('returns 502 cleanly when email provider fails', async () => {
    const res = await handleContactSubmission(
      { rawBody: validBody, ip: '10.0.0.1' },
      {
        rateLimitStore: new InMemoryRateLimitStore(),
        sendEmail: async () => {
          throw new Error('Resend timeout');
        },
      }
    );

    expect(res.status).toBe(502);
    expect(res.body.errorCategory).toBe('provider_error');
  });

  it('escapes HTML safely in email body content', () => {
    expect(escapeHtml(`<script>alert("xss")</script>`)).toBe(
      '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;'
    );
  });
});
