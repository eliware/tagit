import readRepositoryName from "../../../repository/repository-name/read-repository-name.mjs";
import releaseTag from "../../../policy/tag-policy.mjs";

export default function resolveReleaseContext(execFileSync, version, release) {
  const tag = release.tag ?? releaseTag(version);
  const resolvedSha = execFileSync("git", ["rev-parse", `refs/tags/${tag}^{commit}`])
    .toString()
    .trim();
  if (resolvedSha !== release.commitSha)
    throw new Error(
      `Release tag ${tag} resolves to ${resolvedSha}, not the supplied commit ${release.commitSha}.`,
    );
  return {
    repo: readRepositoryName(execFileSync),
    tag,
    headSha: resolvedSha,
  };
}
