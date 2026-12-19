import watchPendingRun from "./watch-pending-run.mjs";

export default function pollPendingRun(execFileSync, log, pending, repoArg, attempt) {
  if (!pending || attempt >= 30) return false;
  watchPendingRun(execFileSync, log, pending, repoArg);
  return true;
}
