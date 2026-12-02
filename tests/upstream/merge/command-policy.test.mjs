import shouldRunUpstreamDryRun from "../../../src/upstream/merge/command-policy.mjs";

test("runs a dry-run when the option is set", () => {
  expect(shouldRunUpstreamDryRun(true)).toBe(true);
});

test("does not run a dry-run when the option is absent", () => {
  expect(shouldRunUpstreamDryRun(false)).toBe(false);
});
