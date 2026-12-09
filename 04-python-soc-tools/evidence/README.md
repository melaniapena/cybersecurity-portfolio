# Python SOC Tools — Evidence Documentation


[← Back to Project Overview](../README.md) | [Portfolio Home](../../README.md)

---

## Evidence Overview

This directory contains supporting execution screenshots
documenting manual functionality testing of the Python
observable extraction and defanging utility.

The screenshots demonstrate command-line validation,
CSV and JSON export functionality, and error handling.

Detailed testing procedures, observed results, and
limitations are documented in the
[Functionality Testing Report](../testing-report.md).

Personal system identifiers have been redacted for privacy.

## Evidence Index

| ID | Evidence | Description |
|---|---|---|
| E01 | [CLI Validation](./01-cli-validation.png) | Python version verification, syntax validation, and command-line help |
| E02 | [CSV Export](./02-csv-export.png) | Successful extraction of eight unique observables and structured CSV output |
| E03 | [JSON Export](./03-json-export.png) | Successful extraction and structured JSON output |
| E04 | [Error Handling](./04-error-handling.png) | Missing input, overwrite protection, empty input, and extension validation |

## E01 — Command-Line Interface Validation

![CLI Validation](./01-cli-validation.png)

Demonstrates successful Python environment verification,
syntax validation, and availability of the utility's
command-line arguments.

## E02 — CSV Export Validation

![CSV Export](./02-csv-export.png)

Demonstrates successful extraction of eight unique
cybersecurity observables, deduplication, defanging,
IPv4 validation, and structured CSV export.

## E03 — JSON Export Validation

![JSON Export](./03-json-export.png)

Demonstrates successful generation of machine-readable
JSON output containing eight unique observable records.

## E04 — Error Handling Validation

![Error Handling](./04-error-handling.png)

Demonstrates graceful handling of four invalid
execution scenarios:

* Missing input file.
* Existing output file.
* Empty input file.
* Incorrect output file extension.

## Evidence Handling & Privacy

Screenshots were captured during actual local execution
of the utility using simulated investigation data.

Personal system identifiers have been redacted, and
unnecessary screen space has been cropped for privacy
and readability. Commands and test results have been
preserved.

## Related Documentation

* [Project Overview](../README.md)
* [Functionality Testing Report](../testing-report.md)
* [Simulated SOC Alert](../sample_alert.txt)
* [Generated CSV Output](../examples/sample_output.csv)
* [Generated JSON Output](../examples/sample_output.json)
