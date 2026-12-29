import valueAfter from "../value-after.mjs";

export default function jobHasUse(lines, prefix) {
  return lines.some((line) => String(valueAfter(line, "uses")).startsWith(prefix));
}
