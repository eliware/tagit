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
  const args = [
    "run",
    "list",
    "--repo",
    repo,
    "--commit",
    headSha,
    "--workflow",
    workflowPath,
    "--limit",
    "100",
    "--json",
    "databaseId,createdAt,headSha,headBranch,url",
  ];
  if (!branch) return args;
  args.splice(8, 0, "--branch", branch);
  return args;
}
