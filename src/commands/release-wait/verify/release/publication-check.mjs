import buildReleasePublicationPlan from "./publication/plan.mjs";
import verifyReleasePublicationRegistries from "./publication/registries.mjs";

export default async function checkReleasePublication({
  fs,
  poll,
  common,
  publication,
  execFile,
  log,
  repo,
  tag,
  headSha,
  version,
  release,
  maxPolls,
  npmRetries,
  pollMs,
  npmRetryMs,
  sleep,
}) {
  const publicationRuns = [];
  for (const workflow of publication.workflows) {
    const run = await poll({
      ...common,
      workflowPath: workflow.workflowPath,
      workflowLabel: workflow.profile,
    });
    publicationRuns.push({ ...workflow, run });
  }
  const options = {
    fs,
    execFile,
    log,
    repo,
    tag,
    headSha,
    version,
    release,
    publication,
    publicationRuns,
    maxPolls,
    npmRetries,
    pollMs,
    npmRetryMs,
    sleep,
  };
  const plan = buildReleasePublicationPlan({ publication, publicationRuns, repo, tag, log });
  return verifyReleasePublicationRegistries(options, plan);
}
