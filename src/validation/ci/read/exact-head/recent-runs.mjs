import validateRunRecords from "../../validate/run-records.mjs";
import resolveExactHeadFallback from "./fallback.mjs";

export default function readFallbackRuns(execFileSync, headSha, repository, runs) {
  const decision = resolveExactHeadFallback(runs, headSha, repository);
  if (!decision.fallbackArgs) return decision.runs;
  const parsed = JSON.parse(execFileSync("gh", decision.fallbackArgs, { encoding: "utf8" }));
  return validateRunRecords(parsed, headSha).filter((run) => run.headSha === headSha);
}
