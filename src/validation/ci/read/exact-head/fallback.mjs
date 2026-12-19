export default function resolveExactHeadFallback(runs, headSha, repository) {
  const exactRuns = runs.filter((run) => run.headSha === headSha);
  if (exactRuns.length > 0) return { runs: exactRuns, fallbackArgs: null };
  const repoArg = repository ? ["--repo", repository] : [];
  return {
    runs: null,
    fallbackArgs: [
      "run",
      "list",
      "--workflow",
      "ci.yaml",
      ...repoArg,
      "--limit",
      "1000",
      "--json",
      "databaseId,status,conclusion,headSha,url",
    ],
  };
}
