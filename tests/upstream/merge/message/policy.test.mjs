import enforceMergeMessagePolicy from "../../../../src/upstream/merge/message/policy.mjs";

test("accepts messages at the length limit", () => {
  expect(() => enforceMergeMessagePolicy("x".repeat(500))).not.toThrow();
});

test("rejects messages that exceed the length limit", () => {
  expect(() => enforceMergeMessagePolicy("x".repeat(501))).toThrow("too long");
});

test("rejects control characters", () => {
  expect(() => enforceMergeMessagePolicy("bad\nmessage")).toThrow("unsupported control characters");
});
