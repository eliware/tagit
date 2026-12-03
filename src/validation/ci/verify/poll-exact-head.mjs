import pollPendingRun from "../poll-pending-run.mjs";
import waitSyncDefault from "../../../process/timing/wait-sync.mjs";

const RUN_DISCOVERY_INTERVAL_MS = 10000;
const RUN_DISCOVERY_MAX_ATTEMPTS = 6;

export default function pollExactHeadCi({
  execFileSync,
  log,
  pending,
  runMissing = false,
  headSha,
  repoArg,
  attempt,
  waitForCompletion,
  retry,
  waitSync = waitSyncDefault,
}) {
  if (!waitForCompletion) return false;
  if (pending) {
    if (!pollPendingRun(execFileSync, log, pending, repoArg, attempt)) return false;
  } else {
    if (!runMissing || attempt >= RUN_DISCOVERY_MAX_ATTEMPTS) return false;
    log.info(
      `No CI run is visible for ${headSha}. Checking again in 10 seconds (${attempt + 1}/${RUN_DISCOVERY_MAX_ATTEMPTS}).`,
    );
    waitSync(RUN_DISCOVERY_INTERVAL_MS);
  }
  return retry(attempt + 1);
}
