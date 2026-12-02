import waitForRetry from "../../../../../../process/timing/retry.mjs";

export default async function handleReleaseCiPollError(error, poll, maxPolls, pollMs, sleep) {
  if (error.code === "ERR_RELEASE_CI_LIST_JSON")
    throw new Error(`Release CI returned malformed list JSON: ${error.message}`);
  const canRetry = await waitForRetry(poll, maxPolls, pollMs, sleep);
  if (!canRetry)
    throw new Error(`Release CI inspection failed after ${maxPolls} attempts: ${error.message}`);
}
