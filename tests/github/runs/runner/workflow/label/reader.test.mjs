import parseWorkflowRunnerLabels from "../../../../../../src/github/runs/runner/workflow/label/reader.mjs";

test("parses jobs before mapping runner labels", () => {
  expect(parseWorkflowRunnerLabels("jobs:\n  validate:\n    runs-on: ubuntu-latest\n")).toEqual({
    validate: ["ubuntu"],
  });
});

test("returns no labels when workflow jobs are absent", () => {
  expect(parseWorkflowRunnerLabels("name: no jobs")).toEqual({});
});

test("maps matrix runner values to their expanded job names", () => {
  expect(
    parseWorkflowRunnerLabels(
      [
        "jobs:",
        "  test:",
        "    strategy:",
        "      matrix:",
        "        os: [ubuntu-latest, windows-latest, macos-latest]",
        "    runs-on: ${{ matrix.os }}",
      ].join("\n"),
    ),
  ).toMatchObject({
    "test (ubuntu-latest)": ["ubuntu"],
    "test (windows-latest)": ["windows"],
  });
  expect(
    parseWorkflowRunnerLabels(
      [
        "jobs:",
        "  test:",
        "    strategy:",
        "      matrix:",
        "        os: [ubuntu-latest, windows-latest, macos-latest]",
        "    runs-on: ${{ matrix.os }}",
      ].join("\n"),
    )["test (macos-latest)"],
  ).toBeUndefined();
});
