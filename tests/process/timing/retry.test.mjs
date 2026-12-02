import { jest } from "@jest/globals";
import waitForRetry from "../../../src/process/timing/retry.mjs";

test("waits when another attempt remains", async () => {
  const sleep = jest.fn();
  await expect(waitForRetry(0, 2, 10, sleep)).resolves.toBe(true);
  expect(sleep).toHaveBeenCalledWith(10);
});

test("stops without waiting after the final attempt", async () => {
  const sleep = jest.fn();
  await expect(waitForRetry(1, 2, 10, sleep)).resolves.toBe(false);
  expect(sleep).not.toHaveBeenCalled();
});
