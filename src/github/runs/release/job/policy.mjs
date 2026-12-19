import normalizeCompletedWorkflowJob from "./status.mjs";
import validateJobRecords from "../../../../validation/ci/validate/job-records.mjs";

export default function verifyReleaseJobs(jobs, required = ["test"], workflowRun = {}) {
  validateJobRecords(jobs, workflowRun.databaseId);
  const normalized = jobs.map((job) => normalizeCompletedWorkflowJob(job, workflowRun));
  return required.map((name) => {
    const matches = normalized.filter((job) => job.name === name);
    if (
      matches.length !== 1 ||
      matches[0].status !== "completed" ||
      matches[0].conclusion !== "success"
    )
      throw new Error(`Release workflow lacks a successful ${name} job.`);
    return matches[0];
  });
}
