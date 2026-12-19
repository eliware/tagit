import { jest } from "@jest/globals";
import watchPendingRun from "../../../src/validation/ci/watch-pending-run.mjs";

test("watches pending runs within the polling budget", () => {
  const exec = jest.fn();
  expect(
    watchPendingRun(exec, { info: jest.fn() }, { databaseId: 42, url: "run" }, [
      "--repo",
      "eliware/tagit",
    ]),
  ).toBeUndefined();
  expect(exec).toHaveBeenCalledWith(
    "gh",
    ["run", "watch", "42", "--repo", "eliware/tagit", "--exit-status", "--interval", "10"],
    { encoding: "utf8", timeout: 10000 },
  );
});

test("continues after a watch failure and handles runs without links", () => {
  const exec = jest.fn(() => {
    throw new Error("watch timeout");
  });
  const log = { info: jest.fn() };
  expect(watchPendingRun(exec, log, { databaseId: 2 }, [])).toBeUndefined();
  expect(log.info).not.toHaveBeenCalled();
});
