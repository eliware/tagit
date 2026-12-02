import runReleaseCiPollAttempt from "./run-attempt.mjs";
import recoverReleaseCiPollError from "./error/recovery.mjs";
import isCompleteReleaseCiPollResult from "./result.mjs";
import waitForRetry from "../../../../../process/timing/retry.mjs";

export default async function runReleaseCiPollLoop({
  execFile,
  repo,
  headSha,
  tag,
  pollMs,
  maxPolls,
  sleep,
  log,
  workflowPath,
  workflowLabel,
  runnerLabelsByJobName,
}) {
  for (let poll = 0; poll < maxPolls; poll += 1) {
    try {
      log.info(`Release ${workflowLabel} check ${poll + 1}/${maxPolls} for ${repo}@${tag}.`);
      const result = await runReleaseCiPollAttempt({
        execFile,
        repo,
        headSha,
        tag,
        log,
        workflowPath,
        workflowLabel,
        runnerLabelsByJobName,
      });
      if (isCompleteReleaseCiPollResult(result)) return result;
    } catch (error) {
      const shouldRetry = await recoverReleaseCiPollError(error, poll, maxPolls, pollMs, sleep);
      if (!shouldRetry) throw error;
      continue;
    }
    await waitForRetry(poll, maxPolls, pollMs, sleep);
  }
  throw new Error(`Release ${workflowLabel} did not complete for ${repo}@${tag} (${headSha})`);
}
