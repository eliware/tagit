import parseOptions from "../../arguments/parse/options.mjs";
import handleCliError from "../handle-cli-error.mjs";
import formatParseError from "../format-parse-error.mjs";

export default function parseCliOptions({ log, exit }, argv) {
  try {
    return parseOptions(argv);
  } catch (error) {
    handleCliError(error, { log, exit, format: formatParseError });
  }
}
