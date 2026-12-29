import validateNpmPublicationName from "./name-policy.mjs";

export default function readNpmPublicationName(packageData) {
  const packageName = typeof packageData?.name === "string" ? packageData.name : null;
  return validateNpmPublicationName(packageName, Boolean(packageData?.private));
}
