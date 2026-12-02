import readWorkflowRunnerLabels from "../labels.mjs";
import readRunnerValueDeclaration from "../value-reader.mjs";
import readWorkflowMatrixValues from "../matrix/values.mjs";
import classifyWorkflowRunnerValues from "../platform-classifier.mjs";
import resolveWorkflowJobName from "./identity.mjs";

export default function resolveWorkflowJobLabelEntries(jobId, jobLines) {
  const labels = readWorkflowRunnerLabels(jobLines);
  if (labels === null) return [];
  const displayName = resolveWorkflowJobName(jobId, jobLines);
  const entries = [
    { name: displayName, labels },
    { name: jobId, labels },
  ];
  const declaration = readRunnerValueDeclaration(jobLines);
  const matrix = declaration?.value.match(/^\$\{\{\s*matrix\.([\w-]+)\s*\}\}$/);
  if (!matrix) return entries;
  for (const value of readWorkflowMatrixValues(jobLines, matrix[1])) {
    const matrixLabels = classifyWorkflowRunnerValues([value]);
    if (!matrixLabels.length) continue;
    const expression = "${{ matrix." + matrix[1] + " }}";
    const resolvedName = displayName.replaceAll(expression, value);
    entries.push(
      { name: `${jobId} (${value})`, labels: matrixLabels },
      { name: `${displayName} (${value})`, labels: matrixLabels },
      { name: resolvedName, labels: matrixLabels },
    );
  }
  return entries;
}
