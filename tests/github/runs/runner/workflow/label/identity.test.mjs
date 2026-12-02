import resolveWorkflowJobName from "../../../../../../src/github/runs/runner/workflow/label/identity.mjs";

test("resolves and normalizes a workflow display name", () => {
  expect(resolveWorkflowJobName("validate", ["    name: 'Validation'"])).toBe("Validation");
});

test("preserves embedded quotes in quoted workflow display names", () => {
  const doubleQuotedName = JSON.stringify('Build "release"');
  expect(resolveWorkflowJobName("test", [`    name: 'O''Reilly "Build"'`])).toBe(
    'O\'Reilly "Build"',
  );
  expect(resolveWorkflowJobName("test", [`    name: ${doubleQuotedName}`])).toBe('Build "release"');
  expect(resolveWorkflowJobName("test", ['    name: Build "release"'])).toBe('Build "release"');
});

test("falls back to the job id when no display name exists", () => {
  expect(resolveWorkflowJobName("validate", ["    runs-on: ubuntu-latest"])).toBe("validate");
});
