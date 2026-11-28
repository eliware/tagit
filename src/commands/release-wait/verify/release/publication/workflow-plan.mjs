import selectReleasePublicationTargets from "../../../release/publication/targets.mjs";
import verifyReleasePublicationWorkflow from "./workflow.mjs";

export default function verifyReleasePublicationWorkflowPlan(options) {
  const selection = selectReleasePublicationTargets(options.publication);
  const plan = {
    ...selection,
    applicable: options.publication.applicable || selection.ghcrApplicable,
  };
  verifyReleasePublicationWorkflow({
    targets: plan.targets,
    publicationRuns: options.publicationRuns,
    repo: options.repo,
    tag: options.tag,
    log: options.log,
  });
  return plan;
}
