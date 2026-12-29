import isReleaseVersion from "../../../versioning/is-release-version.mjs";
import compareVersions from "./version-order.mjs";

export default function selectLatestReleaseTag(tags) {
  const releaseTags = tags.filter((candidate) =>
    isReleaseVersion(candidate.startsWith("v") ? candidate.slice(1) : candidate),
  );
  const tag = releaseTags.reduce((latest, candidate) => {
    if (!latest) return candidate;
    const versionOrder = compareVersions(candidate, latest);
    if (versionOrder > 0) return candidate;
    if (versionOrder === 0 && candidate.startsWith("v") && !latest.startsWith("v"))
      return candidate;
    return latest;
  }, null);
  if (!tag) throw new Error(`Latest tag is not a semantic release tag: ${tags[0] ?? "none"}`);
  return tag;
}
