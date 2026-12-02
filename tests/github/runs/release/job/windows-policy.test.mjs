import enforceReleaseWindowsPolicy from "../../../../../src/github/runs/release/job/windows-policy.mjs";

const successful = (job) => job.status === "completed" && job.conclusion === "success";

test("accepts absent Windows jobs as optional", () => {
  const ubuntu = { name: "test", status: "completed", conclusion: "success" };
  expect(enforceReleaseWindowsPolicy([ubuntu], [], successful)).toEqual([]);
});

test("rejects failing Windows jobs when a Windows run is present", () => {
  const ubuntu = { name: "test", status: "completed", conclusion: "success" };
  const windows = { name: "windows", status: "completed", conclusion: "failure" };
  expect(() => enforceReleaseWindowsPolicy([ubuntu, windows], [windows], successful)).toThrow(
    "failing Windows",
  );
});
