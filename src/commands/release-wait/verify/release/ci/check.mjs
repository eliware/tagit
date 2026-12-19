import verifyReleaseCi from "../ci.mjs";
import reportReleaseCiLinks from "./links.mjs";

export default async function checkReleaseCi({ poll, common, log, repo, tag }) {
  const run = await poll({
    ...common,
    workflowPath: ".github/workflows/ci.yaml",
    workflowLabel: "CI",
  });
  const jobs = verifyReleaseCi(run);
  reportReleaseCiLinks(log, repo, tag, run, jobs);
}
