import { jest } from "@jest/globals";

const classifyNpmViewResult = jest.fn();
const classifyNpmViewFailure = jest.fn();
jest.unstable_mockModule(
  "../../../../../src/registries/npm/error/view/result/classifier.mjs",
  () => ({
    default: classifyNpmViewResult,
  }),
);
jest.unstable_mockModule(
  "../../../../../src/registries/npm/error/view/result/failure-policy.mjs",
  () => ({
    default: classifyNpmViewFailure,
  }),
);
const { default: classifyNpmViewAttempt } =
  await import("../../../../../src/registries/npm/error/view/attempt.mjs");

beforeEach(() => {
  jest.clearAllMocks();
  classifyNpmViewFailure.mockReturnValue(null);
});

test("selects the successful response classification", () => {
  classifyNpmViewResult.mockReturnValue({ type: "result", exists: true });
  expect(classifyNpmViewAttempt({ output: '"1.0.0"', version: "1.0.0" })).toEqual({
    type: "result",
    exists: true,
  });
  expect(classifyNpmViewResult).toHaveBeenCalledWith({ output: '"1.0.0"', version: "1.0.0" });
});

test("returns command failures without parsing a response", () => {
  const error = { code: "EAI_AGAIN" };
  classifyNpmViewFailure.mockReturnValue({ type: "failure", error });
  expect(classifyNpmViewAttempt({ error })).toEqual({ type: "failure", error });
  expect(classifyNpmViewResult).not.toHaveBeenCalled();
});
