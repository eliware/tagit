import verifyGhcrPublicationRequest from "./publication-request.mjs";

export default async function verifyGhcrRegistry(options) {
  const { imageDigest } = await verifyGhcrPublicationRequest(options);
  return { imageDigest };
}
