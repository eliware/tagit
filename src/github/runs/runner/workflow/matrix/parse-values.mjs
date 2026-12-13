function clean(value) {
  return value.trim().replace(/^['"]|['"]$/g, "");
}

export default function parseWorkflowMatrixValues(value, lines) {
  if (value.startsWith("[") && value.endsWith("]"))
    return value.slice(1, -1).split(",").map(clean).filter(Boolean);
  if (value) return [clean(value)];
  return lines
    .map((line) => /^\s*-\s*(.+)$/.exec(line)?.[1])
    .filter(Boolean)
    .map(clean)
    .filter(Boolean);
}
