import build from "../../../../../src/validation/ci/read/completed/run-result.mjs";
test("requires the exact successful run and job", () => {
  const data = { status: "completed", conclusion: "success", headSha: "abc" };
  expect(build(data, "abc", { test: true, failed: false }).passed).toBe(true);
  expect(build(data, "other", { test: true, failed: false }).passed).toBe(false);
  expect(build(data, "abc", { test: false, failed: true }).passed).toBe(false);
});
