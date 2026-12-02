import failureMessage from "../../../../output/errors/failure-message.mjs";

export default function localTestCommandFailure(error) {
  return failureMessage("test", error, `${error.stdout ?? ""}\n${error.stderr ?? ""}`);
}
