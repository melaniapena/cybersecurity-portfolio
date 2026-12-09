
# 04 | Python SOC Tools & Security Automation

[← Back to Cybersecurity Portfolio](../README.md)

---


**Project Category:** Defensive Security Automation  
**Focus Area:** Observable Extraction, Validation, and Defanging  
**Project Type:** Cybersecurity Portfolio Development Project  
**Status:** Completed — Functionally Tested

## Featured Tool: Offline IoC Extractor & Defanger

### Project Overview

This project demonstrates the application of Python programming to defensive cybersecurity operations through the development of a standalone command-line utility designed to support Security Operations Center (SOC) alert triage and cyber threat intelligence processing.
The tool extracts, validates, deduplicates, and defangs common cybersecurity observables from unstructured text, including incident logs, email content, security alerts, and threat intelligence reports.
The utility operates locally using Python's standard library without requiring external packages, API credentials, or database connections.

### Project Objectives

* Automate the extraction of common cybersecurity observables.
* Reduce repetitive manual processing during security alert triage.
* Validate IPv4 addresses before including them in output.
* Deduplicate extracted observables.
* Defang network observables for safer intelligence sharing.
* Export structured data for subsequent analysis.

### Core Features

| Feature | Functionality |
| :--- | :--- |
| URL Extraction | Identifies HTTP, HTTPS, and FTP URLs |
| IPv4 Extraction | Identifies and validates IPv4 addresses |
| Domain Extraction | Identifies domain names matching supported patterns |
| Hash Extraction | Identifies strings matching MD5, SHA-1, and SHA-256 formats |
| Deduplication | Removes repeated observable records |
| Defanging | Converts network observables into less readily clickable representations |
| CSV Export | Produces structured tabular output |
| JSON Export | Produces structured machine-readable output |
| Offline Processing | Processes local text files without external network requests |

### Tools & Technologies

| Technology | Application |
| :--- | :--- |
| Python 3 | Core programming language |
| `re` | Regular expression-based observable extraction |
| `ipaddress` | IPv4 address validation |
| `argparse` | Command-line argument processing |
| `csv` | Structured CSV export |
| `json` | Structured JSON export |
| `pathlib` | File path and input/output management |
| `typing` | Type annotations and code readability |

### Requirements

* Python 3.8 or later recommended.
* Terminal or command-line environment.
* No third-party Python packages required.

### Quick Start

Navigate to the project directory:

```bash
cd 04-python-soc-tools
```

Extract observables from the included sample alert and export them as CSV:

```bash
python3 ioc_defanger.py -i sample_alert.txt -o extracted_iocs.csv
```

Export observables as JSON:

```bash
python3 ioc_defanger.py -i sample_alert.txt -o extracted_iocs.json --format json
```

Display available command-line options:

```bash
python3 ioc_defanger.py --help
```

### Defanging Examples

| Observable Type | Original Value | Defanged Value |
| :--- | :--- | :--- |
| IPv4 Address | `203.0.113.45` | `203[.]0[.]113[.]45` |
| Domain | `example.com` | `example[.]com` |
| URL | `https://example.com/login` | `hxxps://example[.]com/login` |

Cryptographic hash values remain unchanged because they do not function as network destinations.

### Project Files

| File | Description |
| :--- | :--- |
| [ioc_defanger.py](./ioc_defanger.py) | Python observable extraction and defanging utility |
| [sample_alert.txt](./sample_alert.txt) | Sample security alert used to demonstrate tool functionality |
| [examples/](./examples/) | Sample execution documentation and reproducibility instructions |

### Potential SOC Applications

* Preliminary security alert triage.
* Phishing investigation support.
* Threat intelligence report processing.
* Observable extraction from incident notes.
* Preparation of structured data for additional analysis.
* Safer sharing of network observables between analysts.

### Skills Demonstrated

* Python programming
* Cybersecurity automation
* Regular expressions
* Command-line interface development
* Input validation
* File handling
* Data extraction and transformation
* CSV and JSON serialization
* Threat intelligence processing
* Defensive cybersecurity tool development

### Error Handling & Data Protection

The utility includes defensive programming measures designed to improve reliability and protect investigation data.

* Input file existence validation.
* Empty and whitespace-only input detection.
* UTF-8 encoding validation.
* Output directory validation.
* Output format and file extension consistency checks.
* Protection against accidental input and output file overwriting.
* Descriptive command-line error messages.
* Standard process exit codes for successful and unsuccessful execution.

Existing output files are not automatically overwritten. Users must specify a new output filename or manually remove an existing export before repeating an extraction.
These safeguards are designed to support reliable local processing of cybersecurity investigation data.

## Testing & Validation

The utility was manually tested in a macOS environment
using Python 3.9.6 and a simulated SOC security alert.

| Metric | Result |
|---|---|
| Manual Validation Checks | 14 |
| Passed Checks | 14 |
| Failed Checks | 0 |
| Observed Pass Rate | 100% |
| Unique Observables Extracted | 8 |
| Output Formats Validated | CSV and JSON |

### Supporting Documentation

* [Functionality Testing & Validation Report](./testing-report.md)
* [Sample Input](./sample_alert.txt)
* [Generated CSV Output](./examples/sample_output.csv)
* [Generated JSON Output](./examples/sample_output.json)
* [Execution Evidence & Screenshots](./evidence/README.md)

Results reflect controlled manual testing and do not
represent exhaustive production-level validation.

### Scope & Limitations

This utility is designed as an educational and defensive cybersecurity project rather than a production-grade threat intelligence platform.
The extracted values represent potential cybersecurity observables and are not automatically classified as malicious indicators of compromise.
Regular expression-based extraction may produce false positives or omit certain observable formats. Domain extraction is limited to supported patterns.
The utility does not perform live DNS resolution, reputation lookups, malware analysis, or independent threat verification.
Output files contain both original and defanged observable values. Analysts should exercise caution when handling the original values.
Additional validation and testing would be required before integration into production SOC or SIEM environments.


## Project Outcomes & Demonstrated Competencies

This project demonstrates the practical application of
Python programming to defensive cybersecurity operations
and security automation.

### Technical Competencies

* Python scripting and security automation.
* Regular expression-based observable extraction.
* IPv4 address validation.
* Observable normalization and deduplication.
* Network observable defanging.
* Structured CSV and JSON data processing.
* Command-line interface development.
* Defensive programming and exception handling.
* Input validation and output file protection.
* Manual functionality testing and documentation.

### Cybersecurity Applications

* Security Operations Center (SOC) triage.
* Cyber threat intelligence processing.
* Incident response support.
* Security alert analysis.
* Observable preparation for further investigation.

### Validated Results

* 14 of 14 manual validation checks passed.
* Eight unique observables successfully extracted.
* Six observable categories demonstrated.
* Two structured output formats validated.
* Four error handling scenarios successfully tested.
* Four supporting execution screenshots documented.

### Future Enhancements

* Automated unit testing using Python unittest or pytest.
* IPv6 address extraction and validation.
* Support for additional observable formats.
* Large-scale log processing and performance testing.
* Optional STIX 2.1-compatible data export.
* Integration with authorized threat intelligence
  and security monitoring platforms.

