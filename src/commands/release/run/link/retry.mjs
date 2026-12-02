import waitForRetry from "../../../../process/timing/retry.mjs";

export default async function retryReleaseLinks({
  items,
  keyForItem,
  read,
  isFound,
  sleep,
  pollMs,
  maxPolls,
}) {
  const pending = new Map(items.map((item) => [keyForItem(item), item]));
  const found = [];

  for (let attempt = 0; attempt < maxPolls && pending.size; attempt += 1) {
    const results = await Promise.all(
      [...pending.entries()].map(async ([key, item]) => {
        try {
          return { key, item, value: await read(item) };
        } catch (error) {
          return { key, item, error };
        }
      }),
    );

    for (const result of results) {
      if (isFound(result.value)) {
        found.push({ item: result.item, value: result.value });
        pending.delete(result.key);
      }
    }

    if (pending.size) await waitForRetry(attempt, maxPolls, pollMs, sleep);
  }

  return { found, missing: [...pending.values()] };
}
