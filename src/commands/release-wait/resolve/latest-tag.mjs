import isReleaseVersion from "../../../versioning/is-release-version.mjs";
import compareVersions from "./version-order.mjs";
import verifyReleaseTagStability from "./tag-stability.mjs";

export default function resolveLatestReleaseTag(execFileSync) {
  const tags = execFileSync("git", ["tag", "--merged", "HEAD", "--sort=-version:refname"])
    .toString()
    .split(/\r?\n/)
    .map((tag) => tag.trim())
    .filter(Boolean);
  const releaseTags = tags.filter((candidate) => isReleaseVersion(candidate.replace(/^v/, "")));
  const tag = releaseTags.reduce((latest, candidate) => {
    if (!latest) return candidate;
    return compareVersions(candidate, latest) > 0 ? candidate : latest;
  }, null);
  if (!tag) throw new Error(`Latest tag is not a semantic release tag: ${tags[0] ?? "none"}`);
  const version = tag.replace(/^v/, "");
  const tagRef = `refs/tags/${tag}`;
  const tagObject = execFileSync("git", ["rev-parse", tagRef]).toString().trim();
  const commitSha = execFileSync("git", ["rev-list", "-n", "1", tagObject]).toString().trim();
  execFileSync("git", ["merge-base", "--is-ancestor", commitSha, "HEAD"]);
  verifyReleaseTagStability(execFileSync, tag, tagObject);
  return { version, commitSha };
}
