export default function buildReleaseRunLinkWorkflows(tag, publication) {
  return [
    {
      branch: "main",
      profile: "main CI",
      workflowPath: ".github/workflows/ci.yaml",
    },
    ...publication.workflows.map((workflow) => ({
      ...workflow,
      branch: tag,
      profile: `tag ${workflow.profile}`,
    })),
  ];
}
