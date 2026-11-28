import isReleaseVersion from "../../../versioning/is-release-version.mjs";
import verifyReleaseTagStability from "./tag-stability.mjs";

function compareComponents(left, right) {
  const lengthDifference = left.length - right.length;
  if (lengthDifference !== 0) return lengthDifference;
  if (left === right) return 0;
  return left > right ? 1 : -1;
}

function compareVersions(left, right) {
  const leftParts = left.replace(/^v/, "").split(".");
  const rightParts = right.replace(/^v/, "").split(".");
  for (let index = 0; index < leftParts.length; index += 1) {
    const difference = compareComponents(leftParts[index], rightParts[index]);
    if (difference !== 0) return difference;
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
