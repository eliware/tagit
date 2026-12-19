import buildCiVerificationFailure from "../build-ci-verification-failure.mjs";
import summarizeCiJobs from "../summarize-ci-jobs.mjs";

export default function createCiVerificationFailure(execFileSync, candidates, runs, headSha) {
  if (!candidates.length) return new Error(buildCiVerificationFailure(runs, headSha));
  return new Error(
    `GitHub Actions CI lacks a successful test job for ${headSha}. Jobs: ${summarizeCiJobs(execFileSync, candidates)}`,
  );
}
