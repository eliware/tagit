import selectReleasePublicationTargets from "../../../release/publication/targets.mjs";
import verifyPublicationJobs from "../../../release/publication/jobs.mjs";
import reportReleasePublicationLinks from "../../../release/publication/verified-links.mjs";

export default function verifyReleasePublicationWorkflowPlan(options) {
  const selection = selectReleasePublicationTargets(options.publication);
  const plan = {
    ...selection,
    applicable: options.publication.applicable || selection.ghcrApplicable,
  };
  const verifiedPublications = verifyPublicationJobs({
    targets: plan.targets,
    publicationRuns: options.publicationRuns,
    repo: options.repo,
    tag: options.tag,
    log: options.log,
  });
  reportReleasePublicationLinks(options.log, verifiedPublications);
  return plan;
}
