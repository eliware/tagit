import dispatchUpstreamInformation from "./information/dispatch.mjs";
import handleCliError from "../../cli/application/handle-cli-error.mjs";
import formatUpstreamCliError from "./format-error.mjs";

export default function runUpstreamCli(
  args,
  { execFileSync, readFileSync, now, log, runUpstream, exit = process.exit },
) {
  try {
    if (dispatchUpstreamInformation(args, { readFileSync, log })) return;
    return runUpstream(args, execFileSync, now, log);
  } catch (error) {
    handleCliError(error, {
      log,
      exit,
      format: formatUpstreamCliError,
    });
  }
}
