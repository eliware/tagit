export default function formatUpstreamCliError(error) {
  return error?.message ?? String(error);
}
