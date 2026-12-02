import resolveUpstreamBranch from "../resolve-branch.mjs";
import reportUpstreamDryRun from "./run.mjs";

export default function reportUpstreamDryRunPlan(execFileSync, log, message) {
  const upstreamBranch = resolveUpstreamBranch(execFileSync);
  reportUpstreamDryRun(log, upstreamBranch, message);
}
