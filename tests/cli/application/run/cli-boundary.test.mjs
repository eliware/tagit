import { jest } from "@jest/globals";
import runCliBoundary from "../../../../src/cli/application/run/cli-boundary.mjs";

test("dispatches help through the CLI boundary", async () => {
  const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});
  try {
    await expect(
      runCliBoundary({ log: { error: jest.fn() }, exit: jest.fn() }, ["--help"]),
    ).resolves.toBeUndefined();
  } finally {
    consoleSpy.mockRestore();
  }
});

test("reports command failures through the exit boundary", async () => {
  const exit = jest.fn();
  await expect(
    runCliBoundary(
      {
        log: { error: jest.fn() },
        exit,
        buildNotesReport: () => {
          throw new Error("notes failed");
        },
      },
      ["notes"],
    ),
  ).rejects.toThrow();
  expect(exit).toHaveBeenCalledWith(1);
});

test("reports version queries through the CLI boundary", async () => {
  const output = jest.fn();
  await runCliBoundary(
    { log: { error: jest.fn() }, exit: jest.fn(), packageVersion: "15.0.0", output },
    ["--version"],
  );
  expect(output).toHaveBeenCalledWith("15.0.0");
});
