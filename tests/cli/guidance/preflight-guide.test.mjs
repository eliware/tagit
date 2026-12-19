import preflightGuide from "../../../src/cli/guidance/preflight-guide.mjs";
test("documents shared validation and CI verification", () => {
  expect(preflightGuide()).toContain(
    "shared harness checks tests, lint, type checks, audit, packaging",
  );
  expect(preflightGuide()).toContain(
    "Confirm gh reports a passing CI test job for the exact commit.",
  );
  expect(preflightGuide()).toContain("blocks preflight.");
  expect(preflightGuide()).not.toContain("handoff");
});
