import { jest } from "@jest/globals";
import readTestCommandPackageData from "../../../../src/validation/local/command/package-data.mjs";

test("reads package metadata from package.json", () => {
  const packageData = { name: "demo" };
  const fs = {
    existsSync: jest.fn(() => true),
    readFileSync: jest.fn(() => JSON.stringify(packageData)),
  };
  expect(readTestCommandPackageData(fs)).toEqual(packageData);
  expect(fs.readFileSync).toHaveBeenCalledWith("package.json", "utf8");
});

test("returns null when package.json is absent", () => {
  const fs = { existsSync: jest.fn(() => false), readFileSync: jest.fn() };
  expect(readTestCommandPackageData(fs)).toBeNull();
  expect(fs.readFileSync).not.toHaveBeenCalled();
});
