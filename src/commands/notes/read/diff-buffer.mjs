const OUTPUT_LIMIT = 12000;

export default function recoverNotesDiff(error) {
  if (error.code !== "ENOBUFS" || error.stdout == null) throw error;
  const output = error.stdout.toString().trim();
  if (!output) return "[diff unavailable: Git output exceeded the buffer limit]";
  if (output.length <= OUTPUT_LIMIT)
    return `${output}\n...[diff truncated: Git output exceeded the buffer limit]`;
  return output.slice(0, OUTPUT_LIMIT + 1);
}
