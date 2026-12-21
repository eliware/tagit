import verifyCompletedRun from "./completed-run.mjs";

export default function verifyCiCandidates(
  execFileSync,
  log,
  candidates,
  headSha,
  verifyRun = verifyCompletedRun,
) {
  for (const run of candidates) {
    const result = verifyRun(execFileSync, log, run, headSha);
    if (result) return result;
  }
  return null;
}
