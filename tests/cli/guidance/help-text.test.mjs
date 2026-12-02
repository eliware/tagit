import helpText from "../../../src/cli/guidance/help-text.mjs";
test("documents the owner and DevOps command boundary", () => {
  expect(helpText()).toContain("Project owners can run notes, push, and preflight.");
  expect(helpText()).toContain("DevOps can run release and release-wait after preflight passes.");
});

test("documents release version and current-branch push behavior", () => {
  expect(helpText()).toContain("release --version X.Y.Z");
  expect(helpText()).toContain("Use the version set in package.json.");
  expect(helpText()).toContain("Show the installed tagit version at the command root.");
  expect(helpText()).toContain("For release, check that --version matches package.json.");
  expect(helpText()).toContain("Push existing commits from the current branch.");
});

test("documents dry-run behavior for each executable", () => {
  expect(helpText()).toContain("push [--dry-run]");
  expect(helpText()).toContain("For push, skip push and CI lookup.");
  expect(helpText()).toContain("For release, check that --version matches package.json.");
  expect(helpText()).toContain("Skip preflight, commit, tag, push, and publication.");
  expect(helpText()).toContain("The upstream executable shows the merge plan without changes.");
  expect(helpText()).toContain("Standalone executable:");
  expect(helpText()).toContain("upstream [--dry-run] [merge-message...]");
});

test("documents upstream merge message constraints", () => {
  expect(helpText()).toContain("Limit merge messages to 500 characters.");
  expect(helpText()).toContain("Do not use control characters.");
});

test("does not advertise removed validation options", () => {
  expect(helpText()).not.toContain("--ignore-100x4");
  expect(helpText()).not.toContain("--ignore-monolith-limits");
});
