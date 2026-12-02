import { jest } from "@jest/globals";
import readFallbackRuns from "../../../../../src/validation/ci/read/exact-head/recent-runs.mjs";

test("uses recent runs when the exact-commit query returns no matches", () => {
  const execFileSync = jest.fn(() =>
    JSON.stringify([
      { databaseId: 2, status: "completed", conclusion: "success", headSha: "other" },
      { databaseId: 1, status: "completed", conclusion: "success", headSha: "abc" },
    ]),
  );
  expect(readFallbackRuns(execFileSync, "abc", "eliware/demo", [])).toEqual([
    { databaseId: 1, status: "completed", conclusion: "success", headSha: "abc" },
  ]);
  expect(execFileSync.mock.calls[0][1]).toContain("--limit");
});

test("keeps exact-commit results without another query", () => {
  const runs = [{ databaseId: 1, status: "completed", conclusion: "success", headSha: "abc" }];
  const execFileSync = jest.fn();
  expect(readFallbackRuns(execFileSync, "abc", "eliware/demo", runs)).toEqual(runs);
  expect(execFileSync).not.toHaveBeenCalled();
});

test("validates the fallback run response", () => {
  const execFileSync = jest.fn(() => JSON.stringify([{ databaseId: "bad" }]));
  expect(() => readFallbackRuns(execFileSync, "abc", "eliware/demo", [])).toThrow(
    "malformed CI run records for abc",
  );
});
