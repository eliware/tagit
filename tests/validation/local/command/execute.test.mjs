import { jest } from "@jest/globals";
const validateTestCommand = jest.fn();
jest.unstable_mockModule("../../../../src/validation/local/command/policy.mjs", () => ({
  default: validateTestCommand,
}));
const { default: buildTestCheck } =
  await import("../../../../src/validation/local/command/execute.mjs");

const fs = {
  existsSync: jest.fn(() => true),
  lstatSync: jest.fn(() => ({ isSymbolicLink: () => false })),
  readFileSync: jest.fn((file) =>
    JSON.stringify(
      file === "node_modules/@eliware/test/package.json"
        ? { name: "@eliware/test", version: "3.5.0" }
        : {
            name: "demo",
            devDependencies: { "@eliware/test": "^3.0.0" },
            scripts: { test: "eliware-test" },
          },
    ),
  ),
};

beforeEach(() => validateTestCommand.mockReturnValue("valid"));

test("runs the shared npm test command without wrapper arguments", () => {
  expect(buildTestCheck(fs).check).toEqual(["test", ["npm", ["test"]]]);
});

test("requires a package file and test script", () => {
  expect(buildTestCheck({ existsSync: () => false })).toEqual({ missing: true, check: null });
  validateTestCommand.mockReturnValueOnce("missing");
  expect(
    buildTestCheck({ existsSync: () => true, readFileSync: () => JSON.stringify({ scripts: {} }) }),
  ).toEqual({ missing: true, check: null });
});

test("maps an invalid test policy to a blocked check", () => {
  validateTestCommand.mockReturnValue("invalid");
  expect(buildTestCheck(fs)).toEqual({ missing: false, invalid: true, check: null });
});
