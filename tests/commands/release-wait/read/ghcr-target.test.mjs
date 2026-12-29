import readGhcrPublicationTarget from "../../../../src/commands/release-wait/read/ghcr-target.mjs";

test("checks the GHCR profile with the supplied package data", () => {
  const fs = { existsSync: (file) => file === ".github/workflows/ghcr.yaml" };
  expect(readGhcrPublicationTarget(fs, { eliware: { apply: ["ghcr-published"] } })).toBe(true);
});
