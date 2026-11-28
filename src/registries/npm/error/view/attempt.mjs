import classifyNpmViewFailure from "./result/failure-policy.mjs";
import classifyNpmViewResult from "./result/classifier.mjs";

export default function classifyNpmViewAttempt(attempt) {
  const failure = classifyNpmViewFailure(attempt);
  if (failure) return failure;
  return classifyNpmViewResult(attempt);
}
