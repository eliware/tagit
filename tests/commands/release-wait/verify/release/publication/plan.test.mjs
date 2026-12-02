import { jest } from "@jest/globals";
import verifyReleasePublicationWorkflowPlan from "../../../../../../src/commands/release-wait/verify/release/publication/plan.mjs";

const successfulRun = (profile, url = "publish-url") => ({
  profile,
  run: {
    jobs: [{ name: "publish", status: "completed", conclusion: "success", url }],
  },
});

test("builds the publication plan and verifies its workflow targets", () => {
  const log = { info: jest.fn() };
  const options = {
    publication: {
      applicable: false,
      ghcrApplicable: true,
      packageName: null,
      isPrivate: false,
    },
    publicationRuns: [successfulRun("ghcr")],
    repo: "eliware/demo",
    tag: "v1.0.0",
    log,
  };
  expect(verifyReleasePublicationWorkflowPlan(options)).toEqual({
    targets: [{ profile: "ghcr", packageName: "image", isPrivate: false }],
    ghcrApplicable: true,
    applicable: true,
  });
  expect(log.info).toHaveBeenCalledWith("Release ghcr workflow verified for eliware/demo@v1.0.0.");
  expect(log.info).toHaveBeenCalledWith("ghcr: [publish-url](publish-url)");
});

test("returns an empty plan when publication does not apply", () => {
  expect(
    verifyReleasePublicationWorkflowPlan({
      publication: {
        applicable: false,
        ghcrApplicable: false,
        packageName: null,
        isPrivate: null,
      },
      publicationRuns: [],
      repo: "eliware/demo",
      tag: "v1.0.0",
      log: { info: jest.fn() },
    }),
  ).toEqual({ targets: [], ghcrApplicable: false, applicable: false });
});

test("marks an npm target as applicable", () => {
  const log = { info: jest.fn() };
  expect(
    verifyReleasePublicationWorkflowPlan({
      publication: {
        applicable: true,
        ghcrApplicable: false,
        packageName: "demo",
        isPrivate: false,
      },
      publicationRuns: [successfulRun("npm")],
      repo: "eliware/demo",
      tag: "v1.0.0",
      log,
    }),
  ).toEqual({
    targets: [{ profile: "npm", packageName: "demo", isPrivate: false }],
    ghcrApplicable: false,
    applicable: true,
  });
  expect(log.info).toHaveBeenCalledWith("npm: [publish-url](publish-url)");
});

test("rejects publication planning when a publish job does not pass", () => {
  expect(() =>
    verifyReleasePublicationWorkflowPlan({
      publication: {
        applicable: true,
        ghcrApplicable: false,
        packageName: "demo",
        isPrivate: false,
      },
      publicationRuns: [
        { profile: "npm", run: { jobs: [{ name: "validate", conclusion: "success" }] } },
      ],
      repo: "eliware/demo",
      tag: "v1.0.0",
      log: { info: jest.fn() },
    }),
  ).toThrow("lacks a passing publish job");
});

test("rejects publication planning when a workflow does not complete", () => {
  expect(() =>
    verifyReleasePublicationWorkflowPlan({
      publication: {
        applicable: true,
        ghcrApplicable: false,
        packageName: "demo",
        isPrivate: false,
      },
      publicationRuns: [],
      repo: "eliware/demo",
      tag: "v1.0.0",
      log: { info: jest.fn() },
    }),
  ).toThrow("workflow did not complete");
});
