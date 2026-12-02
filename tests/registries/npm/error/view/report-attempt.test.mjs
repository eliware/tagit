import { jest } from "@jest/globals";
import reportNpmViewAttempt from "../../../../../src/registries/npm/error/view/report-attempt.mjs";

test("reports available and missing npm results", () => {
  const log = { info: jest.fn() };
  reportNpmViewAttempt(log, "npm view demo@1.0.0 (1/2)", { type: "result", exists: true });
  reportNpmViewAttempt(log, "npm view demo@1.0.0 (2/2)", { type: "result", exists: false });
  expect(log.info.mock.calls.map(([message]) => message)).toEqual([
    "npm view demo@1.0.0 (1/2): available.",
    "npm view demo@1.0.0 (2/2): not found.",
  ]);
});

test("reports command failures through the failure reporter", () => {
  const log = { info: jest.fn() };
  reportNpmViewAttempt(log, "npm view demo@1.0.0 (1/1)", {
    type: "failure",
    error: { code: "EAI_AGAIN" },
  });
  expect(log.info).toHaveBeenCalledWith("npm view demo@1.0.0 (1/1): failed (EAI_AGAIN).");
});
