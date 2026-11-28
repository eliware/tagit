import readPublicationTarget from "./read/publication-target.mjs";
import readReleaseRunnerLabels from "./read/runner/labels.mjs";
import selectReleaseRunnerWorkflowPaths from "./read/runner/workflow-paths.mjs";
import resolveReleaseContext from "./resolve/release-context.mjs";
import validateReleaseInput from "./validate/input.mjs";

export default function prepareReleaseContext(execFileSync, fs, options) {
  const { version, release, maxPolls, npmRetries, pollMs, npmRetryMs } = options;
  validateReleaseInput(version, release, maxPolls, npmRetries, pollMs, npmRetryMs);
  const context = resolveReleaseContext(execFileSync, version, release);
  const publication = readPublicationTarget(fs);
  const workflowPaths = selectReleaseRunnerWorkflowPaths();
  const runnerLabelsByJobName = readReleaseRunnerLabels(
    execFileSync,
    context.headSha,
    workflowPaths,
  );
  return { ...context, publication, runnerLabelsByJobName };
}
