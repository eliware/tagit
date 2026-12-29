import processCommand from "../../../../src/validation/local/process/command.mjs";

test("keeps the npm command and arguments unchanged", () => {
  expect(processCommand("npm", ["test"])).toEqual(["npm", ["test"]]);
});
