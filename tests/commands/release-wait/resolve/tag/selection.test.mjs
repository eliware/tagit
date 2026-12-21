import readTagSelection from "../../../../../src/commands/release-wait/resolve/tag/selection.mjs";

test("selects the highest stable version from the merged tags", () => {
  expect(readTagSelection(() => "v1.2.0\nv1.10.0\n")).toEqual({
    tag: "v1.10.0",
    version: "1.10.0",
  });
});

test("accepts equivalent tags that identify the same commit", () => {
  const exec = (_command, args) => (args[0] === "tag" ? "v1.2.3\n1.2.3\n" : "same-sha");
  expect(readTagSelection(exec)).toEqual({ tag: "v1.2.3", version: "1.2.3" });
});

test("rejects equivalent tags that identify different commits", () => {
  const exec = (_command, args) => (args[0] === "tag" ? "v1.2.3\n1.2.3\n" : args[1]);
  expect(() => readTagSelection(exec)).toThrow("different commits");
});
