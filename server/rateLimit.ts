/** Fixed-window, in-memory limiter. Enough for a single instance. */
export function createRateLimiter(max: number, windowMs: number, now: () => number = Date.now) {
  const hits = new Map<string, { count: number; start: number }>();
  return (key: string): boolean => {
    const t = now();
    const entry = hits.get(key);
    if (!entry || t - entry.start >= windowMs) {
      hits.set(key, { count: 1, start: t });
      return true;
    }
    entry.count += 1;
    return entry.count <= max;
  };
}
