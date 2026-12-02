import buildReleasePublicationTargetPlan from "../../../../../../src/commands/release-wait/verify/release/publication/target-plan.mjs";

test("builds an applicable GHCR target plan", () => {
  expect(
    buildReleasePublicationTargetPlan({
      applicable: false,
      ghcrApplicable: true,
      packageName: null,
      isPrivate: false,
    }),
  ).toEqual({
    targets: [{ profile: "ghcr", packageName: "image", isPrivate: false }],
    ghcrApplicable: true,
    applicable: true,
  });
});

test("returns an empty plan when no publication target applies", () => {
  expect(
    buildReleasePublicationTargetPlan({
      applicable: false,
      ghcrApplicable: false,
      packageName: null,
      isPrivate: null,
    }),
  ).toEqual({ targets: [], ghcrApplicable: false, applicable: false });
});

test("builds an applicable npm target plan", () => {
  expect(
    buildReleasePublicationTargetPlan({
      applicable: true,
      ghcrApplicable: false,
      packageName: "demo",
      isPrivate: false,
    }),
  ).toEqual({
    targets: [{ profile: "npm", packageName: "demo", isPrivate: false }],
    ghcrApplicable: false,
    applicable: true,
  });
});
