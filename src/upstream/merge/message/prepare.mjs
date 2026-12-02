import readMergeMessage from "./reader.mjs";

export default function prepareUpstreamMessage(messageArguments, now) {
  return readMergeMessage(messageArguments, now);
}
