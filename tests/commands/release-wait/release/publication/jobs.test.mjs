import verify from "../../../../../src/commands/release-wait/release/publication/jobs.mjs";
import { jest } from "@jest/globals";
const jobs = ["validate", "publish"].map((name) => ({
  name,
  status: "completed",
  conclusion: "success",
}));
const base = {
  targets: [{ profile: "npm" }],
  publicationRuns: [{ profile: "npm", run: { jobs } }],
  log: { info: jest.fn() },
};
test("requires validation and publication", () => {
  expect(verify(base)[0].publishJobs).toEqual([jobs[1]]);
  expect(() => verify({ ...base, publicationRuns: [] })).toThrow();
  expect(() =>
    verify({ ...base, publicationRuns: [{ profile: "npm", run: { jobs: [jobs[1]] } }] }),
  ).toThrow();
});
