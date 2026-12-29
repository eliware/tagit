import valueAfter from "../value-after.mjs";

export default function jobHasCommand(lines, command) {
  return lines.some((line) => valueAfter(line, "run") === command);
}
