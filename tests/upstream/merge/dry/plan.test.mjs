import { jest } from "@jest/globals";
import reportUpstreamDryRunPlan from "../../../../src/upstream/merge/dry/plan.mjs";

test("resolves and reports the upstream dry-run plan", () => {
  const execFileSync = jest.fn(() => "refs/remotes/upstream/main\n");
  const log = { log: jest.fn() };
  reportUpstreamDryRunPlan(execFileSync, log, "sync updates");
  expect(execFileSync).toHaveBeenCalledWith(
    "git",
    ["symbolic-ref", "--short", "refs/remotes/upstream/HEAD"],
    {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    },
  );
  expect(log.log).toHaveBeenCalledWith(
    'Dry run: can fetch upstream, merge refs/remotes/upstream/main with message "sync updates", then push.',
  );
});
