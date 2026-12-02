import evaluateNpmViewAttempt from "../error/view/result/attempt.mjs";
import reportNpmViewAttempt from "../error/view/report-attempt.mjs";

export default function reportNpmPublicationAttempt(log, status, attempt) {
  const { result, available } = evaluateNpmViewAttempt(attempt);
  reportNpmViewAttempt(log, status, result);
  return available;
}
