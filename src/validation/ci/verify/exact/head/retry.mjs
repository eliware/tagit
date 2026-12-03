import pollExactHeadCi from "../../poll-exact-head.mjs";

export default function retryExactHeadCi(options, verifyLatestCi) {
  const {
    execFileSync,
    log,
    pending,
    runMissing,
    repoArg,
    attempt,
    waitForCompletion,
    headSha,
    repository,
    runnerLabelsByJobName,
    waitSync,
  } = options;
  return pollExactHeadCi({
    execFileSync,
    log,
    pending,
    runMissing,
    headSha,
    repoArg,
    attempt,
    waitForCompletion,
    waitSync,
    retry: (nextAttempt) =>
      verifyLatestCi(
        execFileSync,
        log,
        { headSha, repository, waitForCompletion: true, runnerLabelsByJobName, waitSync },
        nextAttempt,
        null,
      ),
  });
}
