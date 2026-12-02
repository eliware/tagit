import { jest } from "@jest/globals";
const defaultRunReleaseWaitCommand = jest.fn();
jest.unstable_mockModule("../../../../../src/commands/release-wait/run-release-wait.mjs", () => ({
  default: defaultRunReleaseWaitCommand,
}));
const { default: dispatchReleaseWait } =
  await import("../../../../../src/commands/release/dispatch/release/wait.mjs");

test("passes release-wait options and dependencies to the command boundary", async () => {
  const options = { command: "release-wait", tag: "v1.0.0" };
  const fs = {};
  const execFile = jest.fn();
  const result = { ci: true };
  const runReleaseWaitCommand = jest.fn().mockResolvedValue(result);
  await expect(dispatchReleaseWait(options, { runReleaseWaitCommand, fs, execFile })).resolves.toBe(
    result,
  );
  expect(runReleaseWaitCommand).toHaveBeenCalledWith({ options, fs, execFile });
});

test("uses the default release-wait command when no override is supplied", () => {
  const options = { command: "release-wait" };
  const dependencies = { fs: {} };
  dispatchReleaseWait(options, dependencies);
  expect(defaultRunReleaseWaitCommand).toHaveBeenCalledWith({ ...dependencies, options });
});
