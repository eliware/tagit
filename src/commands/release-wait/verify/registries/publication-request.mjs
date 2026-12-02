import verifyGhcrPublication from "../../../../registries/ghcr/verify/publication.mjs";

export default function verifyGhcrPublicationRequest({
  execFile,
  log,
  repo,
  version,
  release,
  retries,
  retryMs,
  sleep,
}) {
  log.info(`Checking GHCR publication for ${repo}:${version}.`);
  return verifyGhcrPublication(execFile, log, {
    repository: repo,
    version,
    expectedDigest: release.imageDigest ?? null,
    retries,
    retryMs,
    sleep,
  });
}
