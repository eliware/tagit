import verify from "../../../../src/validation/ci/verify/completed-run.mjs";
import { jest } from "@jest/globals";
test.each(["success", "skipped", "neutral", "failure"])(
  "checks required test conclusion %s",
  (conclusion) => {
    const exec = () =>
      JSON.stringify({
        status: "completed",
        conclusion: "success",
        headSha: "abc",
        jobs: [{ name: "test", status: "completed", conclusion }],
      });
    expect(Boolean(verify(exec, { info: jest.fn() }, { databaseId: 1 }, "abc"))).toBe(
      conclusion === "success",
    );
  },
);
