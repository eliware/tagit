export default function readNotesFiles(execFileSync, tag) {
  return execFileSync(
    "git",
    [
      "diff",
      "--name-status",
      `${tag}..HEAD`,
      "--",
      ".",
      ":!package-lock.json",
      ":!coverage",
      ":!node_modules",
      ":!**/.jest-result",
      ":!**/.jest.result",
    ],
    { encoding: "utf8" },
  ).trim();
}
