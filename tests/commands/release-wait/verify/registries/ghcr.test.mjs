import { jest } from "@jest/globals";

const verifyGhcrPublicationRequest = jest.fn(async () => ({ imageDigest: "sha256:release" }));
jest.unstable_mockModule(
  "../../../../../src/commands/release-wait/verify/registries/publication-request.mjs",
  () => ({ default: verifyGhcrPublicationRequest }),
);

const { default: verifyGhcrRegistry } =
  await import("../../../../../src/commands/release-wait/verify/registries/ghcr.mjs");

beforeEach(() => jest.clearAllMocks());

test("returns the image digest from the publication request", async () => {
  const options = {
    execFile: jest.fn(),
    log: { info: jest.fn() },
    repo: "eliware/demo",
    version: "1.0.0",
    release: { imageDigest: "sha256:expected" },
    retries: 3,
    retryMs: 10,
    sleep: jest.fn(),
  };
  await expect(verifyGhcrRegistry(options)).resolves.toEqual({ imageDigest: "sha256:release" });
  expect(verifyGhcrPublicationRequest).toHaveBeenCalledWith(options);
});
