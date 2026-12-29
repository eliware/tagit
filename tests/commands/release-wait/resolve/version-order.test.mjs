import compareVersions from "../../../../src/commands/release-wait/resolve/version-order.mjs";

test("orders components by digit count before digit value", () => {
  expect(compareVersions("1.10.0", "1.9.0")).toBeGreaterThan(0);
  expect(compareVersions("1.9.0", "1.10.0")).toBeLessThan(0);
});

test("orders equal-length components by digit value", () => {
  expect(compareVersions("1.2.0", "1.3.0")).toBeLessThan(0);
  expect(compareVersions("1.3.0", "1.2.0")).toBeGreaterThan(0);
});

test("compares versions with and without a v prefix", () => {
  expect(compareVersions("v1.2.3", "1.2.3")).toBe(0);
});

test("compares large components without number precision loss", () => {
  expect(compareVersions("v9007199254740993.0.0", "v9007199254740992.0.0")).toBeGreaterThan(0);
});

test("orders versions with extra components", () => {
  expect(compareVersions("v1.2.3.4", "v1.2.3")).toBeGreaterThan(0);
  expect(compareVersions("v1.2.3", "v1.2.3.4")).toBeLessThan(0);
});
