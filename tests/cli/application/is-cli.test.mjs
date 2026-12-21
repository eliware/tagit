import * as upstream from "../../../bin/upstream.mjs";
import isCli from "../../../src/cli/application/is-cli.mjs";
import * as cli from "../../../bin/cli.mjs";

test("exports the public CLI helpers", () => {
  expect(Object.keys(cli).sort()).toEqual([
    "helpText",
    "isCli",
    "isHelp",
    "parseOptions",
    "preflightGuide",
    "releaseGuide",
  ]);
  expect(cli.helpText()).toContain("Usage: tagit");
  expect(cli.preflightGuide()).toContain("Preflight");
  expect(cli.releaseGuide()).toContain("Release");
  expect(cli.isCli(["node", "tagit"])).toBe(true);
});
test("recognizes supported executable names", () => {
  expect(isCli(["node", "tagit"])).toBe(true);
  expect(isCli(["node", "tagit.mjs"])).toBe(true);
  expect(isCli(["node", "push-cli.mjs"])).toBe(true);
  expect(isCli(["node", "upstream-cli.mjs"])).toBe(true);
  expect(isCli(["node", "upstream"])).toBe(true);
  expect(isCli(["node", "upstream.mjs"])).toBe(true);
  expect(isCli(["node", "tagit-cli.mjs"])).toBe(true);
  expect(isCli(["node", "other.mjs"])).toBe(false);
  expect(isCli(["node"])).toBe(false);
  expect(isCli(["node", "/opt/tagit/bin/tagit.mjs"])).toBe(true);
  expect(isCli(["node", "/opt/test.mjs"])).toBe(false);
});

test("exports the public upstream helpers", () => {
  expect(typeof upstream.runUpstream).toBe("function");
  expect(upstream.isCli).toBe(isCli);
});
