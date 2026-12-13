# Error output

tagit redacts recognized credentials in displayed errors. tagit limits long error output and marks missing output.

The [output formatting tests](../tests/output/errors/format-output.test.mjs) cover output limits. The [redaction tests](../tests/output/redaction/redact-secrets.test.mjs) cover credential removal.
