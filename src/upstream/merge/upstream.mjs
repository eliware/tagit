import hasMergeHead from "./head.mjs";
import recoverMergeFailure from "./failure-recovery.mjs";

export default function mergeUpstream(execFileSync, upstreamBranch, message, log) {
  const mergeWasInProgress = hasMergeHead(execFileSync);
  try {
    execFileSync("git", ["merge", upstreamBranch, "-m", message], { stdio: "inherit" });
  } catch (error) {
    return recoverMergeFailure(execFileSync, log, mergeWasInProgress, error);
  }
  return true;
}
