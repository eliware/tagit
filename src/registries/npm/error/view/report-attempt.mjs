import reportNpmViewFailure from "./failure.mjs";
import reportNpmViewResult from "./result.mjs";

export default function reportNpmViewAttempt(log, status, result) {
  if (result.type === "failure") {
    reportNpmViewFailure(log, status, result.error);
    return;
  }
  reportNpmViewResult(log, status, result.exists);
}
