import selectLatestReleaseTag from "./select-latest-tag.mjs";
import verifyReleaseTagStability from "./tag-stability.mjs";

export default function resolveLatestReleaseTag(execFileSync) {
  const tags = execFileSync("git", ["tag", "--merged", "HEAD", "--sort=-version:refname"])
    .toString()
    .split(/\r?\n/)
    .map((tag) => tag.trim())
    .filter(Boolean);
  const tag = selectLatestReleaseTag(tags);
  const version = tag.replace(/^v/, "");
  const tagRef = `refs/tags/${tag}`;
  const tagObject = execFileSync("git", ["rev-parse", tagRef]).toString().trim();
  const commitSha = execFileSync("git", ["rev-list", "-n", "1", tagObject]).toString().trim();
  execFileSync("git", ["merge-base", "--is-ancestor", commitSha, "HEAD"]);
  verifyReleaseTagStability(execFileSync, tag, tagObject);
  return { version, commitSha, tag };
}
