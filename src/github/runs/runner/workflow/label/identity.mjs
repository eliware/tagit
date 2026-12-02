import jobValue from "../../../../../repository/metadata/workflow/job/value.mjs";

export default function resolveWorkflowJobName(jobId, jobLines) {
  const value = jobValue(jobLines, "name");
  if (value === null) return jobId;
  if (value.startsWith("'") && value.endsWith("'")) return value.slice(1, -1).replaceAll("''", "'");
  if (value.startsWith('"') && value.endsWith('"'))
    return value.slice(1, -1).replaceAll(/\\(["\\])/g, "$1");
  return value;
}
