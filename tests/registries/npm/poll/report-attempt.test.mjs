import { jest } from "@jest/globals";
import reportNpmPublicationAttempt from "../../../../src/registries/npm/poll/report-attempt.mjs";

test("reports an available npm publication attempt", () => {
  const log = { info: jest.fn() };
  expect(
    reportNpmPublicationAttempt(log, "npm view demo@1.2.0 (1/1)", {
      output: '"1.2.0"',
      version: "1.2.0",
    }),
  ).toBe(true);
  expect(log.info).toHaveBeenCalledWith("npm view demo@1.2.0 (1/1): available.");
});

test("reports a failed npm publication attempt", () => {
  const log = { info: jest.fn() };
  expect(
    reportNpmPublicationAttempt(log, "npm view demo@1.2.0 (1/1)", {
      error: { code: "EAI_AGAIN" },
    }),
  ).toBe(false);
  expect(log.info).toHaveBeenCalledWith("npm view demo@1.2.0 (1/1): failed (EAI_AGAIN).");
});
