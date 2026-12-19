import selectLatestReleaseTag from "../select-latest-tag.mjs";

export default function readTagSelection(execFileSync) {
  const tags = execFileSync("git", ["tag", "--merged", "HEAD", "--sort=-version:refname"])
    .toString()
    .split(/\r?\n/)
    .map((tag) => tag.trim())
    .filter(Boolean);
  const tag = selectLatestReleaseTag(tags);
  return { tag, version: tag.replace(/^v/, "") };
}
