import { jest } from "@jest/globals";
import buildNpmViewArguments from "../../../src/registries/npm/build-view-command.mjs";
import buildPlatformNpmCommand from "../../../src/registries/npm/platform-command.mjs";

const pollNpmPublication = jest.fn();
jest.unstable_mockModule("../../../src/registries/npm/poll.mjs", () => ({
  default: pollNpmPublication,
}));
const { default: verifyNpmPublication } =
  await import("../../../src/registries/npm/verify-publication.mjs");
beforeEach(() => jest.clearAllMocks());

test("builds the npm query and delegates publication polling", async () => {
  const execFile = jest.fn();
  const log = { info: jest.fn() };
  const sleep = jest.fn();
  pollNpmPublication.mockResolvedValue(undefined);
  await expect(
    verifyNpmPublication(execFile, log, {
      packageName: "@eliware/demo",
      version: "2.1.0",
      retries: 2,
      retryMs: 10,
      sleep,
    }),
  ).resolves.toBeUndefined();
  expect(pollNpmPublication).toHaveBeenCalledWith(execFile, log, {
    command: buildPlatformNpmCommand(buildNpmViewArguments("@eliware/demo", "2.1.0")),
    packageName: "@eliware/demo",
    version: "2.1.0",
    retries: 2,
    retryMs: 10,
    sleep,
  });
});

test("rejects invalid publication inputs before starting polling", async () => {
  await expect(
    verifyNpmPublication(
      jest.fn(),
      { info: jest.fn() },
      {
        packageName: "bad name",
        version: "1.0.0",
        retries: 1,
      },
    ),
  ).rejects.toThrow();
  expect(pollNpmPublication).not.toHaveBeenCalled();
});
