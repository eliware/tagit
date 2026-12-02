import dispatchCommand from "../dispatch/command.mjs";
import handleCliError from "../handle-cli-error.mjs";
import parseCliOptions from "./parse-boundary.mjs";

export default async function runCliBoundary(dependencies, argv) {
  const { log, exit } = dependencies;
  const options = parseCliOptions(dependencies, argv);
  try {
    await dispatchCommand(options, dependencies);
  } catch (error) {
    handleCliError(error, { log, exit });
  }
}
