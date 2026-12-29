import readNpmPublicationName from "../../../../../src/commands/release-wait/read/npm/publication-name.mjs";

test.each(["demo", "@eliware/demo", "demo_1", "demo.name"])(
  "accepts the npm publication name %s",
  (name) => expect(readNpmPublicationName({ name, private: false })).toBe(name),
);

test.each(["@eliware/_private"])("accepts a scoped npm name that begins with %s", (name) =>
  expect(readNpmPublicationName({ name, private: false })).toBe(name),
);

test("accepts a scoped package segment that starts with a period", () => {
  expect(readNpmPublicationName({ name: "@eliware/.private", private: false })).toBe(
    "@eliware/.private",
  );
});

test("allows a missing package name for a private package", () => {
  expect(readNpmPublicationName({ private: true })).toBeNull();
});

test("requires a name for a public package", () => {
  expect(() => readNpmPublicationName({ private: false })).toThrow("must declare a name");
});

test.each([
  "not valid",
  "@/bad",
  "@_eliware/demo",
  "@.eliware/demo",
  "@eliware/..",
  "Demo",
  "_demo",
  ".demo",
  "@eliware/" + "a".repeat(207),
])("rejects the invalid npm publication name %s", (name) =>
  expect(() => readNpmPublicationName({ name, private: false })).toThrow("invalid for publication"),
);
