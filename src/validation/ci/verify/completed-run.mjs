import readCompletedRun from "../read/completed/run.mjs";

export default function verifyCompletedRun(execFileSync, log, run, headSha) {
  const result = readCompletedRun(execFileSync, run.databaseId, headSha);
  if (!result.passed) return null;
  log.info(`GitHub Actions CI verified for ${headSha}. The test job passed.`);
  return { runId: run.databaseId, headSha, test: true };
}
