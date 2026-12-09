
# Structured Data Documentation

[← Back to Cybersecurity Portfolio](./README.md)

---

## Overview

This document describes the structured cybersecurity
data maintained throughout this portfolio, including
investigative indicators, network observables,
threat intelligence profiles, and automated
observable extraction results.

## Dataset Inventory

| Dataset | Format | Purpose |
|---|---|---|
| [Incident Response Indicators](01-incident-response/iocs.csv) | CSV | Investigative indicator documentation |
| [Network Observables](02-network-pcap-analysis/network-iocs.csv) | CSV | Network traffic analysis |
| [Threat Intelligence Profiles](03-threat-intelligence-osint/cti-profiles.csv) | CSV | Threat actor intelligence organization |
| [Python Extraction Results](04-python-soc-tools/examples/sample_output.csv) | CSV | Automated observable extraction |
| [Python Extraction Results](04-python-soc-tools/examples/sample_output.json) | JSON | Structured machine-readable output |

## Data Classification

* **Observable:** A technical artifact identified during
  investigation, intelligence collection, or automated
  extraction.
* **Indicator of Compromise (IOC):** An artifact associated
  with suspected or established compromise, supported by
  appropriate investigative context.
* **Simulated Indicator:** An artifact used within an
  academic, controlled, or demonstration environment.
* **Source-Reported Intelligence:** Information attributed
  to an external intelligence source.

## Analytical Confidence

Where applicable, analytical assessments use the
following confidence levels:

* **High:** Supported by reliable direct evidence or
  strong corroboration.
* **Moderate:** Supported by credible but incomplete
  evidence.
* **Low:** Based on limited or insufficiently
  corroborated information.

## Data Integrity

The following principles guide structured data
documentation throughout this portfolio:

* Preserve original generated outputs.
* Distinguish observed artifacts from analytical
  conclusions.
* Avoid unsupported threat actor attribution.
* Document relevant sources and limitations.
* Identify simulated and documentation-only indicators.
* Defang potentially harmful network observables
  where appropriate.
* Protect sensitive personal and system information.

## Intended Use & Limitations

These datasets are provided for educational,
analytical, and portfolio demonstration purposes.

They are not intended to function as independently
validated operational threat intelligence feeds,
production blocklists, or automated enforcement rules.
