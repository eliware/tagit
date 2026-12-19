import verifyReleaseJobs from "../../../../github/runs/release/job/policy.mjs";

export default function verifyPublicationJobs({ targets, publicationRuns, repo, tag, log }) {
  return targets.map((target) => {
    const publication = publicationRuns.find((item) => item.profile === target.profile);
    if (!publication) throw new Error(`Release ${target.profile} workflow did not complete.`);
    const [, publish] = verifyReleaseJobs(
      publication.run.jobs,
      ["validate", "publish"],
      publication.run,
    );
    log.info(`Release ${target.profile} workflow verified for ${repo}@${tag}.`);
    return { profile: target.profile, publishJobs: [publish] };
  });
}
