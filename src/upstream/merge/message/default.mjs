import enforceMergeMessagePolicy from "./policy.mjs";

export default function createDefaultMergeMessage(now) {
  const timestamp = (now ?? new Date()).toISOString().replace("T", " ").slice(0, 19);
  enforceMergeMessagePolicy(timestamp);
  return timestamp;
}
