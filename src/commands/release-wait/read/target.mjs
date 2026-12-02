import buildPublicationWorkflowTargets from "./workflow-targets.mjs";

export default function assemblePublicationTarget(packageData, npmTarget, ghcrApplicable) {
  return {
    applicable: npmTarget.applicable,
    ghcrApplicable,
    workflows: buildPublicationWorkflowTargets(npmTarget.workflow, ghcrApplicable),
    packageName: npmTarget.packageName,
    isPrivate: Boolean(packageData.private),
  };
}
