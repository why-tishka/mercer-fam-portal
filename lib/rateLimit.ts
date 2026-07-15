const requests = new Map<string, number>();

const LIMIT = 30_000;

export function checkRateLimit(ip: string) {
  const now = Date.now();

  const last = requests.get(ip);

  if (last && now - last < LIMIT) {
    return false;
  }

  requests.set(ip, now);

  return true;
}