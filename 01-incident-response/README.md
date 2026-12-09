# 01 | Digital Forensics & Incident Response (DFIR)

## Featured Investigation: Suspected DPRK / Lazarus Group USB Media Analysis
* **Scenario:** Forensic imaging and artifact examination of seized removable USB media (`NK-Hacker-USB2.E01`) conducted under a simulated `18 U.S.C. § 1030` search warrant targeting suspected DPRK Reconnaissance General Bureau (RGB) / Lazarus Group operations.
* **Tools & Methodology:** Write-blocked physical acquisition and MD5/SHA-1 hash verification in **Exterro FTK Imager**, keyword indexing and deleted/recovered artifact examination in **Autopsy**, foreign-language document translation (Korean $\rightarrow$ English), **MITRE ATT&CK** timeline mapping, and **NIST CSF 2.0** remediation planning.

### Folder Contents
* **[Incident Investigation Report (`incident-investigation-report.md`)](./incident-investigation-report.md)** — Full BLUF executive summary, chain-of-custody verification log, reconstructed attack timeline, technical artifact breakdown, and prioritized containment/hardening controls.
* **[Indicators of Compromise (`iocs.csv`)](./iocs.csv)** — Machine-readable CSV containing raw and defanged IPs, target CIDRs, recovered file artifacts, cryptographic evidence hashes, and MITRE ATT&CK technique IDs.
