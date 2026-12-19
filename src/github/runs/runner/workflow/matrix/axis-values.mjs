import parseWorkflowMatrixValues from "./parse-values.mjs";

export default function readMatrixAxisValues(value, followingLines, axisIndent) {
  const blockLines = [];
  if (!value) {
    for (const line of followingLines) {
      if (line.length - line.trimStart().length <= axisIndent) break;
      blockLines.push(line);
    }
  }
  return parseWorkflowMatrixValues(value, blockLines);
}
