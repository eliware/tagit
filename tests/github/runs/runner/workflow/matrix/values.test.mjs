import readWorkflowMatrixValues from "../../../../../../src/github/runs/runner/workflow/matrix/values.mjs";

test("reads inline runner matrix values", () => {
  expect(
    readWorkflowMatrixValues(
      [
        "    strategy:",
        "      matrix:",
        "        os: [ubuntu-latest, windows-latest]",
        "    runs-on: ${{ matrix.os }}",
      ],
      "os",
    ),
  ).toEqual(["ubuntu-latest", "windows-latest"]);
});

test("reads block runner matrix values", () => {
  expect(
    readWorkflowMatrixValues(
      [
        "    strategy:",
        "      matrix:",
        "        os:",
        "          - ",
        "          - ubuntu-latest",
        "          - windows-latest",
        "        node: [20, 22]",
        "    runs-on: ${{ matrix.os }}",
      ],
      "os",
    ),
  ).toEqual(["ubuntu-latest", "windows-latest"]);
});

test("reads one scalar matrix value", () => {
  expect(
    readWorkflowMatrixValues(["    strategy:", "      matrix:", "        os: ubuntu-latest"], "os"),
  ).toEqual(["ubuntu-latest"]);
});

test.each([
  [[], "os"],
  [["    strategy:"], "os"],
  [["    strategy: { matrix: {} }"], "os"],
  [["    strategy:", "      matrix:"], "os"],
  [["    strategy:", "      matrix: { os: [ubuntu-latest] }"], "os"],
  [["    strategy:", "      matrix:", "        node: [20, 22]"], "os"],
  [["    strategy:", "      matrix:", "        include:", "          - os: ubuntu-latest"], "os"],
])("returns no values for an unsupported matrix declaration", (lines, key) => {
  expect(readWorkflowMatrixValues(lines, key)).toEqual([]);
});
