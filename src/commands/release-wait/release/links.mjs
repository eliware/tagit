export default function releaseLinks(run, requiredJobs, publishJobs) {
  return [
    ["Workflow", run.url],
    ...requiredJobs.map((job) => [job.name, job.url]),
    ...publishJobs.map((job) => [job.name, job.url]),
  ].filter(([, url]) => url);
}
