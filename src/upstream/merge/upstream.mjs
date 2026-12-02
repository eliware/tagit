import handleUpstreamMergeConflict from "./conflict/handler.mjs";

function hasMergeHead(execFileSync) {
  try {
    execFileSync("git", ["rev-parse", "--verify", "-q", "MERGE_HEAD"], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

export default function mergeUpstream(execFileSync, upstreamBranch, message, log) {
  const mergeWasInProgress = hasMergeHead(execFileSync);
  try {
    execFileSync("git", ["merge", upstreamBranch, "-m", message], { stdio: "inherit" });
  } catch (error) {
    if (handleUpstreamMergeConflict(execFileSync, log)) return false;
    if (!mergeWasInProgress && hasMergeHead(execFileSync))
      execFileSync("git", ["merge", "--abort"], { stdio: "inherit" });
    throw error;
  }
  return true;
}
