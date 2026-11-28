import readPublicationTarget from "../release-wait/read/publication-target.mjs";
import findReleaseRunLinks from "./find-run-links.mjs";
import buildReleaseRunLinkWorkflows from "./run/link-workflows.mjs";
import resolveReleaseContext from "../release-wait/resolve/release-context.mjs";

export default async function reportReleaseRunLinks({
  execFileSync,
  execFile,
  fs,
  log,
  version,
  release,
  sleep,
  pollMs,
  maxPolls,
}) {
  const { repo, tag, headSha } = resolveReleaseContext(execFileSync, version, release);
  const workflows = buildReleaseRunLinkWorkflows(tag, readPublicationTarget(fs));
  const result = await findReleaseRunLinks({
    execFile,
    repo,
    headSha,
    tag,
    workflows,
    sleep,
    pollMs,
    maxPolls,
  });

  for (const { workflow, run } of result.found) {
    log.info(`${workflow.profile}: [run ${run.databaseId}](${run.url})`);
  }

  if (result.missing.length) {
    const names = result.missing.map(({ profile }) => profile).join(", ");
    log.info(`GitHub has not listed these release run links yet: ${names}.`);
  }

  return result;
}
