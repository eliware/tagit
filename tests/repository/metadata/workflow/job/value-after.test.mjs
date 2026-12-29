import valueAfter from "../../../../../src/repository/metadata/workflow/job/value-after.mjs";

test("reads a workflow job value", () => {
  expect(valueAfter("      - run: npm ci", "run")).toBe("npm ci");
  expect(valueAfter("      - name: setup", "run")).toBeNull();
});
