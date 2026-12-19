import check from "../../../../../../src/commands/release-wait/verify/release/ci/check.mjs";
import { jest } from "@jest/globals";
test("checks CI and rejects missing test jobs", async () => {
  const poll = jest.fn(async () => ({
    jobs: [{ name: "test", status: "completed", conclusion: "success", url: "job" }],
  }));
  const options = { poll, common: {}, log: { info: jest.fn() }, repo: "demo", tag: "v1" };
  await check(options);
  expect(poll).toHaveBeenCalledWith({
    workflowPath: ".github/workflows/ci.yaml",
    workflowLabel: "CI",
  });
  await expect(check({ ...options, poll: async () => ({ jobs: [] }) })).rejects.toThrow();
});
