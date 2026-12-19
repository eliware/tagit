import report from "../../../../../../src/commands/release-wait/verify/release/ci/links.mjs";
import { jest } from "@jest/globals";
test("reports required job links", () => {
  const log = { info: jest.fn() };
  report(log, "eliware/demo", "v1", { url: "run" }, [{ name: "test", url: "job" }]);
  expect(log.info).toHaveBeenCalledWith("test: [job](job)");
});
