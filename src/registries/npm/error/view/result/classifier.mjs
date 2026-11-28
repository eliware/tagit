import classifyNpmViewAvailability from "./availability-policy.mjs";
import readNpmViewResponse from "./response-reader.mjs";

export default function classifyNpmViewResult(attempt) {
  const response = readNpmViewResponse(attempt.output);
  return {
    type: "result",
    exists: classifyNpmViewAvailability(response, attempt.version) === "available",
  };
}
