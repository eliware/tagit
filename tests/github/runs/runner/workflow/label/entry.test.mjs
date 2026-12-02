import resolveWorkflowJobLabelEntries from "../../../../../../src/github/runs/runner/workflow/label/entry.mjs";

test("resolves display-name and job-id entries for declared runner labels", () => {
  expect(
    resolveWorkflowJobLabelEntries("validate", [
      "    name: Validation",
      "    runs-on: ubuntu-latest",
    ]),
  ).toEqual([
    { name: "Validation", labels: ["ubuntu"] },
    { name: "validate", labels: ["ubuntu"] },
  ]);
});

test("returns no entries when a job has no runner declaration", () => {
  expect(resolveWorkflowJobLabelEntries("validate", ["    steps: []"])).toEqual([]);
});
