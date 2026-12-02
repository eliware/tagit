import shouldRunUpstreamDryRun from "./merge/command-policy.mjs";
import reportUpstreamDryRunPlan from "./merge/dry/plan.mjs";
import executeUpstreamMerge from "./merge/execute.mjs";
import prepareUpstreamMerge from "./merge/prepare.mjs";

export default function runUpstream(args, execFileSync, now, log) {
  const { dryRun, message } = prepareUpstreamMerge(args, now);
  if (shouldRunUpstreamDryRun(dryRun)) {
    reportUpstreamDryRunPlan(execFileSync, log, message);
    return true;
  }
  return executeUpstreamMerge(execFileSync, message, log);
}
