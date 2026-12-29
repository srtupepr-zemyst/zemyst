/**
 * Simple in-memory sliding-window rate limiter (G1).
 * Note: Suitable for single-instance dev/preview environments only.
 * Production multi-instance deployments should replace this with a
 * distributed store (e.g., @upstash/ratelimit) — deferred to Stage 6.
 */

type RateLimitEntry = {
  timestamps: number[];
};

const buckets = new Map<string, RateLimitEntry>();

export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
};

export function checkRateLimit(
  key: string,
  limit = 10,
  windowMs = 60_000
): RateLimitResult {
  const now = Date.now();
  const windowStart = now - windowMs;

  const entry = buckets.get(key) ?? { timestamps: [] };
  const recent = entry.timestamps.filter((ts) => ts > windowStart);

  if (recent.length >= limit) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + windowMs - now) / 1000)
    );
    buckets.set(key, { timestamps: recent });
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  recent.push(now);
  buckets.set(key, { timestamps: recent });

  // Opportunistic cleanup to keep map bounded
  if (buckets.size > 5000) {
    for (const [k, v] of buckets.entries()) {
      const kept = v.timestamps.filter((ts) => ts > windowStart);
      if (kept.length === 0) {
        buckets.delete(k);
      } else {
        buckets.set(k, { timestamps: kept });
      }
    }
  }

  return {
    allowed: true,
    remaining: Math.max(0, limit - recent.length),
    retryAfterSeconds: 0,
  };
}
