import { jest } from "@jest/globals";

const verifyReleasePublicationWorkflow = jest.fn();
jest.unstable_mockModule(
  "../../../../../../src/commands/release-wait/verify/release/publication/workflow.mjs",
  () => ({ default: verifyReleasePublicationWorkflow }),
);
const { default: verifyReleasePublicationWorkflowPlan } =
  await import("../../../../../../src/commands/release-wait/verify/release/publication/plan.mjs");

test("builds the publication plan and verifies its workflow targets", () => {
  const options = {
    publication: {
      applicable: false,
      ghcrApplicable: true,
      packageName: null,
      isPrivate: false,
    },
    publicationRuns: [],
    repo: "eliware/demo",
    tag: "v1.0.0",
    log: { info: jest.fn() },
  };
  expect(verifyReleasePublicationWorkflowPlan(options)).toEqual({
    targets: [{ profile: "ghcr", packageName: "image", isPrivate: false }],
    ghcrApplicable: true,
    applicable: true,
  });
  expect(verifyReleasePublicationWorkflow).toHaveBeenCalledWith({
    targets: [{ profile: "ghcr", packageName: "image", isPrivate: false }],
    publicationRuns: options.publicationRuns,
    repo: options.repo,
    tag: options.tag,
    log: options.log,
  });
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
  expect(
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
  ).toEqual({
    targets: [{ profile: "npm", packageName: "demo", isPrivate: false }],
    ghcrApplicable: false,
    applicable: true,
  });
});

test("rejects publication planning when a publish job does not pass", () => {
  verifyReleasePublicationWorkflow.mockImplementationOnce(() => {
    throw new Error("Release npm workflow lacks a passing publish job.");
  });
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
