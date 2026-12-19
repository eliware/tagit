import { jest } from "@jest/globals";
import readPersonalGhcrVersions from "../../../../../src/registries/ghcr/verify/endpoint/fallback-reader.mjs";

test("reads personal package versions after an organization lookup returns 404", async () => {
  const execFile = jest.fn((_command, _args, _options, callback) => callback(null, "versions", ""));
  await expect(
    readPersonalGhcrVersions(execFile, "eliware", "tagit", new Error("HTTP 404")),
  ).resolves.toBe("versions");
  expect(execFile.mock.calls[0][1].at(-1).split("/").slice(1)).toEqual([
    "users",
    "eliware",
    "packages",
    "container",
    "tagit",
    "versions",
  ]);
});
