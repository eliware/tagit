import parseWorkflowMatrixValues from "../../../../../../src/github/runs/runner/workflow/matrix/parse-values.mjs";

test("parses inline matrix values", () => {
  expect(parseWorkflowMatrixValues("[ubuntu-latest, windows-latest]", [])).toEqual([
    "ubuntu-latest",
    "windows-latest",
  ]);
});

test("parses block matrix values and skips blank entries", () => {
  expect(
    parseWorkflowMatrixValues("", [
      "          - ",
      "          - ubuntu-latest",
      "          - windows-latest",
    ]),
  ).toEqual(["ubuntu-latest", "windows-latest"]);
});

test("parses one scalar matrix value", () => {
  expect(parseWorkflowMatrixValues("ubuntu-latest", [])).toEqual(["ubuntu-latest"]);
});

test("removes quotes and empty inline values", () => {
  expect(parseWorkflowMatrixValues("['ubuntu-latest', , \"windows-latest\"]", [])).toEqual([
    "ubuntu-latest",
    "windows-latest",
  ]);
});
