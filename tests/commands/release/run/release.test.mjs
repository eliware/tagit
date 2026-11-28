import { jest } from "@jest/globals";
import runReleaseCommand from "../../../../src/commands/release/run/release.mjs";

const base = () => ({
  options: { version: "1.2.3", dryRun: false },
  fs: { existsSync: () => false },
  execFileSync: jest.fn(),
  execFile: jest.fn(),
  log: { info: jest.fn() },
  gitOperations: jest.fn(() => ({ commitSha: "abc" })),
  reportReleaseRunLinks: jest.fn(async ({ log }) => log.info("CI run link")),
});

test("reports workflow run links before directing checks to release-wait", async () => {
  const deps = base();
  await runReleaseCommand(deps);
  expect(deps.gitOperations).toHaveBeenCalledWith(expect.anything(), deps.fs, deps.log, "1.2.3", {
    dryRun: false,
  });
  expect(deps.log.info).toHaveBeenCalledWith("CI run link");
  expect(deps.log.info).toHaveBeenCalledWith(
    "Run tagit release-wait to check CI and applicable publication for v1.2.3.",
  );
  expect(deps.reportReleaseRunLinks.mock.invocationCallOrder[0]).toBeLessThan(
    deps.log.info.mock.invocationCallOrder[1],
  );
});
test("keeps dry-run and template releases non-mutating", async () => {
  const dry = base();
  dry.options.dryRun = true;
  await runReleaseCommand(dry);
  expect(dry.gitOperations).not.toHaveBeenCalled();
  const template = base();
  template.fs.existsSync = () => true;
  await runReleaseCommand(template);
  expect(template.gitOperations).not.toHaveBeenCalled();
  expect(dry.reportReleaseRunLinks).not.toHaveBeenCalled();
  expect(template.reportReleaseRunLinks).not.toHaveBeenCalled();
});
test("validates package version before a release dry-run", async () => {
  const dry = base();
  dry.options.dryRun = true;
  dry.fs.existsSync = (file) => file === "package.json";
  dry.fs.readFileSync = () => JSON.stringify({ version: "1.2.2" });
  await expect(runReleaseCommand(dry)).rejects.toThrow("does not match");
  expect(dry.gitOperations).not.toHaveBeenCalled();
});
