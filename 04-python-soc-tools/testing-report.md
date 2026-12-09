
# Functionality Testing & Validation Report


[← Back to Project Overview](./README.md) | [Portfolio Home](../README.md)

---

## Testing Overview

The Offline IoC Extractor & Defanger underwent manual
functionality testing to evaluate observable extraction
accuracy, structured data export, input validation,
and defensive programming safeguards.

## Testing Environment

| Component | Details |
|---|---|
| Test Date | December 9, 2026 |
| Operating System | macOS |
| Python Version | 3.9.6 |
| Execution Environment | Terminal |
| Testing Method | Manual functional testing |
| Input Dataset | Simulated SOC security alert |
| External Dependencies | None |

## Executive Summary

All 14 manual validation checks passed successfully.
The utility extracted eight unique cybersecurity
observables from the simulated SOC alert and generated
structured CSV and JSON output files.

The utility also demonstrated successful deduplication,
IPv4 validation, network observable defanging, hash
preservation, and graceful handling of the tested
invalid input and output conditions.

## Functional Test Results

| ID | Test Case | Expected Result | Status |
|---|---|---|---|
| T01 | Python environment | Python version displayed | PASS |
| T02 | Syntax validation | No syntax errors | PASS |
| T03 | Command-line help | Available arguments displayed | PASS |
| T04 | CSV export | Structured CSV generated | PASS |
| T05 | JSON export | Structured JSON generated | PASS |
| T06 | Observable extraction | Eight unique records | PASS |
| T07 | Deduplication | Repeated observables excluded | PASS |
| T08 | IPv4 validation | Invalid IPv4 address excluded | PASS |
| T09 | Defanging | Network observables defanged | PASS |
| T10 | Hash preservation | Sample hash values unchanged | PASS |
| T11 | Missing input | Descriptive error displayed | PASS |
| T12 | Overwrite protection | Existing output rejected | PASS |
| T13 | Empty input | Descriptive error displayed | PASS |
| T14 | Extension validation | Incorrect extension rejected | PASS |

## Extraction Results

| Observable Type | Extracted Count |
|---|---:|
| URL | 1 |
| IPv4 Address | 2 |
| Domain | 2 |
| MD5 | 1 |
| SHA-1 | 1 |
| SHA-256 | 1 |
| **Total** | **8** |

## Error Handling Validation

The following error scenarios were tested:

### Missing Input File

The utility rejected a nonexistent input file and
displayed a descriptive error message.

### Existing Output File

The utility rejected an attempt to export results
to an existing output filename.

### Empty Input File

The utility identified and rejected an empty input
file rather than proceeding with extraction.

### Incorrect Output Extension

The utility rejected an output filename whose
extension did not match the selected JSON format.

All four scenarios produced the expected error
messages without displaying an unhandled traceback.

## Generated Artifacts

* [Simulated SOC Alert](./sample_alert.txt)
* [CSV Output](./examples/sample_output.csv)
* [JSON Output](./examples/sample_output.json)

## Output Integrity & Consistency Validation

The generated CSV and JSON files were independently
parsed and compared to verify structured data
consistency across both export formats.

Validation confirmed:

* Eight unique observable records in each file.
* Identical record values across both output formats.
* Consistent field names and observable classifications.
* No duplicate observable records.
* Successful exclusion of the intentionally invalid IPv4 address.
* Correct defanging of network observables.
* Preservation of cryptographic hash values.

Both output formats passed structural and content
validation, demonstrating consistent data export
across the tested formats.


## Supporting Execution Evidence

The following screenshots document actual execution
and manual validation of the utility:

* [E01 — CLI Validation](./evidence/01-cli-validation.png)
* [E02 — CSV Export](./evidence/02-csv-export.png)
* [E03 — JSON Export](./evidence/03-json-export.png)
* [E04 — Error Handling](./evidence/04-error-handling.png)

For detailed evidence descriptions, refer to the
[Execution Evidence Index](./evidence/README.md).

## Testing Metrics

* Total manual validation checks: 14
* Passed checks: 14
* Failed checks: 0
* Observed pass rate: 100%
* Unique observables extracted: 8
* Observable categories supported: 6

## Security Relevance

The utility demonstrates how Python automation can
support SOC triage by reducing repetitive manual
observable extraction and preparing structured
data for subsequent investigation.

Defanging reduces the risk of accidental interaction
with potentially suspicious network destinations,
while input validation and output file protection
support more reliable local processing.

## Testing Limitations

Testing was conducted using a controlled simulated
dataset and a single Python execution environment.

These results do not establish comprehensive
production readiness, performance under large-scale
workloads, compatibility with all operating systems,
or detection accuracy across all possible input formats.

Additional testing could include automated unit tests,
larger datasets, IPv6 support, malformed input,
encoding errors, and integration with security
monitoring platforms.

## Conclusion

The utility successfully met the expected outcomes
of the manual test cases. The results demonstrate
practical application of Python scripting, regular
expressions, structured data processing, defensive
programming, and cybersecurity automation.

Extracted observables remain subject to further
investigation and are not automatically classified
as malicious indicators of compromise.
