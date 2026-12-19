import readTagSelection from "./tag/selection.mjs";
import verifyReleaseTagStability from "./tag/stability.mjs";

export default function resolveLatestReleaseTag(execFileSync) {
  const { tag, version } = readTagSelection(execFileSync);
  const tagRef = `refs/tags/${tag}`;
  const tagObject = execFileSync("git", ["rev-parse", tagRef]).toString().trim();
  const commitSha = execFileSync("git", ["rev-list", "-n", "1", tagObject]).toString().trim();
  execFileSync("git", ["merge-base", "--is-ancestor", commitSha, "HEAD"]);
  verifyReleaseTagStability(execFileSync, tag, tagObject);
  return { version, commitSha, tag };
}
