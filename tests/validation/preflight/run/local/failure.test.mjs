import localTestCommandFailure from "../../../../../src/validation/preflight/run/local/failure.mjs";

test("formats command output as a blocked test result", () => {
  expect(localTestCommandFailure({ stdout: "failure", stderr: "details" })).toContain(
    "BLOCKED: test failed.",
  );
  const message = localTestCommandFailure({ stdout: "failure", stderr: "details" });
  expect(message).toContain("failure");
  expect(message).toContain("details");
});

test("formats missing command output", () => {
  expect(localTestCommandFailure({})).toContain("BLOCKED: test failed.");
});
