import evaluateNpmViewAttempt from "../../../../../../src/registries/npm/error/view/result/attempt.mjs";

test("returns available for an exact npm version", () => {
  expect(evaluateNpmViewAttempt({ output: '"1.0.0"', version: "1.0.0" })).toEqual({
    result: { type: "result", exists: true },
    available: true,
  });
});

test("returns unavailable for a missing npm version", () => {
  expect(evaluateNpmViewAttempt({ output: '"0.9.0"', version: "1.0.0" })).toEqual({
    result: { type: "result", exists: false },
    available: false,
  });
});

test("returns unavailable for a failed npm query", () => {
  expect(evaluateNpmViewAttempt({ error: { code: "EAI_AGAIN" } })).toEqual({
    result: { type: "failure", error: { code: "EAI_AGAIN" } },
    available: false,
  });
});
