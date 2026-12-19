const OUTPUT_LIMIT = 12000;

export default function recoverNotesDiff(error) {
  if (error.code !== "ENOBUFS" || !error.stdout) throw error;
  return error.stdout
    .toString()
    .trim()
    .slice(0, OUTPUT_LIMIT + 1);
}
