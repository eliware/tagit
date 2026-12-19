import resolveExactHeadFallback from "../../../../../src/validation/ci/read/exact-head/fallback.mjs";

test("keeps exact-head runs without building a fallback query", () => {
  const runs = [{ headSha: "abc" }, { headSha: "other" }];
  expect(resolveExactHeadFallback(runs, "abc", "eliware/demo")).toEqual({
    runs: [{ headSha: "abc" }],
    fallbackArgs: null,
  });
});

test("builds a recent-run query for the selected repository", () => {
  expect(resolveExactHeadFallback([], "abc", "eliware/demo")).toEqual({
    runs: null,
    fallbackArgs: [
      "run",
      "list",
      "--workflow",
      "ci.yaml",
      "--repo",
      "eliware/demo",
      "--limit",
      "1000",
      "--json",
      "databaseId,status,conclusion,headSha,url",
    ],
  });
});

test("builds a recent-run query for the default repository", () => {
  expect(resolveExactHeadFallback([], "abc")).toEqual({
    runs: null,
    fallbackArgs: [
      "run",
      "list",
      "--workflow",
      "ci.yaml",
      "--limit",
      "1000",
      "--json",
      "databaseId,status,conclusion,headSha,url",
    ],
  });
});
