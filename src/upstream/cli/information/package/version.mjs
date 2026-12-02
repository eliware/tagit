import getPackageJsonUrl from "./url.mjs";
import showUpstreamVersion from "../version.mjs";

const packageJsonUrl = getPackageJsonUrl(import.meta.url);

export default function showUpstreamPackageVersion(readFileSync, log) {
  showUpstreamVersion(readFileSync, packageJsonUrl, log);
}
