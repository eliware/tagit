export default function getPackageJsonUrl(moduleUrl) {
  return new URL("../../../../../package.json", moduleUrl);
}
