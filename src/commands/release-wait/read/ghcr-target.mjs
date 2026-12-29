import publishesGhcr from "../../../registries/ghcr/discover-publication.mjs";

export default function readGhcrPublicationTarget(fs, packageData) {
  return publishesGhcr(fs, packageData);
}
