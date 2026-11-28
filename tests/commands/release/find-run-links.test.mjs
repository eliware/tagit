import { jest } from "@jest/globals";
import findReleaseRunLinks from "../../../src/commands/release/find-run-links.mjs";

const workflow = {
  branch: "main",
  profile: "main CI",
  workflowPath: ".github/workflows/ci.yaml",
};

function runRecord() {
  return {
    databaseId: 7,
    createdAt: "2026-11-28T12:00:00Z",
    headSha: "abc",
    headBranch: "main",
    url: "https://github.com/eliware/demo/actions/runs/7",
  };
}

test("returns a run link without fetching job details", async () => {
  const execFile = jest.fn((_command, _args, _options, callback) =>
    callback(null, JSON.stringify([runRecord()]), ""),
  );
  await expect(
    findReleaseRunLinks({
      execFile,
      repo: "eliware/demo",
      headSha: "abc",
      tag: "v1.0.0",
      workflows: [workflow],
    }),
  ).resolves.toMatchObject({
    found: [
      { workflow, run: { databaseId: 7, url: "https://github.com/eliware/demo/actions/runs/7" } },
    ],
    missing: [],
  });
  expect(execFile.mock.calls[0][1][1]).toBe("list");
});

test("retries a transient run-list error", async () => {
  let attempts = 0;
  const execFile = jest.fn((_command, _args, _options, callback) => {
    if (attempts++ === 0) return callback(new Error("GitHub unavailable"), "", "");
    callback(null, JSON.stringify([runRecord()]), "");
  });
  const sleep = jest.fn();

  await expect(
    findReleaseRunLinks({
      execFile,
      repo: "eliware/demo",
      headSha: "abc",
      tag: "v1.0.0",
      workflows: [workflow],
      sleep,
      maxPolls: 2,
    }),
  ).resolves.toMatchObject({ found: [{ run: { databaseId: 7 } }], missing: [] });
  expect(execFile).toHaveBeenCalledTimes(2);
  expect(sleep).toHaveBeenCalledTimes(1);
});
