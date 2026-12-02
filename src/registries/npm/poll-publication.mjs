import execFileCommand from "../../process/async/exec-file-command.mjs";
import reportNpmViewAttempt from "./error/view/report-attempt.mjs";
import evaluateNpmViewAttempt from "./error/view/result/attempt.mjs";

function reportAttempt(log, status, attempt) {
  const { result, available } = evaluateNpmViewAttempt(attempt);
  reportNpmViewAttempt(log, status, result);
  return available;
}

export default async function checkNpmPublicationAttempt(
  execFile,
  log,
  { command, packageName, version, attempt, retries },
) {
  const { executable, args, options } = command;
  const status = `npm view ${packageName}@${version} (${attempt + 1}/${retries})`;
  try {
    const output = await execFileCommand(execFile, executable, args, options);
    return reportAttempt(log, status, { output, version });
  } catch (error) {
    return reportAttempt(log, status, { error });
  }
}
