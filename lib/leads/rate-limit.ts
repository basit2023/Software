import "server-only";
import { createHash } from "node:crypto";

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const windowMs = 15 * 60 * 1000;
const maximumAttempts = 4;
const maximumEntries = 2000;
const entries = new Map<string, RateLimitEntry>();

export type RateLimitResult = Readonly<{
  allowed: boolean;
  retryAfterSeconds: number;
}>;

export function rateLimitLeadSubmission(identifier: string): RateLimitResult {
  const now = Date.now();
  const key = createHash("sha256").update(identifier).digest("hex");
  const existing = entries.get(key);

  if (!existing || existing.resetAt <= now) {
    if (entries.size >= maximumEntries) {
      for (const [entryKey, entry] of entries) {
        if (entry.resetAt <= now) entries.delete(entryKey);
      }

      while (entries.size >= maximumEntries) {
        const oldestKey = entries.keys().next().value;
        if (!oldestKey) break;
        entries.delete(oldestKey);
      }
    }

    entries.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (existing.count >= maximumAttempts) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;

  return { allowed: true, retryAfterSeconds: 0 };
}
