import verifyReleasePublicationRegistries from "./publication/registries.mjs";

export default async function verifyReleasePublication(options, plan) {
  return verifyReleasePublicationRegistries(options, plan);
}
