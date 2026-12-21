import selectLatestReleaseTag from "../../../../src/commands/release-wait/resolve/select-latest-tag.mjs";

test("selects the highest semantic release tag", () => {
  expect(
    selectLatestReleaseTag([
      "v1.11.0-rc.1",
      "v1.10.0",
      "v1.10.3",
      "v1.10.2",
      "v1.10.1",
      "v1.9.0",
      "1.10.3",
    ]),
  ).toBe("v1.10.3");
});

test("rejects when no semantic release tag exists", () => {
  expect(() => selectLatestReleaseTag(["v-next", "v1.2.3-rc.1"])).toThrow("not a semantic");
});

test("reports when no tags exist", () => {
  expect(() => selectLatestReleaseTag([])).toThrow("none");
});

test("rejects noncanonical leading-zero release tags", () => {
  expect(() => selectLatestReleaseTag(["v01.2.3"])).toThrow("not a semantic");
});

test("compares large semantic version components without number precision loss", () => {
  expect(selectLatestReleaseTag(["v9007199254740992.0.0", "v9007199254740993.0.0"])).toBe(
    "v9007199254740993.0.0",
  );
});

test.each([[["1.10.3", "v1.10.3"]], [["v1.10.3", "1.10.3"]]])(
  "prefers the canonical v-prefixed tag when versions tie",
  (tags) => {
    expect(selectLatestReleaseTag(tags)).toBe("v1.10.3");
  },
);

test("ignores tags with repeated version prefixes", () => {
  expect(selectLatestReleaseTag(["vv9.0.0", "v1.2.3"])).toBe("v1.2.3");
  expect(() => selectLatestReleaseTag(["vv9.0.0"])).toThrow("not a semantic");
});
