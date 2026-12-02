export default function readTestCommandPackageData(fs) {
  if (!fs.existsSync("package.json")) return null;
  return JSON.parse(fs.readFileSync("package.json", "utf8"));
}
