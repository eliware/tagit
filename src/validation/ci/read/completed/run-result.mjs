export default function buildCompletedRunResult(data, headSha, policy) {
  return {
    passed:
      !policy.failed &&
      data.status === "completed" &&
      data.conclusion === "success" &&
      data.headSha === headSha &&
      policy.test,
    policy,
  };
}
