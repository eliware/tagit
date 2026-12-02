import enforceMergeMessagePolicy from "./policy.mjs";

export default function mergeMessage(args) {
  const message = args.join(" ");
  enforceMergeMessagePolicy(message);
  return message;
}
