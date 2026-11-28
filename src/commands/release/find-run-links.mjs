import readReleaseCiCandidate from "../release-wait/read/release-ci/candidate.mjs";
import sleepDefault from "../../process/timing/sleep.mjs";

export default async function findReleaseRunLinks({
  execFile,
  repo,
  headSha,
  tag,
  workflows,
  sleep = sleepDefault,
  pollMs = 1000,
  maxPolls = 30,
}) {
  const pending = new Map(
    workflows.map((workflow) => [`${workflow.workflowPath}:${workflow.branch}`, workflow]),
  );
  const found = [];

  for (let attempt = 0; attempt < maxPolls && pending.size; attempt += 1) {
    const results = await Promise.all(
      [...pending.entries()].map(async ([key, workflow]) => {
        try {
          const candidate = await readReleaseCiCandidate(
            execFile,
            repo,
            headSha,
            tag,
            workflow.workflowPath,
            workflow.branch,
          );
          return { key, workflow, candidate };
        } catch (error) {
          return { key, workflow, error };
        }
      }),
    );

    for (const result of results) {
      if (result.candidate?.url) {
        found.push({ workflow: result.workflow, run: result.candidate });
        pending.delete(result.key);
      }
    }

    if (pending.size && attempt + 1 < maxPolls) await sleep(pollMs);
  }

  return { found, missing: [...pending.values()] };
}
