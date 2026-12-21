import recoverNotesDiff from "../../../../src/commands/notes/read/diff-buffer.mjs";

test("trims and limits partial diff output", () => {
  const error = { code: "ENOBUFS", stdout: `  ${"x".repeat(12002)}  ` };
  expect(recoverNotesDiff(error)).toBe("x".repeat(12001));
});

test("rethrows errors that do not include partial buffer output", () => {
  const error = new Error("Git failed.");
  expect(() => recoverNotesDiff(error)).toThrow(error);
  expect(() => recoverNotesDiff({ code: "ENOBUFS" })).toThrow();
});

test("reports a buffer limit when Git provides no partial text", () => {
  expect(recoverNotesDiff({ code: "ENOBUFS", stdout: "" })).toContain("diff unavailable");
  expect(recoverNotesDiff({ code: "ENOBUFS", stdout: Buffer.alloc(0) })).toContain(
    "diff unavailable",
  );
});

test("marks short partial output as truncated", () => {
  expect(recoverNotesDiff({ code: "ENOBUFS", stdout: "partial" })).toContain("diff truncated");
});
