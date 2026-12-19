import { jest } from "@jest/globals";
import mergeUpstream from "../../../src/upstream/merge/upstream.mjs";

test("merges successfully", () => {
  const exec = jest.fn((_command, args) => {
    if (args.at(-1) === "MERGE_HEAD") throw new Error("merge has not started");
  });
  expect(mergeUpstream(exec, "upstream/main", "sync", { log: jest.fn() })).toBe(true);
  expect(exec).toHaveBeenCalledWith("git", ["merge", "upstream/main", "-m", "sync"], {
    stdio: "inherit",
  });
});

test("rethrows merge failures when Git reports no conflict files", () => {
  const error = new Error("merge command failed before conflict resolution");
  const exec = jest.fn((_command, args) => {
    if (args.at(-1) === "MERGE_HEAD") throw new Error("merge has not started");
    if (args[0] === "merge") throw error;
    return "";
  });
  expect(() => mergeUpstream(exec, "upstream/main", "sync", { log: jest.fn() })).toThrow(error);
});
