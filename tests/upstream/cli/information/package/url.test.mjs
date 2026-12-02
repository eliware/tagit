import getPackageJsonUrl from "../../../../../src/upstream/cli/information/package/url.mjs";

test("resolves the package metadata URL relative to the information module", () => {
  expect(
    getPackageJsonUrl("file:///repo/src/upstream/cli/information/package/version.mjs"),
  ).toEqual(
    new URL(
      "../../../../../package.json",
      "file:///repo/src/upstream/cli/information/package/version.mjs",
    ),
  );
});
