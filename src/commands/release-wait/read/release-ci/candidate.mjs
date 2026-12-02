import selectReleaseRun from "../../../../github/runs/release/run/selection.mjs";
import readReleaseCiJson from "./json.mjs";
import buildReleaseCiArgs from "./command.mjs";

export default async function readReleaseCiCandidate(
  execFile,
  repo,
  headSha,
  tag,
  workflowPath = ".github/workflows/ci.yaml",
  branch,
) {
  try {
    let runs = await readReleaseCiJson(
      execFile,
      buildReleaseCiArgs(repo, { action: "list", branch, headSha, tag, workflowPath }),
    );
    if (Array.isArray(runs) && runs.length === 0)
      runs = await readReleaseCiJson(
        execFile,
        buildReleaseCiArgs(repo, { action: "fallback", branch, headSha, tag, workflowPath }),
      );
    return selectReleaseRun(runs, headSha, tag);
  } catch (error) {
    if (error instanceof SyntaxError) error.code = "ERR_RELEASE_CI_LIST_JSON";
    throw error;
  }
}
