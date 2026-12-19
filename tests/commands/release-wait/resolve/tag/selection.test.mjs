import readTagSelection from "../../../../../src/commands/release-wait/resolve/tag/selection.mjs";

test("selects the highest stable version from the merged tags", () => {
  expect(readTagSelection(() => "v1.2.0\nv1.10.0\n")).toEqual({
    tag: "v1.10.0",
    version: "1.10.0",
  });
});
