import isReleaseVersion from "../../../versioning/is-release-version.mjs";
import compareVersions from "./version-order.mjs";

export default function selectLatestReleaseTag(tags) {
  const releaseTags = tags.filter((candidate) => isReleaseVersion(candidate.replace(/^v/, "")));
  const tag = releaseTags.reduce((latest, candidate) => {
    if (!latest) return candidate;
    return compareVersions(candidate, latest) > 0 ? candidate : latest;
  }, null);
  if (!tag) throw new Error(`Latest tag is not a semantic release tag: ${tags[0] ?? "none"}`);
  return tag;
}
