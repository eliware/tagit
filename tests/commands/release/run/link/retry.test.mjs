import { jest } from "@jest/globals";
import retryReleaseLinks from "../../../../../src/commands/release/run/link/retry.mjs";

const item = { id: "ci" };

function retryOptions(overrides = {}) {
  return {
    items: [item],
    keyForItem: (value) => value.id,
    read: jest.fn(),
    isFound: (value) => Boolean(value?.url),
    sleep: jest.fn(),
    pollMs: 100,
    maxPolls: 2,
    ...overrides,
  };
}

test("retries transient read errors until an item is found", async () => {
  const read = jest
    .fn()
    .mockRejectedValueOnce(new Error("GitHub unavailable"))
    .mockResolvedValueOnce({ url: "run-url" });
  const sleep = jest.fn();
  await expect(retryReleaseLinks(retryOptions({ read, sleep }))).resolves.toEqual({
    found: [{ item, value: { url: "run-url" } }],
    missing: [],
  });
  expect(read).toHaveBeenCalledTimes(2);
  expect(sleep).toHaveBeenCalledWith(100);
});

test("returns missing items after the polling limit", async () => {
  const read = jest.fn().mockResolvedValue(null);
  const sleep = jest.fn();
  await expect(retryReleaseLinks(retryOptions({ read, sleep }))).resolves.toEqual({
    found: [],
    missing: [item],
  });
  expect(read).toHaveBeenCalledTimes(2);
  expect(sleep).toHaveBeenCalledTimes(1);
});

test("returns empty results when there are no items", async () => {
  const read = jest.fn();
  await expect(retryReleaseLinks(retryOptions({ items: [], read }))).resolves.toEqual({
    found: [],
    missing: [],
  });
  expect(read).not.toHaveBeenCalled();
});
