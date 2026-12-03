import { jest } from "@jest/globals";
import pollExactHeadCi from "../../../../src/validation/ci/verify/poll-exact-head.mjs";

const pending = { databaseId: 2, url: "https://github.com/eliware/demo/actions/runs/2" };

test.each([
  [{ pending: null, waitForCompletion: true }, false],
  [{ pending, waitForCompletion: false }, false],
  [{ pending: null, runMissing: true, waitForCompletion: false }, false],
])("does not retry when polling is not available: %j", (options, expected) => {
  const execFileSync = jest.fn();
  const retry = jest.fn();
  expect(
    pollExactHeadCi({
      execFileSync,
      log: { info: jest.fn() },
      repoArg: [],
      attempt: 0,
      retry,
      ...options,
    }),
  ).toBe(expected);
  expect(execFileSync).not.toHaveBeenCalled();
  expect(retry).not.toHaveBeenCalled();
});

test.each([
  [
    "while the run remains active",
    () => {
      throw new Error("The run remains active.");
    },
  ],
  ["after a successful watch", () => "completed"],
])("polls the pending run and increments the retry attempt %s", (_label, watch) => {
  const execFileSync = jest.fn(watch);
  const retry = jest.fn((attempt) => attempt);
  expect(
    pollExactHeadCi({
      execFileSync,
      log: { info: jest.fn() },
      pending,
      repoArg: [],
      attempt: 4,
      waitForCompletion: true,
      retry,
    }),
  ).toBe(5);
  expect(retry).toHaveBeenCalledWith(5);
});

test("retries missing-run discovery every 10 seconds", () => {
  const log = { info: jest.fn() };
  const waitSync = jest.fn();
  const retry = jest.fn((attempt) => attempt);
  expect(
    pollExactHeadCi({
      execFileSync: jest.fn(),
      log,
      pending: null,
      runMissing: true,
      headSha: "abc",
      repoArg: [],
      attempt: 0,
      waitForCompletion: true,
      retry,
      waitSync,
    }),
  ).toBe(1);
  expect(waitSync).toHaveBeenCalledWith(10000);
  expect(log.info).toHaveBeenCalledWith(
    "No CI run is visible for abc. Checking again in 10 seconds (1/6).",
  );
  expect(retry).toHaveBeenCalledWith(1);
});

test("stops missing-run discovery after 60 seconds", () => {
  const waitSync = jest.fn();
  const retry = jest.fn();
  expect(
    pollExactHeadCi({
      execFileSync: jest.fn(),
      log: { info: jest.fn() },
      pending: null,
      runMissing: true,
      headSha: "abc",
      repoArg: [],
      attempt: 6,
      waitForCompletion: true,
      retry,
      waitSync,
    }),
  ).toBe(false);
  expect(waitSync).not.toHaveBeenCalled();
  expect(retry).not.toHaveBeenCalled();
});

test("stops watching a run after 30 attempts", () => {
  const execFileSync = jest.fn();
  const retry = jest.fn();
  expect(
    pollExactHeadCi({
      execFileSync,
      log: { info: jest.fn() },
      pending,
      repoArg: [],
      attempt: 30,
      waitForCompletion: true,
      retry,
    }),
  ).toBe(false);
  expect(execFileSync).not.toHaveBeenCalled();
  expect(retry).not.toHaveBeenCalled();
});
