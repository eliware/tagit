import { jest } from "@jest/globals";

const showUpstreamVersion = jest.fn();
jest.unstable_mockModule("../../../../../src/upstream/cli/information/version.mjs", () => ({
  default: showUpstreamVersion,
}));

const { default: showUpstreamPackageVersion } =
  await import("../../../../../src/upstream/cli/information/package/version.mjs");

test("reads the package version from the information module URL", () => {
  const readFileSync = jest.fn();
  const log = { log: jest.fn() };
  showUpstreamPackageVersion(readFileSync, log);
  expect(showUpstreamVersion).toHaveBeenCalledWith(readFileSync, expect.any(URL), log);
});
