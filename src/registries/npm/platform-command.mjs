export default function buildPlatformNpmCommand(args) {
  return { executable: "npm", args, options: { encoding: "utf8" } };
}
