import waitForRetry from "../../../../../../process/timing/retry.mjs";

export default async function handleReleaseCiPollError(error, poll, maxPolls, pollMs, sleep) {
  const malformedJson = {
    ERR_RELEASE_CI_LIST_JSON: "list",
    ERR_RELEASE_CI_DETAILS_JSON: "details",
  }[error.code];
  if (malformedJson)
    throw new Error(`Release CI returned malformed ${malformedJson} JSON: ${error.message}`);
  const canRetry = await waitForRetry(poll, maxPolls, pollMs, sleep);
  if (!canRetry)
    throw new Error(`Release CI inspection failed after ${maxPolls} attempts: ${error.message}`);
}
