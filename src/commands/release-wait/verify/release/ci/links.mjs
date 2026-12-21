import releaseLinks from "../../../release/links.mjs";

export default function reportReleaseCiLinks(log, repo, tag, run, requiredJobs) {
  const links = releaseLinks(run, requiredJobs, []);
  log.info(`Release CI verified for ${repo}@${tag}:`);
  links.forEach(([label, url]) => log.info(`${label}: [${url}](${url})`));
}
