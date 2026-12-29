function compareComponents(left, right) {
  const lengthDifference = left.length - right.length;
  if (lengthDifference !== 0) return lengthDifference;
  if (left === right) return 0;
  return left > right ? 1 : -1;
}

export default function compareVersions(left, right) {
  const leftParts = left.replace(/^v/, "").split(".");
  const rightParts = right.replace(/^v/, "").split(".");
  const componentCount = Math.max(leftParts.length, rightParts.length);
  for (let index = 0; index < componentCount; index += 1) {
    const difference = compareComponents(leftParts[index] ?? "0", rightParts[index] ?? "0");
    if (difference !== 0) return difference;
  }
  return 0;
}
