export default function ciFailureMessage(error) {
  if (!error) return null;
  return `BLOCKED: GitHub CI check failed or did not complete. ${error.message}\nAction: provide a successful CI test job for the exact commit.`;
}
