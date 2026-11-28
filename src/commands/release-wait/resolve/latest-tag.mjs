import isReleaseVersion from "../../../versioning/is-release-version.mjs";
import parseSemver from "../../../versioning/parse-semver.mjs";
import verifyReleaseTagStability from "./tag-stability.mjs";

function compareVersions(left, right) {
  for (let index = 0; index < left.length; index += 1) {
    if (left[index] > right[index]) return 1;
    if (left[index] < right[index]) return -1;
  }
  return 0;
}

export default function resolveLatestReleaseTag(execFileSync) {
  const tags = execFileSync("git", ["tag", "--merged", "HEAD", "--sort=-version:refname"])
    .toString()
    .split(/\r?\n/)
    .map((tag) => tag.trim())
    .filter(Boolean);
  const releaseTags = tags.filter((candidate) => isReleaseVersion(candidate.replace(/^v/, "")));
  const tag = releaseTags.reduce((latest, candidate) => {
    if (!latest) return candidate;
    return compareVersions(
      parseSemver(candidate.replace(/^v/, "")),
      parseSemver(latest.replace(/^v/, "")),
    ) > 0
      ? candidate
      : latest;
  }, null);
  if (!tag) throw new Error(`Latest tag is not a semantic release tag: ${tags[0] ?? "none"}`);
  const version = tag.replace(/^v/, "");
  const tagRef = `refs/tags/${tag}`;
  const tagObject = execFileSync("git", ["rev-parse", tagRef]).toString().trim();
  const commitSha = execFileSync("git", ["rev-list", "-n", "1", tagObject]).toString().trim();
  verifyReleaseTagStability(execFileSync, tag, tagObject);
  return { version, commitSha };
}
