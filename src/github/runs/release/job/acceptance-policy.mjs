import enforceRequiredPlatformPolicy from "./required-platform-policy.mjs";

export default function enforceReleaseJobPolicy(jobs, ubuntuJobs, successful) {
  enforceRequiredPlatformPolicy(jobs, ubuntuJobs, successful);
}
