import outputExcerpt from "../../../src/output/redaction/excerpt.mjs";

test("returns bounded output excerpts", () => {
  expect(outputExcerpt("abc", 3)).toBe("abc");
  expect(outputExcerpt("abcdef", 3)).toBe("abc\n...[output truncated]");
});
