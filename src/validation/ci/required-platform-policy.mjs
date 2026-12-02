import classifyJobsByPlatform from "../../github/runs/runner/job-platforms.mjs";
import hasAcceptedWorkflowJobStatus from "../../github/runs/job-status-policy.mjs";

export default function evaluateRequiredPlatformPolicy(jobs, successful) {
  const { ubuntuJobs } = classifyJobsByPlatform(jobs);
  return {
    failed: jobs.some((job) => !hasAcceptedWorkflowJobStatus(job)),
    ubuntu: ubuntuJobs.some(successful),
  };
}
