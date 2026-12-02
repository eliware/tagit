import normalizeCompletedWorkflowJob from "./status.mjs";
import classifyJobsByPlatform from "../../runner/job-platforms.mjs";
import addWorkflowRunnerLabels from "./workflow-labels.mjs";
import enforceReleaseJobPolicy from "./acceptance-policy.mjs";
import enforceReleaseWindowsPolicy from "./windows-policy.mjs";

export default function verifyReleaseJobs(jobs, runnerLabelsByJobName = {}, workflowRun = {}) {
  const verifiedJobs = jobs.map((job) => normalizeCompletedWorkflowJob(job, workflowRun));
  const jobsWithLabels = addWorkflowRunnerLabels(verifiedJobs, runnerLabelsByJobName);
  const platforms = classifyJobsByPlatform(jobsWithLabels);
  const successful = (job) => job.status === "completed" && job.conclusion === "success";
  const windowsJobs = enforceReleaseWindowsPolicy(
    jobsWithLabels,
    platforms.windowsJobs,
    successful,
  );
  enforceReleaseJobPolicy(jobsWithLabels, platforms.ubuntuJobs, successful);
  return { successful, windowsJobs };
}
