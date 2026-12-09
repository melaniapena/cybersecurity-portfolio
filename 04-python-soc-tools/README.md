# 04 | Standalone Python SOC & Triage Tools

## Offline IoC Extractor & Defanger (`ioc_defanger.py`)
* **Overview:** A lightweight, standalone Python 3 command-line utility designed to accelerate Tier-1 SOC alert triage and threat intelligence sharing without relying on external libraries or database backends.
* **Key Capabilities:**
  * Extracts and deduplicates **URLs**, **IPv4 addresses** (validated via Python's `ipaddress` module), **domains**, and **MD5 / SHA-1 / SHA-256** file hashes from unstructured logs, `.eml` files, or incident notes.
  * Automatically **defangs** network observables (`http://` $\rightarrow$ `hxxp://`, `.` $\rightarrow$ `[.]`) to prevent accidental clicks during analyst handoffs.
  * Exports clean, SIEM-ready **CSV** or **JSON** files.

### Quick Start
```bash
# Extract IoCs from the included sample alert into a CSV file
python3 ioc_defanger.py -i sample_alert.txt -o extracted_iocs.csv

# Export extracted IoCs as formatted JSON
python3 ioc_defanger.py -i sample_alert.txt -o extracted_iocs.json --format json
