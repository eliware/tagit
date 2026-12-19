import readPackageData from "../../commands/release-wait/read/package-data.mjs";

export default function readPackageName(fs) {
  const packageData = readPackageData(fs);
  return typeof packageData?.name === "string" ? packageData.name : null;
}
