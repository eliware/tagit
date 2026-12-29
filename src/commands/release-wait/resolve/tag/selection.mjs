import selectLatestReleaseTag from "../select-latest-tag.mjs";
import verifyTagAliases from "./alias-policy.mjs";

export default function readTagSelection(execFileSync) {
  const tags = execFileSync("git", ["tag", "--merged", "HEAD", "--sort=-version:refname"])
    .toString()
    .split(/\r?\n/)
    .map((tag) => tag.trim())
    .filter(Boolean);
  const tag = selectLatestReleaseTag(tags);
  const version = tag.replace(/^v/, "");
  verifyTagAliases(tags, tag, version, execFileSync);
  return { tag, version };
}
