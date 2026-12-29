import readNpmPublicationName from "../../../../../src/commands/release-wait/read/npm/name.mjs";

test("reads a valid package name", () => {
  expect(readNpmPublicationName({ name: "@eliware/demo", private: false })).toBe("@eliware/demo");
});

test("allows a private package without a name", () => {
  expect(readNpmPublicationName({ private: true })).toBeNull();
});
test("requires a name for a public package", () => {
  expect(() => readNpmPublicationName({ private: false })).toThrow("must declare a name");
});
