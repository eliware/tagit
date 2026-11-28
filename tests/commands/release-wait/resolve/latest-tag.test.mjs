import { jest } from "@jest/globals";
import resolveLatestReleaseTag from "../../../../src/commands/release-wait/resolve/latest-tag.mjs";

test("resolves the latest reachable semantic release tag and commit", () => {
  const exec = jest.fn((command, args) => {
    if (args[0] === "tag")
      return "v1.11.0-rc.1\nv1.10.0\nv1.10.3\nv1.10.2\nv1.10.1\nv1.9.0\n1.10.3\n";
    if (args[0] === "rev-list") return "abc\n";
    return "tag-object\n";
  });
  expect(resolveLatestReleaseTag(exec)).toEqual({ version: "1.10.3", commitSha: "abc" });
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

test("rejects when no reachable semantic release tag exists", () => {
  expect(() => resolveLatestReleaseTag(jest.fn(() => "v-next\nv1.2.3-rc.1\n"))).toThrow(
    "not a semantic",
  );
});

test("reports when the repository has no tags", () => {
  expect(() => resolveLatestReleaseTag(jest.fn(() => ""))).toThrow("none");
});

test("rejects noncanonical leading-zero release tags", () => {
  expect(() => resolveLatestReleaseTag(jest.fn(() => "v01.2.3\n"))).toThrow("not a semantic");
});

test("compares large semantic version components without number precision loss", () => {
  const exec = jest.fn((command, args) => {
    if (args[0] === "tag") return "v9007199254740992.0.0\nv9007199254740993.0.0\n";
    if (args[0] === "rev-list") return "abc\n";
    return "tag-object\n";
  });
  expect(resolveLatestReleaseTag(exec).version).toBe("9007199254740993.0.0");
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
