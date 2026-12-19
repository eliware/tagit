import readPublicationTarget from "./read/publication-target.mjs";
import resolveReleaseContext from "./resolve/release-context.mjs";
import validateReleaseInput from "./validate/input.mjs";

export default function prepareReleaseContext(execFileSync, fs, options) {
  const { version, release, maxPolls, npmRetries, pollMs, npmRetryMs } = options;
  validateReleaseInput(version, release, maxPolls, npmRetries, pollMs, npmRetryMs);
  return {
    ...resolveReleaseContext(execFileSync, version, release),
    publication: readPublicationTarget(fs),
  };
}
