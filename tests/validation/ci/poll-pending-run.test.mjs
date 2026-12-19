import { jest } from "@jest/globals";
import pollPendingRun from "../../../src/validation/ci/poll-pending-run.mjs";

test("does not poll absent or exhausted runs", () => {
  const exec = jest.fn();
  expect(pollPendingRun(exec, { info: jest.fn() }, null, [], 0)).toBe(false);
  expect(pollPendingRun(exec, { info: jest.fn() }, { databaseId: 1 }, [], 30)).toBe(false);
  expect(exec).not.toHaveBeenCalled();
});

test("polls an eligible run", () => {
  const exec = jest.fn();
  expect(pollPendingRun(exec, { info: jest.fn() }, { databaseId: 1 }, [], 0)).toBe(true);
  expect(exec).toHaveBeenCalledTimes(1);
});
