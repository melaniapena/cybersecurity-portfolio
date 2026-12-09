# Digital Forensics & Incident Investigation Report: Suspected DPRK / Lazarus Group USB Media Analysis


[← Back to Project Overview](./README.md) | [Portfolio Home](../README.md)

---

> **Disclaimer:** *This case study is based on a simulated forensic investigation and legal search-warrant exercise conducted for academic and professional skill development. All victim organizations, IP ranges, and evidentiary artifacts reflect controlled training scenario data.*

---


## 1. Executive Summary (BLUF)

**Bottom Line Up Front:** Forensic examination of a USB media image (`NK-Hacker-USB2.E01`) within a simulated DPRK / Lazarus Group investigation identified three primary categories of intelligence: financial sector targeting, retaliatory cyber operations, and suspected encrypted relay infrastructure. The recovered artifacts provide insight into documented threat actor objectives, potential attack methodologies, and associated security risks.
Following simulated judicial authorization under a Computer Fraud and Abuse Act (`18 U.S.C. § 1030`) search-warrant exercise involving suspected Democratic People's Republic of Korea (DPRK) Reconnaissance General Bureau (RGB) operative **Park Jin Hyok**, forensic evidence was examined using **FTK Imager** and **Autopsy**.

The examination identified three primary intelligence clusters:
1. **Financial Institution Reconnaissance & ATM Cash-Out Planning:** Recovered targeting records described compromised administrative credentials, phishing-related backdoors, and planned ATM cash-out operations involving four financial institutions and six ATM networks.
2. **Retaliatory Intrusion & Extortion Operations (`Operation Retaliation`):** A recovered Korean-language operational brief attributed within the scenario to **Lazarus Group** described spear-phishing, the reported exfiltration of 500 GB of data, ransomware deployment, and the planned public release of sensitive information.
3. **Suspected Command-and-Control (C2) Relay Infrastructure:** Recovered OpenVPN client configurations identified encrypted communication settings (`AES-256-CBC`) and two configured remote endpoints (`203.0.113.10` and `185.255.255.1`). Geographic associations were provided within the simulated scenario and were not independently verified.

### Analytical Assessment
The recovered artifacts suggest a combination of financial motivation, retaliatory objectives, and network obfuscation techniques within the training scenario. However, the presence of operational documentation and VPN configurations does not independently confirm successful attack execution, active C2 communications, or real-world threat actor attribution.
The findings support further investigation and defensive recommendations focused on credential security, network segmentation, endpoint monitoring, and unauthorized encrypted communications.

---

## 2. Evidence Acquisition & Forensic Integrity
To preserve evidentiary admissibility and prevent media alteration, the physical USB device was imaged using a write-blocking workflow in **Exterro FTK Imager v4.7.3.81** and verified via dual cryptographic hashing before analysis in **Autopsy**.

| Evidence Field | Recorded Value |
| :--- | :--- |
| **Evidence / Image ID** | `NK-Hacker-USB2.E01` (Physical Source) |
| **Device Model & Interface** | USB Disk USB Device (`Interface: USB`, `Removable: True`) |
| **Hardware Serial Number** | `000ecc5300089167` |
| **Drive Geometry & Capacity** | `120 MB` (`245,760` sectors; `512` bytes/sector) |
| **Acquisition Window (UTC)** | `2025-09-14 15:26:45` to `15:26:54` |
| **Verification Window (UTC)** | `2025-09-14 15:26:54` to `15:26:55` |
| **Computed & Verified MD5** | `937a6a4e0d409751be0cf92c1e341711` (Match Verified) |
| **Computed & Verified SHA-1** | `575c1097f1d1b24ece5a25a0f42e0fde27565749` (Match Verified) |

---


## 3. Reconstructed Threat Timeline

Cross-referencing recovered spreadsheet records (`bank_list`) and translated Korean-language operational documentation (`sony_hack_notes.pdf`) produced the following chronological reconstruction of reported and planned threat activity within the simulated investigation.
| Timestamp | Campaign / Target | Documented Activity | Artifact Source | Evidentiary Status |
| :--- | :--- | :--- | :--- | :--- |
| `2023-06-10 09:12:55` | **MetroBank** (`203.0.113.0/24`) | Reported phishing-delivered backdoor and administrative credential compromise involving the Cirrus ATM network. | `bank_list` | Documented claim |
| `2023-09-01` | **Media / Enterprise Target** | Reported spear-phishing campaign targeting executive leadership and internal server credentials. | `sony_hack_notes.pdf` | Documented claim |
| `2023-09-15` | **Media / Enterprise Target** | Reported exfiltration of 500 GB of sensitive organizational data. | `sony_hack_notes.pdf` | Unverified operational claim |
| `2023-09-20` | **Media / Enterprise Target** | Reported ransomware deployment targeting critical servers. | `sony_hack_notes.pdf` | Unverified operational claim |
| `2023-09-25` | **Media / Enterprise Target** | Documented staging of sensitive internal files, including `confidential.docx`, for public release. | `sony_hack_notes.pdf` | Documented activity |
| `2023-10-05` | **Operation Retaliation** | Operational review describing encrypted data transfer through proxy address `192.168.1.100`. | `sony_hack_notes.pdf` | Recovered documentation |
| `Planned (2024)` | **Global Credit Union** (`198.51.100.0/24`) | Proposed ATM cash-out operation targeting the PLUS ATM network. | `bank_list` | Planned activity |

### Timeline Limitations
The dates and activities above were derived from recovered artifacts within the simulated investigation. They represent documented claims, reported operations, and potential future activities rather than independently verified attack execution.
Additional evidence, including authentication logs, endpoint telemetry, network captures, and victim-side forensic artifacts, would be necessary to corroborate the reported compromises and establish a confirmed incident timeline.

---

## 4. Technical Artifact Analysis


### A. Financial Sector Reconnaissance & ATM Targeting (`bank_list`)
Keyword indexing and string extraction in Autopsy identified structured targeting records involving four financial institutions and six interbank ATM networks (`Cirrus`, `PLUS`, `Accel`, `STAR`, `Pulse`, and `NYCE`).
* **First Global Bank (`192.168.10.0/24`):** Listed in recovered records in association with reconnaissance targeting the STAR ATM network.
* **MetroBank (`203.0.113.0/24`):** Recovered records describe a phishing-delivered backdoor and administrative credential compromise dated `2023-06-10 09:12:55`, involving the Cirrus ATM network.
* **Global Credit Union (`198.51.100.0/24`):** Identified as a proposed target for a coordinated ATM cash-out operation involving the PLUS ATM network.
* **National Savings (`192.0.2.0/24`):** Listed in recovered targeting records in association with the Accel ATM network.
**Analytical Assessment:** The recovered records suggest financial sector reconnaissance, credential targeting, and potential financial theft objectives. However, the artifacts alone do not independently confirm successful network compromise, unauthorized ATM transactions, or financial losses.


#### Supporting Evidence

![Financial Institution Reconnaissance](./evidence/01-bank-list-reconnaissance.png)

*Figure 1. Recovered strings from the bank_list artifact identifying financial institution targeting records, private network ranges, and ATM network associations.*

![Financial Sector Threat Analysis](./evidence/02-bank-list-threat-analysis.png)

*Figure 2. Recovered records describing phishing-related backdoor activity, compromised administrative credentials, and planned ATM cash-out operations within the simulated investigation.*


### B. Operational Documentation & Foreign-Language Translation (`sony_hack_notes.pdf`)
Autopsy keyword searches surfaced a Korean-language PDF document titled *"소니 해킹 노트 – 작전 보복"* (*Sony Hacking Note – Operation Retaliation*, dated October 5, 2023):
* **Attribution & Motive:** The recovered operational document attributes the described activities to Lazarus Group under Reconnaissance General Bureau (RGB) directives. The document suggests retaliatory, financial, and coercive objectives within the simulated scenario. This attribution is based on the recovered documentation and was not independently corroborated through external threat intelligence or additional forensic evidence.
* **Exfiltration Staging:** The recovered document identifies `confidential.docx` as a high-priority leak artifact and describes the proposed transfer of sensitive archives through an encrypted communication channel using proxy address `192.168.1.100`. This address falls within the RFC 1918 private IPv4 address space and cannot independently establish the location of an external relay server or confirm successful data exfiltration.



#### Supporting Evidence

![Recovered Korean Operational Document](./evidence/03-recovered-operational-document.png)

*Figure 3. Recovered Korean-language operational brief dated October 5, 2023, describing a simulated retaliatory cyber campaign attributed to Lazarus Group.*

![Operational Document Translation](./evidence/04-operational-document-translation.png)

*Figure 4. Machine-assisted Korean-to-English translation using Google Translate to support intelligence analysis and timeline reconstruction.*

**Translation Limitations:** Machine-generated translations may contain linguistic or contextual inaccuracies. The translated content was used to support preliminary intelligence analysis rather than as an independently certified translation.


### C. Network Obfuscation & VPN Relay Configuration (`vpn_config.txt`)

Examination of `vpn_config.txt` revealed an OpenVPN client profile containing encrypted communication settings and configured remote endpoints. These settings suggest potential network obfuscation and tunneling capabilities within the simulated investigation.
* **Cryptographic & Protocol Profile:** UDP transport (`proto udp`) on port `1194`, utilizing the `AES-256-CBC` cipher, `SHA256` HMAC authentication, and username/password authentication (`auth-user-pass`).
* **Connection Configuration:** The `resolv-retry infinite` setting indicates that the client is configured to continue retrying hostname resolution when necessary.
* **Configured Remote Endpoints:**
  * `203.0.113.10:1194` — Associated with China within the simulated scenario. This address belongs to the TEST-NET-3 documentation range and does not represent verified operational infrastructure.
  * `185.255.255.1:1194` — Associated with Russia within the simulated scenario. Geographic location, ownership, and malicious activity were not independently verified.
**Analytical Assessment:** The recovered configuration demonstrates potential encrypted tunneling capabilities. However, the presence of a VPN configuration alone does not confirm active command-and-control (C2) communications, successful connections, or data exfiltration.


#### Supporting Evidence

![Recovered OpenVPN Configuration](./evidence/05-vpn-configuration.png)

*Figure 5. Recovered OpenVPN client configuration displaying encrypted tunneling settings and remote endpoints explicitly identified as fictional within the academic training scenario.*


---


### D. Network Observable Classification & Attribution Limitations

The following network observables were identified within the simulated investigative artifacts:

| Network Observable | Classification | Analytical Significance |
| :--- | :--- | :--- |
| `203.0.113.10` | TEST-NET-3 | Documentation address used in the simulated VPN configuration |
| `203.0.113.0/24` | TEST-NET-3 | Simulated financial institution network |
| `198.51.100.0/24` | TEST-NET-2 | Simulated financial institution network |
| `192.0.2.0/24` | TEST-NET-1 | Simulated financial institution network |
| `192.168.1.100` | RFC 1918 Private IP | Documented proxy address within the training scenario |
| `192.168.10.0/24` | RFC 1918 Private Network | Simulated internal financial institution network |
| `185.255.255.1` | Public IPv4 Address | Configured VPN endpoint; attribution and malicious activity unverified |

Documentation address ranges are reserved under RFC 5737, while private IPv4 address ranges are defined under RFC 1918.

These observables should be interpreted within the context of the academic investigation and should not be treated as independently validated malicious infrastructure or imported directly into production security blocklists.

**Technical References:**

* [RFC 1918 — Address Allocation for Private Internets](https://www.rfc-editor.org/rfc/rfc1918)
* [RFC 5737 — IPv4 Address Blocks Reserved for Documentation](https://www.rfc-editor.org/rfc/rfc5737)




### E. MITRE ATT&CK Technique Mapping

The following MITRE ATT&CK techniques were identified through analysis of recovered artifacts and documented threat behaviors within the simulated investigation.

These mappings represent reported, suspected, or planned adversarial behaviors rather than independently confirmed attack execution.

| Technique ID | Technique Name | Supporting Evidence | Analytical Confidence |
| :--- | :--- | :--- | :--- |
| [T1566](https://attack.mitre.org/techniques/T1566/) | Phishing | Recovered records describe phishing campaigns targeting financial institutions and enterprise personnel. | High |
| [T1078](https://attack.mitre.org/techniques/T1078/) | Valid Accounts | Recovered documentation describes compromised administrative credentials and potential unauthorized account access. | Moderate |
| [T1041](https://attack.mitre.org/techniques/T1041/) | Exfiltration Over C2 Channel | Operational documentation reports 500 GB of data exfiltration. However, the use of an established C2 channel was not independently verified. | Low / Conditional |
| [T1486](https://attack.mitre.org/techniques/T1486/) | Data Encrypted for Impact | The recovered operational brief describes ransomware deployment targeting critical servers. | High |
| [T1090](https://attack.mitre.org/techniques/T1090/) | Proxy | Recovered documentation describes proxy-based communications and potential network obfuscation. | Moderate |
| [T1657](https://attack.mitre.org/techniques/T1657/) | Financial Theft | Financial institution targeting records describe planned ATM cash-out operations. | High |

#### Analytical Confidence Methodology

* **High:** The described behavior closely aligns with the technique definition and is explicitly documented in a recovered artifact.
* **Moderate:** The available evidence supports a reasonable technique mapping, but additional operational details are required.
* **Low / Conditional:** The technique is plausible, but essential supporting evidence is missing.

Confidence ratings reflect the strength of the technique mapping, not confirmation that the described attack occurred.

#### Mapping Limitations

Specific phishing sub-techniques were not assigned because the available documentation does not sufficiently establish whether malicious attachments or links were used.

Exfiltration Over Web Service (T1567) was excluded because the recovered artifacts do not identify a specific web service used for data exfiltration.

Additional endpoint telemetry, authentication logs, network traffic captures, and victim-side forensic evidence would be required to validate the execution of these techniques.

**Reference:** [MITRE ATT&CK Enterprise Matrix](https://attack.mitre.org/matrices/enterprise/)

---

## 5. Prioritized Defensive & Remediation Recommendations (NIST CSF 2.0)

### Immediate Containment (`0–24 Hours` | `RESPOND` / `PROTECT`)
1. **Network & Perimeter Security:** Monitor for unauthorized VPN connections, unexpected encrypted tunnels, and suspicious proxy communications. Validate network observables against internal telemetry and trusted threat intelligence before implementing targeted blocking or host isolation. Documentation and private IP addresses identified in this exercise should not be treated as confirmed malicious infrastructure.
2. **Privileged Credential Reset:** Enforce immediate password resets and revoke active session tokens for all administrative accounts at affected financial institutions (specifically **MetroBank**), mandating phishing-resistant FIDO2/WebAuthn MFA (`PR.AA-01`).
3. **Endpoint Sweep & Backdoor Eradication:** Hunt across email gateways and endpoints for phishing payloads delivered on or around `2023-06-10` and `2023-09-01`, isolating hosts exhibiting unauthorized persistence or anomalous archival activity (`DE.CM-09`).

### Long-Term Hardening (`1–30 Days` | `PROTECT` / `DETECT` / `RECOVER`)
1. **ATM & Payment Network Segmentation:** Enforce strict micro-segmentation between corporate email/user workstations and interbank ATM switch environments (`STAR`, `Cirrus`, `PLUS`, `Accel`, `Pulse`, `NYCE`) to prevent lateral movement (`PR.IR-01`).
2. **Data Loss Prevention (DLP) & Egress Monitoring:** Deploy behavioral alerting for large outbound archive transfers (`>10 GB`) and unauthorized encrypted tunnels/OpenVPN client execution on enterprise endpoints (`DE.AE-02`).
3. **Immutable Offline Backups:** Maintain air-gapped, immutable backups of critical production servers and intellectual property to neutralize ransomware extortion leverage (`RC.RP-01`).
