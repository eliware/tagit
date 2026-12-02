import parseVersionOption from "../../../../src/cli/arguments/parse/version-option.mjs";

test("reads and validates a release version", () => {
  expect(parseVersionOption(["--version", "2.3.4"])).toBe("2.3.4");
  expect(parseVersionOption([])).toBeNull();
});

test("rejects malformed versions", () => {
  expect(() => parseVersionOption(["--version", "x"])).toThrow("Invalid release version");
});

test("returns null for missing or option-like optional versions", () => {
  expect(parseVersionOption(["--version"])).toBeNull();
  expect(parseVersionOption(["--version", "--dry-run"])).toBeNull();
});
