import removeVersionValue from "../../../../src/cli/arguments/version/value-filter.mjs";

test("removes the value for a command version option", () => {
  expect(removeVersionValue(["release", "--version", "1.2.3", "--dry-run"], "release")).toEqual([
    "release",
    "--version",
    "--dry-run",
  ]);
});

test("keeps arguments when no command version value exists", () => {
  expect(removeVersionValue(["--version"], null)).toEqual(["--version"]);
});
