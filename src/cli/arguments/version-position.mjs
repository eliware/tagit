export default function validateVersionPosition(argv, command) {
  const valueIndexes = new Set();
  for (let index = command ? 1 : 0; index < argv.length; index += 1) {
    if (argv[index] !== "--version") continue;
    index += 1;
    if (!argv[index] && !command && argv.length === 1) continue;
    if (!argv[index] || argv[index].startsWith("-"))
      throw new Error("A value is required after --version.");
    if (!command) throw new Error("The version query does not accept a value.");
    valueIndexes.add(index);
  }
  return argv.filter((_argument, index) => !valueIndexes.has(index));
}
