import showUpstreamHelp from "./help.mjs";
import showUpstreamPackageVersion from "./package/version.mjs";

export default function showUpstreamInformation(option, { readFileSync, log }) {
  if (option === "help") showUpstreamHelp(log);
  else if (option === "version") showUpstreamPackageVersion(readFileSync, log);
  return option !== null;
}
