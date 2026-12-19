import verify from "../../../../../src/github/runs/release/job/policy.mjs";
test("requires named successful jobs", () => {
  const jobs = ["validate", "publish"].map((name) => ({
    name,
    status: "completed",
    conclusion: "success",
  }));
  expect(verify(jobs, ["validate", "publish"])).toEqual(jobs);
  expect(() => verify(jobs, ["test"])).toThrow();
  expect(() => verify([{ name: "test", status: "completed", conclusion: "skipped" }])).toThrow();
});
