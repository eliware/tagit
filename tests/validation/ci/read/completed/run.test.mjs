import read from "../../../../../src/validation/ci/read/completed/run.mjs";
test("checks completed run identity and required test", () => {
  const exec = () =>
    JSON.stringify({
      status: "completed",
      conclusion: "success",
      headSha: "abc",
      jobs: [{ name: "test", status: "completed", conclusion: "success" }],
    });
  expect(read(exec, 1, "abc").passed).toBe(true);
  expect(read(exec, 1, "other").passed).toBe(false);
});
test("rejects invalid run data", () => expect(() => read(() => "null", 1, "abc")).toThrow());
