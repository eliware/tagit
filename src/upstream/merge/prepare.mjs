import prepareUpstreamMessage from "./message/prepare.mjs";
import parseUpstreamArguments from "./arguments/parser.mjs";

export default function prepareUpstreamMerge(args, now) {
  const { dryRun, messageArguments } = parseUpstreamArguments(args);
  return { dryRun, message: prepareUpstreamMessage(messageArguments, now) };
}
