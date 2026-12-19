import evaluate from "../../../../../src/validation/ci/read/completed/evaluate-run-jobs.mjs";
test("requires one successful test job without runner metadata", () => {
  const job = { name: "test", status: "completed", conclusion: "success" };
  expect(evaluate({ jobs: [job] }, 1)).toEqual({ test: true, failed: false });
  expect(evaluate({ jobs: [job, job] }, 1).test).toBe(false);
  expect(evaluate({ jobs: [{ ...job, name: "other" }] }, 1).test).toBe(false);
  expect(() => evaluate({ jobs: null }, 1)).toThrow();
});
