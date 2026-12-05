// Қарапайым жад ішіндегі rate limit — IP бойынша минутына 10 сұраныс.
// Ескерту: Vercel serverless-те әр инстанста бөлек жад болады (демо үшін жеткілікті).

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 10;

const buckets = new Map<string, number[]>();

export function rateLimit(ip: string): {
  ok: boolean;
  remaining: number;
  retryAfter: number;
} {
  const now = Date.now();
  const arr = (buckets.get(ip) || []).filter((t) => now - t < WINDOW_MS);

  if (arr.length >= MAX_REQUESTS) {
    const retryAfter = Math.ceil((WINDOW_MS - (now - arr[0])) / 1000);
    buckets.set(ip, arr);
    return { ok: false, remaining: 0, retryAfter };
  }

  arr.push(now);
  buckets.set(ip, arr);

  // Жадты тазалау (кездейсоқ)
  if (buckets.size > 5000 && Math.random() < 0.01) {
    for (const [k, v] of buckets) {
      if (v.every((t) => now - t >= WINDOW_MS)) buckets.delete(k);
    }
  }

  return { ok: true, remaining: MAX_REQUESTS - arr.length, retryAfter: 0 };
}

export function getClientIp(headers: Headers): string {
  const fwd = headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return headers.get("x-real-ip") || "unknown";
}
