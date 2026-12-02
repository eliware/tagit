import enforceReleaseJobPolicy from "../../../../../src/github/runs/release/job/acceptance-policy.mjs";

test("accepts successful required Ubuntu jobs", () => {
  const ubuntu = { name: "test", status: "completed", conclusion: "success" };
  expect(() =>
    enforceReleaseJobPolicy([ubuntu], [ubuntu], (job) => job.conclusion === "success"),
  ).not.toThrow();
});

test("rejects a release without a passing required Ubuntu job", () => {
  expect(() => enforceReleaseJobPolicy([], [], () => false)).toThrow("Ubuntu");
});
