import validateJobRecords from "../../validate/job-records.mjs";

export default function evaluateCompletedRunJobs(data, runId) {
  const jobs = validateJobRecords(data.jobs, runId);
  const matching = jobs.filter((job) => job.name === "test");
  const test =
    matching.length === 1 &&
    matching[0].status === "completed" &&
    matching[0].conclusion === "success";
  return { test, failed: !test };
}
