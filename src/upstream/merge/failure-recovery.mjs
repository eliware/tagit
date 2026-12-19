import handleUpstreamMergeConflict from "./conflict/handler.mjs";
import hasMergeHead from "./head.mjs";

export default function recoverMergeFailure(execFileSync, log, mergeWasInProgress, error) {
  if (handleUpstreamMergeConflict(execFileSync, log)) return false;
  if (!mergeWasInProgress && hasMergeHead(execFileSync))
    execFileSync("git", ["merge", "--abort"], { stdio: "inherit" });
  throw error;
}
