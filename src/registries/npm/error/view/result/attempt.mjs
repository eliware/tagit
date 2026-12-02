import classifyNpmViewAttempt from "../attempt.mjs";

export default function evaluateNpmViewAttempt(attempt) {
  const result = classifyNpmViewAttempt(attempt);
  if (result.type === "failure") return { result, available: false };
  return { result, available: result.exists };
}
