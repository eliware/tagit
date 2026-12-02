import validateRunRecords from "../../validate/run-records.mjs";
import buildExactHeadRunCommand from "./command.mjs";

function buildRecentRunCommand(repository) {
  const repoArg = repository ? ["--repo", repository] : [];
  return [
    "run",
    "list",
    ...repoArg,
    "--limit",
    "1000",
    "--json",
    "databaseId,status,conclusion,headSha,url",
  ];
}

export default function readExactHeadRuns(execFileSync, headSha, repository, selectedRun) {
  const { repoArg, args } = buildExactHeadRunCommand(headSha, repository, selectedRun);
  try {
    const parsed = JSON.parse(execFileSync("gh", args, { encoding: "utf8" }));
    const listedRuns = validateRunRecords(
      selectedRun && !Array.isArray(parsed) ? [{ ...selectedRun, ...parsed }] : parsed,
      headSha,
    );
    const exactRuns = listedRuns.filter((run) => run.headSha === headSha);
    const runs =
      !selectedRun && exactRuns.length === 0
        ? validateRunRecords(
            JSON.parse(execFileSync("gh", buildRecentRunCommand(repository), { encoding: "utf8" })),
            headSha,
          ).filter((run) => run.headSha === headSha)
        : exactRuns;
    return {
      repoArg,
      runs,
    };
  } catch (error) {
    throw new Error(`Cannot inspect GitHub Actions runs for ${headSha}: ${error.message}`, {
      cause: error,
    });
  }
}
