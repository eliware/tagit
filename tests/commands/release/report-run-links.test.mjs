import { jest } from "@jest/globals";
import reportReleaseRunLinks from "../../../src/commands/release/report-run-links.mjs";

function dependencies(execFile) {
  return {
    execFileSync: jest.fn((_command, args) =>
      args[0] === "rev-parse" ? "abc\n" : "git@github.com:eliware/demo.git",
    ),
    execFile,
    fs: {
      existsSync: (path) => ["package.json", ".github/workflows/npm.yaml"].includes(path),
      readFileSync: () =>
        JSON.stringify({
          name: "@eliware/demo",
          private: false,
          eliware: { apply: ["npm-published"] },
        }),
    },
    log: { info: jest.fn() },
    version: "1.2.3",
    release: { commitSha: "abc" },
    sleep: jest.fn(),
    pollMs: 1,
  };
}

function runRecord(databaseId, branch) {
  return {
    databaseId,
    createdAt: "2026-11-28T12:00:00Z",
    headSha: "abc",
    headBranch: branch,
    url: `https://github.com/eliware/demo/actions/runs/${databaseId}`,
  };
}

test("reports main CI and tag workflow links from run-list records", async () => {
  const execFile = jest.fn((_command, args, _options, callback) => {
    const branch = args[args.indexOf("--branch") + 1];
    callback(null, JSON.stringify([runRecord(branch === "main" ? 100 : 200, branch)]), "");
  });
  const deps = dependencies(execFile);

  await expect(reportReleaseRunLinks(deps)).resolves.toMatchObject({
    found: [
      { workflow: { profile: "main CI" }, run: { databaseId: 100 } },
      { workflow: { profile: "tag npm" }, run: { databaseId: 200 } },
    ],
    missing: [],
  });

  expect(execFile).toHaveBeenCalledTimes(2);
  expect(execFile.mock.calls.every(([, args]) => args[1] === "list")).toBe(true);
  expect(deps.log.info).toHaveBeenCalledWith(
    "main CI: [run 100](https://github.com/eliware/demo/actions/runs/100)",
  );
  expect(deps.log.info).toHaveBeenCalledWith(
    "tag npm: [run 200](https://github.com/eliware/demo/actions/runs/200)",
  );
});

test("retries only the workflow whose run link is not listed yet", async () => {
  let tagQueries = 0;
  let tagFallbackQueries = 0;
  const execFile = jest.fn((_command, args, _options, callback) => {
    const branch = args[args.indexOf("--branch") + 1];
    if (branch !== "main" && args.includes("--commit") && tagQueries++ === 0)
      return callback(null, "[]", "");
    if (branch !== "main" && !args.includes("--commit") && tagFallbackQueries++ === 0)
      return callback(null, "[]", "");
    callback(null, JSON.stringify([runRecord(branch === "main" ? 100 : 200, branch)]), "");
  });
  const deps = dependencies(execFile);
  deps.maxPolls = 2;

  await expect(reportReleaseRunLinks(deps)).resolves.toMatchObject({
    found: [
      { workflow: { profile: "main CI" }, run: { databaseId: 100 } },
      { workflow: { profile: "tag npm" }, run: { databaseId: 200 } },
    ],
    missing: [],
  });

  expect(execFile).toHaveBeenCalledTimes(4);
  expect(deps.sleep).toHaveBeenCalledTimes(1);
});

test("reports missing run links without blocking release completion", async () => {
  const deps = dependencies(
    jest.fn((_command, _args, _options, callback) => callback(null, "[]", "")),
  );
  deps.maxPolls = 1;

  await expect(reportReleaseRunLinks(deps)).resolves.toMatchObject({
    found: [],
    missing: [{ profile: "main CI" }, { profile: "tag npm" }],
  });
  expect(deps.log.info).toHaveBeenCalledWith(
    "GitHub has not listed these release run links yet: main CI, tag npm.",
  );
});
