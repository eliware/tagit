import parseSemver from "./parse-semver.mjs";

export default function isReleaseVersion(value) {
  try {
    parseSemver(value);
    return true;
  } catch {
    return false;
  }
}
