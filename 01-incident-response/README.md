
# 01 | Digital Forensics & Incident Response (DFIR)

[← Back to Cybersecurity Portfolio](../README.md)

---

**Project Category:** Digital Forensics & Incident Response  
**Focus Area:** Incident Investigation and Evidence Analysis  
**Project Type:** Academic Cybersecurity Investigation  
**Status:** Completed


## Featured Investigation: Simulated DPRK / Lazarus Group USB Media Analysis

### Project Overview

This academic digital forensics investigation examines a forensic image of removable USB media (`NK-Hacker-USB2.E01`) associated with suspected DPRK Reconnaissance General Bureau (RGB) / Lazarus Group activity within a simulated investigative scenario.

The investigation focuses on forensic evidence integrity, recovered artifact analysis, suspected threat activity, and the development of evidence-based security recommendations.

### Investigation Objectives

* Verify the integrity of digital forensic evidence through cryptographic hash analysis.
* Identify and examine relevant files and recovered artifacts.
* Reconstruct suspected threat activity based on available evidence.
* Map documented behaviors to relevant MITRE ATT&CK techniques.
* Develop containment and remediation recommendations using NIST CSF 2.0.

### Tools & Frameworks

| Tool / Framework | Purpose |
| :--- | :--- |
| **Exterro FTK Imager** | Forensic imaging and evidence integrity verification |
| **Autopsy** | File system analysis, keyword searches, and recovered artifact examination |
| **MD5 & SHA-1** | Cryptographic hash verification |
| **MITRE ATT&CK** | Threat behavior classification and technique mapping |
| **NIST CSF 2.0** | Security risk management and remediation planning |
| **Document Translation** | Korean-to-English analysis of recovered documents |

### Folder Contents

* **[Structured Observables & IoC Dataset](./iocs.csv)** — Structured CSV dataset containing network observables, recovered and referenced file artifacts, forensic evidence integrity hashes, associated MITRE ATT&CK techniques, and validation status.

* **Dataset Limitations:** Confidence ratings reflect confidence in the identification of recorded observables, not confirmation of malicious activity. Documentation addresses, private network ranges, and forensic evidence hashes are retained for investigative context and should not be imported directly into production security blocklists.
  
* **[Supporting Forensic Evidence](./evidence/README.md)** — Indexed collection of five investigation screenshots documenting recovered financial targeting records, operational documentation, machine-assisted translation, and VPN configuration analysis.


### Skills Demonstrated

* Digital forensic evidence handling
* Cryptographic hash verification
* File system and artifact analysis
* Incident timeline reconstruction
* Cyber threat intelligence analysis
* MITRE ATT&CK technique mapping
* Technical and executive-level reporting
* Security remediation planning

### Investigation Scope & Limitations

This investigation was completed within a simulated academic environment. Threat actor attribution and operational details are evaluated within the context of the provided scenario and available forensic artifacts.

Recovered documents may indicate suspected or planned activity but do not independently establish that every described operation occurred. Network observables and evidence hashes should not be interpreted as verified real-world malicious indicators without additional validation.

The findings are presented for educational and professional portfolio purposes.
