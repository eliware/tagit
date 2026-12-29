import verifyTagAliases from "../../../../../src/commands/release-wait/resolve/tag/alias-policy.mjs";

test("accepts aliases that resolve to the same commit", () => {
  expect(() =>
    verifyTagAliases(["v1.2.3", "1.2.3"], "v1.2.3", "1.2.3", () => "same"),
  ).not.toThrow();
});

test("rejects aliases that resolve to different commits", () => {
  const exec = (_command, args) => args[1];
  expect(() => verifyTagAliases(["v1.2.3", "1.2.3"], "v1.2.3", "1.2.3", exec)).toThrow(
    "different commits",
  );
});
