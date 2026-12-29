import localTestCommandFailure from "./failure.mjs";

export default function runLocalTestCommand(execFileSync, check, timeoutMs) {
  const [executable, args] = check[1];
  try {
    execFileSync(executable, args, { stdio: "pipe", timeout: timeoutMs });
    return { result: { passed: true }, failure: null };
  } catch (error) {
    return {
      result: { passed: false },
      failure: localTestCommandFailure(error),
    };
  }
}
