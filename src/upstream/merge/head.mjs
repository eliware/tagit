export default function hasMergeHead(execFileSync) {
  try {
    execFileSync("git", ["rev-parse", "--verify", "-q", "MERGE_HEAD"], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}
