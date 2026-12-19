import { jest } from "@jest/globals";
import hasMergeHead from "../../../src/upstream/merge/head.mjs";

test("detects the merge head", () => {
  expect(hasMergeHead(jest.fn())).toBe(true);
  expect(
    hasMergeHead(() => {
      throw new Error("Missing merge head");
    }),
  ).toBe(false);
});
