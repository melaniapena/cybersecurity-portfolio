# Digital Forensics & Incident Investigation Report: Suspected DPRK / Lazarus Group USB Media Analysis

> **Disclaimer:** *This case study is based on a simulated forensic investigation and legal search-warrant exercise conducted for academic and professional skill development. All victim organizations, IP ranges, and evidentiary artifacts reflect controlled training scenario data.*

---

## 1. Executive Summary (BLUF)
Following judicial authorization under a simulated Computer Fraud and Abuse Act (`18 U.S.C. § 1030`) search warrant targeting suspected Democratic People's Republic of Korea (DPRK) Reconnaissance General Bureau (RGB) operative **Park Jin Hyok**, forensic acquisition and examination were performed on seized removable USB media (`NK-Hacker-USB2.E01`). 

Bit-stream imaging via **FTK Imager** and artifact analysis via **Autopsy** recovered three primary intelligence clusters:
1. **Financial Institution Reconnaissance & ATM Cash-Out Planning:** Targeting records detailing compromised administrative credentials, phishing backdoors, and planned ATM cash-out operations against four financial institutions across six ATM networks.
2. **Retaliatory Intrusion & Extortion Operations (`Operation Retaliation`):** A Korean-language operational brief attributed to **Lazarus Group** outlining a four-stage spear-phishing, 500 GB data exfiltration, ransomware deployment, and public leak campaign.
3. **Command-and-Control (C2) Relay Infrastructure:** OpenVPN client configurations routing encrypted (`AES-256-CBC`) traffic through foreign relay servers in China (`203.0.113.10`) and Russia (`185.255.255.1`).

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
Cross-correlating recovered spreadsheet metadata (`bank_list`) and translated Korean-language operational documentation (`sony_hack_notes.pdf`) established the following chronological sequence of threat actor activity:

| Timestamp | Campaign / Target | Activity & Forensic Finding | Artifact Source | MITRE ATT&CK |
| :--- | :--- | :--- | :--- | :--- |
| `2023-06-10 09:12:55` | **MetroBank** (`203.0.113.0/24`) | Backdoor implanted via spear-phishing email; administrative credentials compromised (`Cirrus` ATM network). | `bank_list` | `T1566.001` / `T1078` |
| `2023-09-01` | **Media / Enterprise Target** | Spear-phishing emails distributed to executive leadership to harvest internal server credentials. | `sony_hack_notes.pdf` | `T1566.002` |
| `2023-09-15` | **Media / Enterprise Target** | Exfiltration of `500 GB` of sensitive data, including employee records, unreleased scripts, and financial files. | `sony_hack_notes.pdf` | `T1041` |
| `2023-09-20` | **Media / Enterprise Target** | Ransomware deployed to encrypt critical servers and coerce an operational halt. | `sony_hack_notes.pdf` | `T1486` |
| `2023-09-25` | **Media / Enterprise Target** | Selective staging of sensitive internal files (`confidential.docx`) for public release to maximize reputational damage. | `sony_hack_notes.pdf` | `T1657` / `T1567` |
| `2023-10-05` | **Operation Retaliation** | Operational review documented by Lazarus Group / RGB, designating encrypted data transfer via proxy `192.168.1.100`. | `sony_hack_notes.pdf` | `T1090` |
| `Planned (2024)` | **Global Credit Union** (`198.51.100.0/24`) | Coordinated ATM cash-out operation staged targeting the `PLUS` ATM network. | `bank_list` | `T1657` |

---

## 4. Technical Artifact Analysis

### A. Financial Sector Reconnaissance & ATM Targeting (`bank_list`)
Keyword indexing and string extraction in Autopsy uncovered structured targeting data spanning four financial institutions and six interbank ATM networks (`Cirrus`, `PLUS`, `Accel`, `STAR`, `Pulse`, and `NYCE`):
* **First Global Bank (`192.168.10.0/24`):** Mapped to the **STAR** ATM network for reconnaissance.
* **MetroBank (`203.0.113.0/24`):** Confirmed initial compromise via a phishing-delivered backdoor (`2023-06-10 09:12:55`) and compromised administrative credentials affecting the **Cirrus** ATM network.
* **Global Credit Union (`198.51.100.0/24`):** Targeted on the **PLUS** ATM network for a synchronized ATM cash-out operation.
* **National Savings (`192.0.2.0/24`):** Mapped to the **Accel** ATM network.

### B. Operational Documentation & Foreign-Language Translation (`sony_hack_notes.pdf`)
Autopsy keyword searches surfaced a Korean-language PDF document titled *"소니 해킹 노트 – 작전 보복"* (*Sony Hacking Note – Operation Retaliation*, dated October 5, 2023):
* **Attribution & Motive:** Explicitly links tactical execution by **Lazarus Group** under Reconnaissance General Bureau (RGB) directives to conduct retaliatory cyber intrusions, financial collection, and coercive extortion.
* **Exfiltration Staging:** Identifies `confidential.docx` as a high-priority leak artifact and specifies routing stolen archives over encrypted channels through an external proxy server (`192.168.1.100`).

### C. Network Obfuscation & VPN Relay Configuration (`vpn_config.txt`)
Examination of `vpn_config.txt` revealed an OpenVPN client profile configured for persistent, encrypted C2 and exfiltration tunneling:
* **Cryptographic & Protocol Profile:** UDP transport (`proto udp`) on port `1194` utilizing `AES-256-CBC` cipher encryption, `SHA256` HMAC authentication, and username/password authentication (`auth-user-pass`).
* **Relay Endpoints:** Configured with `resolv-retry infinite` pointing to two primary remote gateways:
  * **China-Based VPN Relay:** `203.0.113.10:1194`
  * **Russia-Based VPN Relay:** `185.255.255.1:1194`

---

## 5. Prioritized Defensive & Remediation Recommendations (NIST CSF 2.0)

### Immediate Containment (`0–24 Hours` | `RESPOND` / `PROTECT`)
1. **Network & Perimeter Blocking:** Block outbound UDP/TCP traffic on port `1194` to unauthorized OpenVPN endpoints (`203.0.113.10`, `185.255.255.1`) and quarantine internal hosts communicating with proxy IP `192.168.1.100`.
2. **Privileged Credential Reset:** Enforce immediate password resets and revoke active session tokens for all administrative accounts at affected financial institutions (specifically **MetroBank**), mandating phishing-resistant FIDO2/WebAuthn MFA (`PR.AA-01`).
3. **Endpoint Sweep & Backdoor Eradication:** Hunt across email gateways and endpoints for phishing payloads delivered on or around `2023-06-10` and `2023-09-01`, isolating hosts exhibiting unauthorized persistence or anomalous archival activity (`DE.CM-09`).

### Long-Term Hardening (`1–30 Days` | `PROTECT` / `DETECT` / `RECOVER`)
1. **ATM & Payment Network Segmentation:** Enforce strict micro-segmentation between corporate email/user workstations and interbank ATM switch environments (`STAR`, `Cirrus`, `PLUS`, `Accel`, `Pulse`, `NYCE`) to prevent lateral movement (`PR.IR-01`).
2. **Data Loss Prevention (DLP) & Egress Monitoring:** Deploy behavioral alerting for large outbound archive transfers (`>10 GB`) and unauthorized encrypted tunnels/OpenVPN client execution on enterprise endpoints (`DE.AE-02`).
3. **Immutable Offline Backups:** Maintain air-gapped, immutable backups of critical production servers and intellectual property to neutralize ransomware extortion leverage (`RC.RP-01`).
