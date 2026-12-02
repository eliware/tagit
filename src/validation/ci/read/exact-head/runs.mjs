import validateRunRecords from "../../validate/run-records.mjs";
import buildExactHeadRunCommand from "./command.mjs";
import readFallbackRuns from "./recent-runs.mjs";

export default function readExactHeadRuns(execFileSync, headSha, repository, selectedRun) {
  const { repoArg, args } = buildExactHeadRunCommand(headSha, repository, selectedRun);
  try {
    const parsed = JSON.parse(execFileSync("gh", args, { encoding: "utf8" }));
    const listedRuns = validateRunRecords(
      selectedRun && !Array.isArray(parsed) ? [{ ...selectedRun, ...parsed }] : parsed,
      headSha,
    );
    const runs = selectedRun
      ? listedRuns.filter((run) => run.headSha === headSha)
      : readFallbackRuns(execFileSync, headSha, repository, listedRuns);
    return {
      repoArg,
      runs,
    };
  } catch (error) {
    throw new Error(`Cannot inspect GitHub Actions runs for ${headSha}: ${error.message}`, {
      cause: error,
    });
  }
}
