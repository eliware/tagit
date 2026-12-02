import resolveWorkflowJobLabelEntries from "./entry.mjs";

export default function readWorkflowJobLabelEntries(jobs) {
  const entries = [];
  for (const [jobId, jobLines] of jobs) {
    entries.push(...resolveWorkflowJobLabelEntries(jobId, jobLines));
  }
  return entries;
}
