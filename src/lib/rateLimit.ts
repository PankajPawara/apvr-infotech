/**
 * Multi-layer rate limiter for contact email submissions (spam & paid Resend quota protection).
 *
 * Uses a clean `RateLimitStore` interface:
 * - Default `InMemoryRateLimitStore` works for local dev & unit tests.
 * - For Firebase Cloud Functions production deployment, swap in an atomic Firestore
 *   transaction store so limits persist across cold starts and multiple instances.
 */
export interface RateLimitConfig {
  ipBurstLimit15m: number;
  ipDailyLimit24h: number;
  emailCooldownMinutes: number;
  globalDailyCap: number;
}

export const DEFAULT_RATE_LIMIT_CONFIG: RateLimitConfig = {
  ipBurstLimit15m: 3,
  ipDailyLimit24h: 10,
  emailCooldownMinutes: 10,
  globalDailyCap: 100,
};

export interface RateLimitDecision {
  allowed: boolean;
  reason?: 'ip_burst_limit' | 'ip_daily_limit' | 'email_cooldown' | 'global_daily_cap';
  retryAfterSeconds?: number;
}

export interface RateLimitStore {
  getCount(key: string, nowMs: number): Promise<number>;
  increment(key: string, ttlSeconds: number, nowMs: number): Promise<number>;
}

interface Entry {
  count: number;
  expiresAtMs: number;
}

export class InMemoryRateLimitStore implements RateLimitStore {
  private readonly entries = new Map<string, Entry>();

  async getCount(key: string, nowMs: number): Promise<number> {
    const entry = this.entries.get(key);
    if (!entry || entry.expiresAtMs <= nowMs) {
      this.entries.delete(key);
      return 0;
    }
    return entry.count;
  }

  async increment(key: string, ttlSeconds: number, nowMs: number): Promise<number> {
    const existing = this.entries.get(key);
    if (!existing || existing.expiresAtMs <= nowMs) {
      this.entries.set(key, { count: 1, expiresAtMs: nowMs + ttlSeconds * 1000 });
      return 1;
    }
    existing.count += 1;
    return existing.count;
  }
}

export function readRateLimitConfig(
  env: Record<string, string | undefined> = typeof process !== 'undefined' ? process.env : {}
): RateLimitConfig {
  const parsePosInt = (val: string | undefined, fallback: number) => {
    const parsed = Number.parseInt(val ?? '', 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
  };

  return {
    ipBurstLimit15m: parsePosInt(env.CONTACT_RATE_LIMIT_IP_15M, DEFAULT_RATE_LIMIT_CONFIG.ipBurstLimit15m),
    ipDailyLimit24h: parsePosInt(env.CONTACT_RATE_LIMIT_IP_24H, DEFAULT_RATE_LIMIT_CONFIG.ipDailyLimit24h),
    emailCooldownMinutes: parsePosInt(
      env.CONTACT_EMAIL_COOLDOWN_MINUTES,
      DEFAULT_RATE_LIMIT_CONFIG.emailCooldownMinutes
    ),
    globalDailyCap: parsePosInt(env.CONTACT_DAILY_EMAIL_CAP, DEFAULT_RATE_LIMIT_CONFIG.globalDailyCap),
  };
}

function getUtcDayStamp(nowMs: number): string {
  return new Date(nowMs).toISOString().slice(0, 10);
}

/**
 * Checks all 4 protection layers BEFORE sending an email through Resend:
 * 1. Global daily email cap (`CONTACT_DAILY_EMAIL_CAP`) — protects paid email quota
 * 2. Per-IP burst limit (15 minutes)
 * 3. Per-IP daily limit (24 hours)
 * 4. Per-email cooldown (`emailCooldownMinutes`)
 */
export async function enforceContactRateLimit(
  store: RateLimitStore,
  params: { ip: string; email: string; nowMs?: number },
  config: RateLimitConfig = DEFAULT_RATE_LIMIT_CONFIG
): Promise<RateLimitDecision> {
  const nowMs = params.nowMs ?? Date.now();
  const normalizedIp = (params.ip || 'unknown').trim().toLowerCase();
  const normalizedEmail = params.email.trim().toLowerCase();
  const dayStamp = getUtcDayStamp(nowMs);

  const globalKey = `contact:global:${dayStamp}`;
  const ip15mKey = `contact:ip15m:${normalizedIp}`;
  const ip24hKey = `contact:ip24h:${normalizedIp}:${dayStamp}`;
  const emailKey = `contact:email:${normalizedEmail}`;

  // 1. Check caps before incrementing so blocked attempts don't inflate counters
  const globalCount = await store.getCount(globalKey, nowMs);
  if (globalCount >= config.globalDailyCap) {
    return { allowed: false, reason: 'global_daily_cap', retryAfterSeconds: 3600 };
  }

  const ip15mCount = await store.getCount(ip15mKey, nowMs);
  if (ip15mCount >= config.ipBurstLimit15m) {
    return { allowed: false, reason: 'ip_burst_limit', retryAfterSeconds: 15 * 60 };
  }

  const ip24hCount = await store.getCount(ip24hKey, nowMs);
  if (ip24hCount >= config.ipDailyLimit24h) {
    return { allowed: false, reason: 'ip_daily_limit', retryAfterSeconds: 24 * 60 * 60 };
  }

  const emailCount = await store.getCount(emailKey, nowMs);
  if (emailCount >= 1) {
    return {
      allowed: false,
      reason: 'email_cooldown',
      retryAfterSeconds: config.emailCooldownMinutes * 60,
    };
  }

  // 2. All layers cleared — atomically record attempt across all keys
  await Promise.all([
    store.increment(globalKey, 24 * 60 * 60, nowMs),
    store.increment(ip15mKey, 15 * 60, nowMs),
    store.increment(ip24hKey, 24 * 60 * 60, nowMs),
    store.increment(emailKey, config.emailCooldownMinutes * 60, nowMs),
  ]);

  return { allowed: true };
}
