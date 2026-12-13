import readWorkflowMatrixValues from "../../../../../../src/github/runs/runner/workflow/matrix/values.mjs";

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
