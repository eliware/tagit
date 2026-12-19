import { jest } from "@jest/globals";
import mergeUpstream from "../../../src/upstream/merge/upstream.mjs";
test("aborts a new merge state when Git fails without conflict files", () => {
  const error = new Error("merge hook failed");
  let mergeInProgress = false;
  const exec = jest.fn((_command, args) => {
    if (args.at(-1) === "MERGE_HEAD") {
      if (!mergeInProgress) throw new Error("merge has not started");
      return "merge-commit";
    }
    if (args[0] === "merge" && args[1] !== "--abort") {
      mergeInProgress = true;
      throw error;
    }
    if (args[0] === "diff") return "";
    if (args[0] === "merge" && args[1] === "--abort") mergeInProgress = false;
    return "";
  });
  expect(() => mergeUpstream(exec, "upstream/main", "sync", { log: jest.fn() })).toThrow(error);
  expect(exec).toHaveBeenCalledWith("git", ["merge", "--abort"], { stdio: "inherit" });
});

test("preserves a merge state that existed before the command", () => {
  const error = new Error("merge already in progress");
  const exec = jest.fn((_command, args) => {
    if (args.at(-1) === "MERGE_HEAD") return "existing-merge";
    if (args[0] === "merge") throw error;
    if (args[0] === "diff") return "";
    return "";
  });
  expect(() => mergeUpstream(exec, "upstream/main", "sync", { log: jest.fn() })).toThrow(error);
  expect(exec).not.toHaveBeenCalledWith("git", ["merge", "--abort"], expect.anything());
});
