import windowsCiPolicy from "../../policy/windows-ci-policy.mjs";
import evaluateRequiredPlatformPolicy from "./required-platform-policy.mjs";

export default function evaluateJobPolicy(jobs, successful) {
  const windows = windowsCiPolicy(jobs, successful);
  return { ...evaluateRequiredPlatformPolicy(jobs, successful), windows };
}
