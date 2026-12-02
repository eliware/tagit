import execFileCommand from "../../process/async/exec-file-command.mjs";
import reportNpmPublicationAttempt from "./poll/report-attempt.mjs";

export default async function checkNpmPublicationAttempt(
  execFile,
  log,
  { command, packageName, version, attempt, retries },
) {
  const { executable, args, options } = command;
  const status = `npm view ${packageName}@${version} (${attempt + 1}/${retries})`;
  try {
    const output = await execFileCommand(execFile, executable, args, options);
    return reportNpmPublicationAttempt(log, status, { output, version });
  } catch (error) {
    return reportNpmPublicationAttempt(log, status, { error });
  }
}
