import evaluateRequiredPlatformPolicy from "../../../src/validation/ci/required-platform-policy.mjs";

const successful = (job) => job.status === "completed" && job.conclusion === "success";

test("reports failed jobs and passing Ubuntu jobs", () => {
  expect(
    evaluateRequiredPlatformPolicy(
      [
        { labels: ["ubuntu-latest"], status: "completed", conclusion: "success" },
        { labels: ["windows-latest"], status: "completed", conclusion: "failure" },
      ],
      successful,
    ),
  ).toEqual({ failed: true, ubuntu: true });
});

test("accepts skipped jobs and requires a successful Ubuntu job", () => {
  expect(
    evaluateRequiredPlatformPolicy(
      [
        { labels: ["ubuntu-latest"], status: "completed", conclusion: "skipped" },
        { status: "completed", conclusion: "success" },
      ],
      successful,
    ),
  ).toEqual({ failed: false, ubuntu: false });
});
