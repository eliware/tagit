import prepareUpstreamMessage from "../../../../src/upstream/merge/message/prepare.mjs";

test("prepares an explicit upstream merge message", () => {
  expect(prepareUpstreamMessage(["sync", "updates"], new Date("2026-07-29T18:07:59Z"))).toBe(
    "sync updates",
  );
});

test("prepares a timestamp message when no message arguments exist", () => {
  expect(prepareUpstreamMessage([], new Date("2026-07-29T18:07:59Z"))).toBe("2026-07-29 18:07:59");
});
