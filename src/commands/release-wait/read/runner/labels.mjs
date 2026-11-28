import parseWorkflowRunnerLabelContents from "../../../../github/runs/runner/workflow/contents-reader.mjs";
import readWorkflowContentsFromGit from "../../../../github/runs/runner/workflow/reader.mjs";

export default function readReleaseRunnerLabels(execFileSync, headSha, workflowPaths) {
  const contents = readWorkflowContentsFromGit(execFileSync, headSha, workflowPaths);
  return parseWorkflowRunnerLabelContents(contents);
}
