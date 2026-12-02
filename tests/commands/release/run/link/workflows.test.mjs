import buildReleaseRunLinkWorkflows from "../../../../../src/commands/release/run/link/workflows.mjs";

test("builds main and applicable tag workflow queries", () => {
  expect(
    buildReleaseRunLinkWorkflows("v1.2.3", {
      workflows: [
        { workflowPath: ".github/workflows/npm.yaml", profile: "npm" },
        { workflowPath: ".github/workflows/ghcr.yaml", profile: "ghcr" },
      ],
    }),
  ).toEqual([
    { branch: "main", profile: "main CI", workflowPath: ".github/workflows/ci.yaml" },
    { branch: "v1.2.3", profile: "tag npm", workflowPath: ".github/workflows/npm.yaml" },
    { branch: "v1.2.3", profile: "tag ghcr", workflowPath: ".github/workflows/ghcr.yaml" },
  ]);
});

test("queries main CI when no tag publication workflow applies", () => {
  expect(buildReleaseRunLinkWorkflows("v1.2.3", { workflows: [] })).toEqual([
    { branch: "main", profile: "main CI", workflowPath: ".github/workflows/ci.yaml" },
  ]);
});
