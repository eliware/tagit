import readNpmPublicationName from "./npm/publication-name.mjs";

export default function readNpmPublicationTarget(fs, packageData) {
  const npmWorkflow = fs.existsSync(".github/workflows/npm.yaml");
  const profiles = packageData?.eliware?.apply;
  const applicable = npmWorkflow && Array.isArray(profiles) && profiles.includes("npm-published");
  const workflow = applicable
    ? { workflowPath: ".github/workflows/npm.yaml", profile: "npm" }
    : null;
  const packageName = applicable ? readNpmPublicationName(packageData) : null;
  return { applicable, packageName, workflow };
}
