import outputExcerpt from "./excerpt.mjs";

export default function truncateOutput(output, limit = 4000) {
  const text = String(output).trim();
  if (!text) return "\nOutput: (no output captured)";
  return `\nOutput excerpt:\n${outputExcerpt(text, limit)}`;
}
