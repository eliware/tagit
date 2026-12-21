import selectLatestReleaseTag from "../select-latest-tag.mjs";

export default function readTagSelection(execFileSync) {
  const tags = execFileSync("git", ["tag", "--merged", "HEAD", "--sort=-version:refname"])
    .toString()
    .split(/\r?\n/)
    .map((tag) => tag.trim())
    .filter(Boolean);
  const tag = selectLatestReleaseTag(tags);
  const version = tag.replace(/^v/, "");
  const prefixed = `v${version}`;
  if (tags.includes(version) && tags.includes(prefixed)) {
    const resolveCommit = (name) =>
      execFileSync("git", ["rev-parse", `refs/tags/${name}^{commit}`])
        .toString()
        .trim();
    if (resolveCommit(tag) !== resolveCommit(version))
      throw new Error(`Release tags ${tag} and ${version} identify different commits.`);
  }
  return { tag, version };
}
