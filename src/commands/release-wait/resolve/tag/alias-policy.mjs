export default function verifyTagAliases(tags, tag, version, execFileSync) {
  const prefixed = `v${version}`;
  if (!tags.includes(version) || !tags.includes(prefixed)) return;
  const resolveCommit = (name) =>
    execFileSync("git", ["rev-parse", `refs/tags/${name}^{commit}`])
      .toString()
      .trim();
  if (resolveCommit(tag) !== resolveCommit(version))
    throw new Error(`Release tags ${tag} and ${version} identify different commits.`);
}
