import validateCommandPolicy from "../../../src/cli/arguments/command-policy.mjs";

test.each([
  [["notes", "--dry-run"], "notes", "requires push"],
  [["notes", "--version", "1.0.0"], "notes", "requires release"],
  [["release-wait", "--version", "1.0.0"], "release-wait", "latest tag"],
  [["release"], "release", "required"],
])("rejects options that violate command policy: %s", (argv, command, message) => {
  expect(() => validateCommandPolicy(argv, command)).toThrow(message);
});

test("accepts a release command with an exact version", () => {
  expect(() => validateCommandPolicy(["release", "--version", "1.2.3"], "release")).not.toThrow();
});

test("accepts commands that do not require a release version", () => {
  expect(() => validateCommandPolicy(["notes"], "notes")).not.toThrow();
});

test("rejects a release option without a version value", () => {
  expect(() => validateCommandPolicy(["release", "--version", "--dry-run"], "release")).toThrow(
    "required",
  );
});
