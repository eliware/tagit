import check from "../../../../../../src/commands/release-wait/verify/release/ci/check.mjs";
import { jest } from "@jest/globals";
test("checks CI and reports the workflow", async () => {
  const poll = jest.fn(async () => ({
    jobs: [{ name: "test", status: "completed", conclusion: "success", url: "job" }],
  }));
  const options = { poll, common: {}, log: { info: jest.fn() }, repo: "demo", tag: "v1" };
  await check(options);
  expect(poll).toHaveBeenCalledWith({
    workflowPath: ".github/workflows/ci.yaml",
    workflowLabel: "CI",
  });
});
