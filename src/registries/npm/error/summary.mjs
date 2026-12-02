import classifyNpmError from "./classification.mjs";
import formatNpmErrorSummary from "./summary/format.mjs";

export default function npmErrorSummary(error) {
  return formatNpmErrorSummary(classifyNpmError(error));
}
