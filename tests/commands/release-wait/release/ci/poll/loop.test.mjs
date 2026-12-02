import { jest } from "@jest/globals";
import runReleaseCiPollLoop from "../../../../../../src/commands/release-wait/release/ci/poll/loop.mjs";

test("fails after the poll loop finds no release workflow", async () => {
  await expect(
    runReleaseCiPollLoop({
      execFile: jest.fn((_command, _args, _options, callback) => callback(null, "[]", "")),
      repo: "eliware/demo",
      headSha: "abc",
      tag: "v1.0.0",
      pollMs: 0,
      maxPolls: 1,
      sleep: jest.fn(),
      log: { info: jest.fn() },
      workflowPath: ".github/workflows/ci.yaml",
      workflowLabel: "CI",
      runnerLabelsByJobName: {},
    }),
  ).rejects.toThrow("did not complete");
});
