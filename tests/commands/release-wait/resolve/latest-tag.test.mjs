import { jest } from "@jest/globals";
import resolveLatestReleaseTag from "../../../../src/commands/release-wait/resolve/latest-tag.mjs";

test("resolves a selected release tag to its reachable commit", () => {
  const exec = jest.fn((command, args) => {
    if (args[0] === "tag") return "v1.10.3\n";
    if (args[0] === "rev-list") return "abc\n";
    return "tag-object\n";
  });
  expect(resolveLatestReleaseTag(exec)).toEqual({
    version: "1.10.3",
    commitSha: "abc",
    tag: "v1.10.3",
  });
  expect(exec).toHaveBeenNthCalledWith(1, "git", [
    "tag",
    "--merged",
    "HEAD",
    "--sort=-version:refname",
  ]);
  expect(exec).toHaveBeenNthCalledWith(2, "git", ["rev-parse", "refs/tags/v1.10.3"]);
  expect(exec).toHaveBeenNthCalledWith(3, "git", ["rev-list", "-n", "1", "tag-object"]);
  expect(exec).toHaveBeenNthCalledWith(4, "git", ["merge-base", "--is-ancestor", "abc", "HEAD"]);
  expect(exec).toHaveBeenNthCalledWith(5, "git", ["rev-parse", "refs/tags/v1.10.3"]);
});

test("rejects a tag that resolves to a commit outside HEAD", () => {
  const exec = jest.fn((command, args) => {
    if (args[0] === "tag") return "v1.2.3\n";
    if (args[0] === "rev-list") return "unmerged-sha\n";
    if (args[0] === "merge-base") throw new Error("Commit is not an ancestor of HEAD.");
    return "tag-object\n";
  });
  expect(() => resolveLatestReleaseTag(exec)).toThrow("not an ancestor of HEAD");
});
