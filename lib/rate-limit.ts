/**
 * Tiny in-memory rate limiter (best-effort). Keeps a small site from being
 * spammed by a single source. On serverless this is per-instance, which is
 * fine for a low-traffic landing page; it's a speed bump, not a vault.
 */
const WINDOW_MS = 60_000; // 1 minute
const MAX_PER_WINDOW = 5;

const hits = new Map<string, number[]>();

export function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);

  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return false;
  }

  recent.push(now);
  hits.set(key, recent);

  // Opportunistic cleanup so the map can't grow without bound
  if (hits.size > 5000) {
    for (const [k, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
    }
  }

  return true;
}
