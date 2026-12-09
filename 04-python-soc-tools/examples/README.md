
# Sample Execution & Output Files

## Overview

This directory is intended to contain sample outputs generated
by the Offline IoC Extractor & Defanger using the included
simulated SOC security alert.

## Sample Input

[View Simulated SOC Alert](../sample_alert.txt)

The sample input includes:

* HTTP/HTTPS URL observables.
* Valid internal and documentation IPv4 addresses.
* Example domain names.
* MD5, SHA-1, and SHA-256 hash formats.
* Duplicate observables.
* An intentionally invalid IPv4 address.

## Expected Behavior

The utility is expected to:

* Extract eight unique cybersecurity observables.
* Remove duplicate observable records.
* Reject the intentionally invalid IPv4 address.
* Defang network observables.
* Preserve cryptographic hash values.
* Generate structured CSV and JSON output.

## Reproducing the Results

From the `04-python-soc-tools` directory, execute:

```bash
python3 ioc_defanger.py -i sample_alert.txt -o examples/sample_output.csv
```

```bash
python3 ioc_defanger.py -i sample_alert.txt -o examples/sample_output.json --format json
```

Existing output files must be removed or renamed before
repeating these commands.

## Data Safety

All sample investigation data is simulated and intended
for educational and defensive cybersecurity purposes.

Extracted observables are not confirmed malicious indicators.
```
