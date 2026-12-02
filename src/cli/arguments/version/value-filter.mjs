export default function removeVersionValue(argv, command) {
  const valueIndexes = new Set();
  for (let index = command ? 1 : 0; index < argv.length; index += 1) {
    if (argv[index] !== "--version") continue;
    valueIndexes.add(index + 1);
    index += 1;
  }
  return argv.filter((_argument, index) => !valueIndexes.has(index));
}
