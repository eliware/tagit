import valueAfter from "./value-after.mjs";

export default function jobValue(lines, key) {
  const line = lines.find((candidate) => valueAfter(candidate, key) !== null);
  return line ? valueAfter(line, key) : null;
}
