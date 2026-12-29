import readPackageData from "./package-data.mjs";
import noPublicationTarget from "./no-publication-target.mjs";
import readNpmPublicationTarget from "./npm-target.mjs";
import assemblePublicationTarget from "./target.mjs";
import readGhcrPublicationTarget from "./ghcr-target.mjs";

export default function readPublicationTarget(fs) {
  const packageData = readPackageData(fs);
  if (packageData === null) return noPublicationTarget();
  const npmTarget = readNpmPublicationTarget(fs, packageData);
  const ghcrApplicable = readGhcrPublicationTarget(fs, packageData);
  return assemblePublicationTarget(packageData, npmTarget, ghcrApplicable);
}
