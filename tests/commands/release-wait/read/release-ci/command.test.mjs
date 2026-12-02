import buildReleaseCiArgs from "../../../../../src/commands/release-wait/read/release-ci/command.mjs";

test("builds arguments to list release CI runs", () => {
  expect(
    buildReleaseCiArgs("eliware/demo", {
      action: "list",
      headSha: "abc",
      tag: "v1.0.0",
      workflowPath: ".github/workflows/ci.yaml",
    }),
  ).toEqual([
    "run",
    "list",
    "--repo",
    "eliware/demo",
    "--commit",
    "abc",
    "--workflow",
    ".github/workflows/ci.yaml",
    "--limit",
    "100",
    "--json",
    "databaseId,createdAt,headSha,headBranch,url",
  ]);
});

test("filters run links by branch when requested", () => {
  expect(
    buildReleaseCiArgs("eliware/demo", {
      action: "list",
      branch: "main",
      headSha: "abc",
      workflowPath: ".github/workflows/ci.yaml",
    }),
  ).toEqual([
    "run",
    "list",
    "--repo",
    "eliware/demo",
    "--commit",
    "abc",
    "--workflow",
    ".github/workflows/ci.yaml",
    "--branch",
    "main",
    "--limit",
    "100",
    "--json",
    "databaseId,createdAt,headSha,headBranch,url",
  ]);
});

test("builds a workflow-scoped fallback query without a commit filter", () => {
  expect(
    buildReleaseCiArgs("eliware/demo", {
      action: "fallback",
      headSha: "abc",
      tag: "v1.0.0",
      workflowPath: ".github/workflows/ci.yaml",
    }),
  ).toEqual([
    "run",
    "list",
    "--repo",
    "eliware/demo",
    "--workflow",
    ".github/workflows/ci.yaml",
    "--limit",
    "1000",
    "--json",
    "databaseId,createdAt,headSha,headBranch,url",
  ]);
});

test("keeps a requested branch filter in the fallback query", () => {
  expect(
    buildReleaseCiArgs("eliware/demo", {
      action: "fallback",
      branch: "main",
      headSha: "abc",
      tag: "v1.0.0",
      workflowPath: ".github/workflows/ci.yaml",
    }),
  ).toEqual([
    "run",
    "list",
    "--repo",
    "eliware/demo",
    "--workflow",
    ".github/workflows/ci.yaml",
    "--branch",
    "main",
    "--limit",
    "1000",
    "--json",
    "databaseId,createdAt,headSha,headBranch,url",
  ]);
});

test("builds arguments to read release CI details", () => {
  expect(buildReleaseCiArgs("eliware/demo", { action: "view", databaseId: 7 })).toEqual([
    "run",
    "view",
    "7",
    "--repo",
    "eliware/demo",
    "--json",
    "databaseId,status,conclusion,headSha,jobs,url",
  ]);
});
