import { jest } from "@jest/globals";
import readExactHeadRuns from "../../../../../src/validation/ci/read/exact-head/runs.mjs";

test("reads and validates runs for an exact commit", () => {
  const execFileSync = jest.fn(() =>
    JSON.stringify([{ databaseId: 1, status: "completed", conclusion: "success", headSha: "abc" }]),
  );
  expect(readExactHeadRuns(execFileSync, "abc", "eliware/demo").runs).toHaveLength(1);
});

test("executes a fallback query when the exact-commit query returns no runs", () => {
  const execFileSync = jest
    .fn()
    .mockReturnValueOnce("[]")
    .mockReturnValueOnce(
      JSON.stringify([
        { databaseId: 2, status: "completed", conclusion: "success", headSha: "other" },
        { databaseId: 1, status: "completed", conclusion: "success", headSha: "abc" },
      ]),
    );
  expect(readExactHeadRuns(execFileSync, "abc", "eliware/demo").runs).toEqual([
    { databaseId: 1, status: "completed", conclusion: "success", headSha: "abc" },
  ]);
  expect(execFileSync).toHaveBeenCalledTimes(2);
  expect(execFileSync.mock.calls[1][1]).toContain("--limit");
});

test("reads a selected run using view mode and merges its identity", () => {
  const execFileSync = jest.fn(() =>
    JSON.stringify({ status: "completed", conclusion: "success", headSha: "abc" }),
  );
  const result = readExactHeadRuns(execFileSync, "abc", null, { databaseId: 2, url: "url" });
  expect(result.runs[0]).toMatchObject({ databaseId: 2, headSha: "abc" });
});

test("wraps malformed GitHub responses with commit context", () => {
  const execFileSync = jest.fn(() => "{bad");
  expect(() => readExactHeadRuns(execFileSync, "abc", "eliware/demo")).toThrow(
    "Cannot inspect GitHub Actions runs for abc",
  );
});

test("wraps malformed run records with commit context", () => {
  const execFileSync = jest.fn(() => JSON.stringify([{ databaseId: "bad" }]));
  expect(() => readExactHeadRuns(execFileSync, "abc", "eliware/demo")).toThrow(
    "Cannot inspect GitHub Actions runs for abc",
  );
});
