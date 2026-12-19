import { execFile as defaultExecFile } from "node:child_process";
import sleepDefault from "../../../process/timing/sleep.mjs";
import prepareReleaseContext from "../prepare-release-context.mjs";
import verifyReleaseCompletion from "./release/completion.mjs";
export default async function verifyRelease(
  execFileSync,
  fs,
  log,
  {
    version,
    release,
    pollMs = 10000,
    maxPolls = 30,
    npmRetries = maxPolls,
    npmRetryMs = pollMs,
    sleep = sleepDefault,
    execFile = defaultExecFile,
  } = {},
) {
  const { repo, tag, headSha, publication } = prepareReleaseContext(execFileSync, fs, {
    version,
    release,
    maxPolls,
    npmRetries,
    pollMs,
    npmRetryMs,
  });
  const checkPublish = publication.workflows.length > 0;
  return verifyReleaseCompletion({
    fs,
    execFile,
    log,
    repo,
    tag,
    headSha,
    version,
    release,
    checkPublish,
    publication,
    pollMs,
    maxPolls,
    npmRetries,
    npmRetryMs,
    sleep,
  });
}
