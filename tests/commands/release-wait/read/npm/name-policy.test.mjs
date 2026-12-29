import validateNpmPublicationName from "../../../../../src/commands/release-wait/read/npm/name-policy.mjs";

test.each(["demo", "@eliware/demo", "@eliware/.private", "demo_1", "demo.name"])(
  "accepts %s",
  (name) => expect(validateNpmPublicationName(name, false)).toBe(name),
);

test.each([
  "not valid",
  "@/bad",
  "@_eliware/demo",
  "@.eliware/demo",
  "@eliware/..",
  "Demo",
  "_demo",
  ".demo",
])("rejects %s", (name) =>
  expect(() => validateNpmPublicationName(name, false)).toThrow("invalid for publication"),
);
