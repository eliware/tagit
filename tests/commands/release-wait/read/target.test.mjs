import assemblePublicationTarget from "../../../../src/commands/release-wait/read/target.mjs";

test("assembles npm and GHCR publication data", () => {
  expect(
    assemblePublicationTarget(
      { private: true },
      {
        applicable: true,
        packageName: "@eliware/demo",
        workflow: { workflowPath: ".github/workflows/npm.yaml", profile: "npm" },
      },
      true,
    ),
  ).toEqual({
    applicable: true,
    ghcrApplicable: true,
    workflows: [
      { workflowPath: ".github/workflows/npm.yaml", profile: "npm" },
      { workflowPath: ".github/workflows/ghcr.yaml", profile: "ghcr" },
    ],
    packageName: "@eliware/demo",
    isPrivate: true,
  });
});

test("assembles a public package without publication profiles", () => {
  expect(
    assemblePublicationTarget({}, { applicable: false, packageName: null, workflow: null }, false),
  ).toEqual({
    applicable: false,
    ghcrApplicable: false,
    workflows: [],
    packageName: null,
    isPrivate: false,
  });
});
