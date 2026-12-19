import recoverNotesDiff from "./diff-buffer.mjs";

export default function readNotesDiff(execFileSync, tag) {
  try {
    return execFileSync(
      "git",
      [
        "diff",
        `${tag}..HEAD`,
        "--",
        ".",
        ":!package-lock.json",
        ":!coverage",
        ":!node_modules",
        ":!**/.jest-result",
        ":!**/.jest.result",
      ],
      { encoding: "utf8", maxBuffer: 48000 },
    ).trim();
  } catch (error) {
    return recoverNotesDiff(error);
  }
}
