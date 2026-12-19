import execFileCommand from "../../../../process/async/exec-file-command.mjs";
import readPersonalGhcrVersions from "./fallback-reader.mjs";

export default async function readGhcrVersionsOutput(execFile, owner, imageName) {
  const organizationPath = `/orgs/${encodeURIComponent(owner)}/packages/container/${encodeURIComponent(imageName)}/versions`;
  try {
    return await execFileCommand(execFile, "gh", [
      "api",
      "--paginate",
      "--slurp",
      organizationPath,
    ]);
  } catch (error) {
    return readPersonalGhcrVersions(execFile, owner, imageName, error);
  }
}
