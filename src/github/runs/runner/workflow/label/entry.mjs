import readWorkflowRunnerLabels from "../labels.mjs";
import resolveWorkflowJobName from "./identity.mjs";

export default function resolveWorkflowJobLabelEntries(jobId, jobLines) {
  const labels = readWorkflowRunnerLabels(jobLines);
  if (labels === null) return [];
  const displayName = resolveWorkflowJobName(jobId, jobLines);
  return [
    { name: displayName, labels },
    { name: jobId, labels },
  ];
}
