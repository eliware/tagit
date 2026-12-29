export default function validateVersionOptionDuplicates(argv) {
  if (argv.filter((argument) => ["--version", "-v"].includes(argument)).length > 1)
    throw new Error("Duplicate option: --version");
}
