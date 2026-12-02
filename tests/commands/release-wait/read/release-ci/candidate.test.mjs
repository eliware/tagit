import { jest } from "@jest/globals";
import readReleaseCiCandidate from "../../../../../src/commands/release-wait/read/release-ci/candidate.mjs";

test("reads and selects the release workflow candidate", async () => {
  const execFile = jest.fn((_command, _args, _options, callback) =>
    callback(
      null,
      JSON.stringify([
        { databaseId: 7, createdAt: "2026-01-01", headSha: "abc", headBranch: "v1.0.0" },
      ]),
      "",
    ),
  );
  await expect(
    readReleaseCiCandidate(execFile, "eliware/demo", "abc", "v1.0.0"),
  ).resolves.toMatchObject({
    databaseId: 7,
  });
  expect(execFile.mock.calls[0][1]).toContain("--commit");
  expect(execFile.mock.calls[0][1]).toContain("abc");
  expect(execFile.mock.calls[0][1]).toContain(".github/workflows/ci.yaml");
  expect(execFile.mock.calls[0][1]).not.toContain("--branch");
});

test("falls back to workflow runs and still requires the exact SHA and release branch", async () => {
  const eligibleRun = {
    databaseId: 9,
    createdAt: "2026-01-02",
    headSha: "abc",
    headBranch: "refs/tags/v1.0.0",
  };
  const execFile = jest
    .fn()
    .mockImplementationOnce((_command, _args, _options, callback) => callback(null, "[]", ""))
    .mockImplementationOnce((_command, _args, _options, callback) =>
      callback(
        null,
        JSON.stringify([
          { ...eligibleRun, databaseId: 7, headSha: "other" },
          { ...eligibleRun, databaseId: 8, headBranch: "feature" },
          eligibleRun,
        ]),
        "",
      ),
    );
  await expect(
    readReleaseCiCandidate(execFile, "eliware/demo", "abc", "v1.0.0"),
  ).resolves.toMatchObject({ databaseId: 9 });
  expect(execFile).toHaveBeenCalledTimes(2);
  expect(execFile.mock.calls[1][1]).toEqual([
    "run",
    "list",
    "--repo",
    "eliware/demo",
    "--workflow",
    ".github/workflows/ci.yaml",
    "--limit",
    "1000",
    "--json",
    "databaseId,createdAt,headSha,headBranch,url",
  ]);
});

test("filters the candidate list by branch when requested", async () => {
  const execFile = jest.fn((_command, _args, _options, callback) =>
    callback(
      null,
      JSON.stringify([
        {
          databaseId: 8,
          createdAt: "2026-01-01",
          headSha: "abc",
          headBranch: "main",
          url: "https://github.com/eliware/demo/actions/runs/8",
        },
      ]),
      "",
    ),
  );
  await expect(
    readReleaseCiCandidate(
      execFile,
      "eliware/demo",
      "abc",
      "v1.0.0",
      ".github/workflows/ci.yaml",
      "main",
    ),
  ).resolves.toMatchObject({
    databaseId: 8,
    url: "https://github.com/eliware/demo/actions/runs/8",
  });
  expect(execFile.mock.calls[0][1]).toContain("--branch");
  expect(execFile.mock.calls[0][1]).toContain("main");
});

test("marks invalid candidate JSON as a release CI list error", async () => {
  const execFile = jest.fn((_command, _args, _options, callback) => callback(null, "{bad", ""));
  await expect(
    readReleaseCiCandidate(execFile, "eliware/demo", "abc", "v1.0.0"),
  ).rejects.toMatchObject({ code: "ERR_RELEASE_CI_LIST_JSON" });
});

test("preserves candidate read errors that are not JSON errors", async () => {
  const error = new Error("GitHub unavailable");
  const execFile = jest.fn((_command, _args, _options, callback) => callback(error, "", ""));
  await expect(readReleaseCiCandidate(execFile, "eliware/demo", "abc", "v1.0.0")).rejects.toBe(
    error,
  );
});
