import normalizeGhcrVersionsResponse from "../../../../src/registries/ghcr/parse/normalize-versions-response.mjs";

test("parses an array response and flattens paginated responses", () => {
  const image = { name: "image" };
  expect(normalizeGhcrVersionsResponse(JSON.stringify([[image], []]))).toEqual([image]);
  expect(normalizeGhcrVersionsResponse(JSON.stringify([image]))).toEqual([image]);
});
