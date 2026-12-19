import links from "../../../../src/commands/release-wait/release/links.mjs";
test("links required jobs and the workflow", () =>
  expect(
    links({ url: "run" }, [{ name: "test", url: "job" }], [{ name: "publish", url: "pub" }]),
  ).toEqual([
    ["Workflow", "run"],
    ["test", "job"],
    ["publish", "pub"],
  ]));
test("omits missing links", () => expect(links({}, [], [])).toEqual([]));
