import { jest } from "@jest/globals";
import parseCliOptions from "../../../../src/cli/application/run/parse-boundary.mjs";

test("returns parsed options", () => {
  expect(parseCliOptions({ log: { error: jest.fn() }, exit: jest.fn() }, ["--help"])).toMatchObject(
    {
      help: true,
    },
  );
});

test("formats and reports option parsing errors", () => {
  const log = { error: jest.fn() };
  const exit = jest.fn();
  expect(() => parseCliOptions({ log, exit }, ["--unknown-option"])).toThrow();
  expect(log.error).toHaveBeenCalledWith(expect.stringContaining("unknown-option"));
  expect(exit).toHaveBeenCalledWith(1);
});
