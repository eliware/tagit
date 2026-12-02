import { jest } from "@jest/globals";
const runAttempt = jest.fn();
jest.unstable_mockModule(
  "../../../../../../src/commands/release-wait/release/ci/poll/run-attempt.mjs",
  () => ({ default: runAttempt }),
);
const { default: runReleaseCiPollLoop } =
  await import("../../../../../../src/commands/release-wait/release/ci/poll/loop.mjs");

function pollOptions(overrides = {}) {
  return {
    execFile: jest.fn(),
    repo: "eliware/demo",
    headSha: "abc",
    tag: "v1.0.0",
    pollMs: 10,
    maxPolls: 2,
    sleep: jest.fn(),
    log: { info: jest.fn() },
    workflowPath: ".github/workflows/ci.yaml",
    workflowLabel: "CI",
    runnerLabelsByJobName: {},
    ...overrides,
  };
}

beforeEach(() => jest.clearAllMocks());

test("fails after the poll loop finds no release workflow", async () => {
  runAttempt.mockResolvedValue(null);
  await expect(runReleaseCiPollLoop(pollOptions({ maxPolls: 1 }))).rejects.toThrow(
    "did not complete",
  );
});

test("returns a completed release workflow result", async () => {
  runAttempt.mockResolvedValue({ databaseId: 1 });
  await expect(runReleaseCiPollLoop(pollOptions())).resolves.toEqual({ databaseId: 1 });
});

test("waits and retries while a release workflow remains pending", async () => {
  const options = pollOptions();
  runAttempt.mockResolvedValueOnce({ pending: true }).mockResolvedValueOnce({ databaseId: 1 });
  await expect(runReleaseCiPollLoop(options)).resolves.toEqual({ databaseId: 1 });
  expect(options.sleep).toHaveBeenCalledWith(10);
});

test("recovers a transient poll error and continues", async () => {
  const options = pollOptions();
  runAttempt.mockRejectedValueOnce(new Error("network")).mockResolvedValueOnce(null);
  await expect(runReleaseCiPollLoop(options)).rejects.toThrow("did not complete");
  expect(options.sleep).toHaveBeenCalledTimes(1);
});

test("does not retry a completed failure", async () => {
  const options = pollOptions();
  const error = Object.assign(new Error("workflow failed"), { code: "ERR_RELEASE_CI_FAILED" });
  runAttempt.mockRejectedValue(error);
  await expect(runReleaseCiPollLoop(options)).rejects.toBe(error);
  expect(options.sleep).not.toHaveBeenCalled();
});
