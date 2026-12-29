import resolveExecutable from "../../../src/process/commands/resolve-executable.mjs";

test("keeps the executable unchanged on the supported platform", () => {
  expect(resolveExecutable("npm")).toBe("npm");
});
