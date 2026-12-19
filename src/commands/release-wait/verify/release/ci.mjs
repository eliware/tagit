import verifyReleaseJobs from "../../../../github/runs/release/job/policy.mjs";

export default function verifyReleaseCi(run) {
  return verifyReleaseJobs(run.jobs, ["test"], run);
}
