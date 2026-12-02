import windowsCiPolicy from "../../../../policy/windows-ci-policy.mjs";

export default function enforceReleaseWindowsPolicy(jobs, windowsJobs, successful) {
  const policy = windowsCiPolicy(jobs, successful, windowsJobs);
  if (!policy.passed) throw new Error("Release CI has a failing Windows job.");
  return windowsJobs;
}
