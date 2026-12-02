import readReleaseCiCandidate from "../release-wait/read/release-ci/candidate.mjs";
import sleepDefault from "../../process/timing/sleep.mjs";
import retryReleaseLinks from "./run/link/retry.mjs";

export default async function findReleaseRunLinks({
  execFile,
  repo,
  headSha,
  tag,
  workflows,
  sleep = sleepDefault,
  pollMs = 1000,
  maxPolls = 30,
}) {
  const result = await retryReleaseLinks({
    items: workflows,
    keyForItem: (workflow) => `${workflow.workflowPath}:${workflow.branch}`,
    read: (workflow) =>
      readReleaseCiCandidate(execFile, repo, headSha, tag, workflow.workflowPath, workflow.branch),
    isFound: (candidate) => Boolean(candidate?.url),
    sleep,
    pollMs,
    maxPolls,
  });
  return {
    found: result.found.map(({ item, value }) => ({ workflow: item, run: value })),
    missing: result.missing,
  };
}
