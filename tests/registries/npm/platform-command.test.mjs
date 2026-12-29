import buildPlatformNpmCommand from "../../../src/registries/npm/platform-command.mjs";

test("builds the npm command with its arguments", () => {
  const args = ["view", "demo@1.0.0", "version", "--json"];
  expect(buildPlatformNpmCommand(args)).toEqual({
    executable: "npm",
    args,
    options: { encoding: "utf8" },
  });
});
