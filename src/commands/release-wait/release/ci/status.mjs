import runReleaseCiPollLoop from "./poll/loop.mjs";

export default async function pollReleaseCi({
  execFile,
  repo,
  headSha,
  tag,
  pollMs,
  maxPolls,
  sleep,
  log,
  workflowPath = ".github/workflows/ci.yaml",
  workflowLabel = "CI",
  runnerLabelsByJobName = {},
}) {
  return runReleaseCiPollLoop({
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
  });
}
