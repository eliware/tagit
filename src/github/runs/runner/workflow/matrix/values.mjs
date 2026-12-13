import parseWorkflowMatrixValues from "./parse-values.mjs";

function indentation(line) {
  return line.length - line.trimStart().length;
}

function keyValue(line, key) {
  const match = new RegExp(`^\\s*${key}\\s*:\\s*(.*)$`).exec(line);
  return match?.[1] ?? null;
}

export default function readWorkflowMatrixValues(jobLines, matrixKey) {
  const strategyIndex = jobLines.findIndex((line) => keyValue(line, "strategy") !== null);
  if (strategyIndex < 0 || keyValue(jobLines[strategyIndex], "strategy")) return [];
  const strategyIndent = indentation(jobLines[strategyIndex]);
  const matrixIndex = jobLines.findIndex(
    (line, index) =>
      index > strategyIndex &&
      indentation(line) === strategyIndent + 2 &&
      keyValue(line, "matrix") !== null,
  );
  if (matrixIndex < 0 || keyValue(jobLines[matrixIndex], "matrix")) return [];
  const matrixIndent = indentation(jobLines[matrixIndex]);
  const axisIndex = jobLines.findIndex(
    (line, index) =>
      index > matrixIndex &&
      indentation(line) === matrixIndent + 2 &&
      keyValue(line, matrixKey) !== null,
  );
  if (axisIndex < 0) return [];
  const axisIndent = indentation(jobLines[axisIndex]);
  const blockLines = [];
  if (!keyValue(jobLines[axisIndex], matrixKey)) {
    for (const line of jobLines.slice(axisIndex + 1)) {
      if (indentation(line) <= axisIndent) break;
      blockLines.push(line);
    }
  }
  return parseWorkflowMatrixValues(keyValue(jobLines[axisIndex], matrixKey), blockLines);
}
