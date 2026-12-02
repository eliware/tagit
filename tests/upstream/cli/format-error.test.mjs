import formatUpstreamCliError from "../../../src/upstream/cli/format-error.mjs";

test("formats Error values with their message", () => {
  expect(formatUpstreamCliError(new Error("merge failed"))).toBe("merge failed");
});

test("formats non-Error values as text", () => {
  expect(formatUpstreamCliError("merge failed")).toBe("merge failed");
});
