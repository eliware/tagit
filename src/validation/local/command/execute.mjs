import validateTestCommand from "./policy.mjs";
import readTestCommandPackageData from "./package-data.mjs";

export default function buildTestCheck(fs) {
  const packageData = readTestCommandPackageData(fs);
  if (packageData === null) return { missing: true, check: null };
  const status = validateTestCommand(packageData, fs);
  if (status === "missing") return { missing: true, check: null };
  if (status === "invalid") return { missing: false, invalid: true, check: null };
  return { missing: false, check: ["test", ["npm", ["test"]]] };
}
