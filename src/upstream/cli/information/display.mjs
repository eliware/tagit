import showUpstreamHelp from "./help.mjs";
import showUpstreamVersion from "./version.mjs";
import getPackageJsonUrl from "./package-url.mjs";

const packageJsonUrl = getPackageJsonUrl(import.meta.url);

export default function showUpstreamInformation(option, { readFileSync, log }) {
  if (option === "help") showUpstreamHelp(log);
  else if (option === "version") showUpstreamVersion(readFileSync, packageJsonUrl, log);
  return option !== null;
}
