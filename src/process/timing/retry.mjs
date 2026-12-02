export default async function waitForRetry(attempt, maxAttempts, intervalMs, sleep) {
  if (attempt + 1 >= maxAttempts) return false;
  await sleep(intervalMs);
  return true;
}
