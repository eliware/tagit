export default function readNpmPublicationName(packageData) {
  const packageName = typeof packageData?.name === "string" ? packageData.name : null;
  const isPrivate = Boolean(packageData?.private);
  if (!packageName && !isPrivate)
    throw new Error("Public package.json must declare a name for npm publication verification.");
  const scopedName = packageName?.match(/^@([a-z0-9][a-z0-9._-]*)\/([a-z0-9._-]+)$/);
  const unscopedName = packageName?.match(/^[a-z0-9._-]+$/);
  const validName =
    packageName &&
    packageName.length <= 214 &&
    (scopedName
      ? scopedName[2] !== "." && scopedName[2] !== ".."
      : unscopedName && !/^[._]/.test(packageName));
  if (packageName && !validName)
    throw new Error("package.json name is invalid for publication verification.");
  return packageName;
}
