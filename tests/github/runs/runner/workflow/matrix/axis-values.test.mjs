import readMatrixAxisValues from "../../../../../../src/github/runs/runner/workflow/matrix/axis-values.mjs";

test("reads inline and scalar values without consuming following lines", () => {
  expect(readMatrixAxisValues("[ubuntu-latest, windows-latest]", [], 8)).toEqual([
    "ubuntu-latest",
    "windows-latest",
  ]);
  expect(readMatrixAxisValues("ubuntu-latest", [], 8)).toEqual(["ubuntu-latest"]);
});

test("reads block values until the next axis", () => {
  expect(readMatrixAxisValues("", ["          - ubuntu-latest", "        node: [20]"], 8)).toEqual([
    "ubuntu-latest",
  ]);
});
