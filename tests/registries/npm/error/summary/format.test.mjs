import formatNpmErrorSummary from "../../../../../src/registries/npm/error/summary/format.mjs";

test("formats safe npm error summaries", () => {
  expect(formatNpmErrorSummary({ type: "not-found" })).toBe("404 not found");
  expect(formatNpmErrorSummary({ type: "code", code: "E404" })).toBe("E404");
  expect(formatNpmErrorSummary({ type: "other", message: "private detail" })).toBe(
    "request failed",
  );
});
