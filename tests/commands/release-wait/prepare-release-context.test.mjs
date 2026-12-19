import prepare from "../../../src/commands/release-wait/prepare-release-context.mjs";
test("prepares release identity without runner files", () => {
  const git = (_cmd, args) =>
    args[0] === "rev-parse" ? "abc" : "https://github.com/eliware/demo.git";
  const fs = { existsSync: () => false };
  expect(
    prepare(git, fs, {
      version: "1.2.3",
      release: { commitSha: "abc" },
      maxPolls: 1,
      npmRetries: 1,
      pollMs: 0,
      npmRetryMs: 0,
    }),
  ).toMatchObject({ repo: "eliware/demo", headSha: "abc" });
});
