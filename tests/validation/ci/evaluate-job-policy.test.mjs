import evaluateJobPolicy from "../../../src/validation/ci/evaluate-job-policy.mjs";

const success = (job) => job.status === "completed" && job.conclusion === "success";

test("requires Ubuntu and treats absent Windows as optional", () => {
  expect(
    evaluateJobPolicy(
      [{ name: "build", labels: ["ubuntu-latest"], status: "completed", conclusion: "success" }],
      success,
    ),
  ).toMatchObject({ failed: false, ubuntu: true, windows: { passed: true, successful: false } });
});

test("coordinates required platform and Windows policy results", () => {
  const result = evaluateJobPolicy(
    [
      { name: "build", labels: ["ubuntu-latest"], status: "completed", conclusion: "success" },
      {
        name: "build-windows",
        labels: ["windows-latest"],
        status: "completed",
        conclusion: "failure",
      },
    ],
    success,
  );
  expect(result).toEqual({
    failed: true,
    ubuntu: true,
    windows: { present: true, passed: false, successful: false },
  });
});
