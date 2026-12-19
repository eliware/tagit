import execFileCommand from "../../../../process/async/exec-file-command.mjs";
import resolvePersonalGhcrVersionsPath from "./fallback.mjs";

export default function readPersonalGhcrVersions(execFile, owner, imageName, error) {
  const path = resolvePersonalGhcrVersionsPath(owner, imageName, error);
  return execFileCommand(execFile, "gh", ["api", "--paginate", "--slurp", path]);
}
