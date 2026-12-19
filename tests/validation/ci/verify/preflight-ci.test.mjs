import verify from "../../../../src/validation/ci/verify/preflight-ci.mjs";
import { jest } from "@jest/globals";
test("blocks a dirty worktree", () =>
  expect(verify(jest.fn(), {}, "dirty")).toEqual({ passed: false, blocked: true }));
test("reports unavailable CI", () =>
  expect(
    verify(
      () => {
        throw new Error("unavailable");
      },
      {},
      "",
    ),
  ).toMatchObject({ passed: false, error: expect.any(Error) }));

test("verifies the exact commit without runner metadata", () => {
  const exec = (_command, args) => {
    if (args[0] === "rev-parse") return "abc";
    if (args[0] === "remote") return "https://github.com/eliware/demo.git";
    if (args[1] === "list")
      return JSON.stringify([
        { databaseId: 1, status: "completed", conclusion: "success", headSha: "abc" },
      ]);
    return JSON.stringify({
      status: "completed",
      conclusion: "success",
      headSha: "abc",
      jobs: [{ name: "test", status: "completed", conclusion: "success" }],
    });
  };
  expect(verify(exec, { info: jest.fn() }, "")).toMatchObject({ test: true });
});
