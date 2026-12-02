import validateRunRecords from "../../validate/run-records.mjs";
import buildExactHeadRunCommand from "./command.mjs";
import resolveExactHeadFallback from "./fallback.mjs";

export default function readExactHeadRuns(execFileSync, headSha, repository, selectedRun) {
  const { repoArg, args } = buildExactHeadRunCommand(headSha, repository, selectedRun);
  try {
    const parsed = JSON.parse(execFileSync("gh", args, { encoding: "utf8" }));
    const listedRuns = validateRunRecords(
      selectedRun && !Array.isArray(parsed) ? [{ ...selectedRun, ...parsed }] : parsed,
      headSha,
    );
    const decision = selectedRun
      ? { runs: listedRuns.filter((run) => run.headSha === headSha), fallbackArgs: null }
      : resolveExactHeadFallback(listedRuns, headSha, repository);
    const runs = decision.fallbackArgs
      ? validateRunRecords(
          JSON.parse(execFileSync("gh", decision.fallbackArgs, { encoding: "utf8" })),
          headSha,
        ).filter((run) => run.headSha === headSha)
      : decision.runs;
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
