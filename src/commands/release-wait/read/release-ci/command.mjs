export default function buildReleaseCiArgs(
  repo,
  { action, branch, headSha, workflowPath, databaseId },
) {
  if (action === "view")
    return [
      "run",
      "view",
      String(databaseId),
      "--repo",
      repo,
      "--json",
      "databaseId,status,conclusion,headSha,jobs,url",
    ];
  const fallback = action === "fallback";
  const args = ["run", "list", "--repo", repo];
  if (!fallback) args.push("--commit", headSha);
  args.push("--workflow", workflowPath);
  if (branch) args.push("--branch", branch);
  args.push(
    "--limit",
    fallback ? "1000" : "100",
    "--json",
    "databaseId,createdAt,headSha,headBranch,url",
  );
  return args;
}
