import classifyNpmViewResult from "../../../../../../src/registries/npm/error/view/result/classifier.mjs";

test("classifies a successful npm response", () => {
  expect(classifyNpmViewResult({ output: '"1.0.0"', version: "1.0.0" })).toEqual({
    type: "result",
    exists: true,
  });
});

test("reports a missing version from a successful npm response", () => {
  expect(classifyNpmViewResult({ output: '"1.1.0"', version: "1.0.0" })).toEqual({
    type: "result",
    exists: false,
  });
});
