# Cyber Threat Intelligence (CTI) & OSINT Brief: APT Profiling (`ProjectSauron` & `Longhorn`)

> **Scope & Methodology:** *This intelligence brief synthesizes open-source threat intelligence (OSINT) collected from **Fraunhofer FKIE Malpedia** and **Carrot2** search-results clustering to evaluate two advanced persistent threat (APT) actors, namely **ProjectSauron** and **Longhorn**, their associated malware families, query-disambiguation requirements, and Cyber Kill Chain defensive countermeasures.*

---

## 1. Executive Summary (BLUF)
Open-source intelligence profiling of **ProjectSauron** (`Strider`) and **Longhorn** (`APT-C-39` / `Lamberts`) demonstrates how nation-state cyberespionage groups leverage modular, multi-platform toolsets to sustain long-term covert access against government, telecommunications, financial, energy, and big-data environments. 

From an OSINT collection standpoint, raw keyword searches on both actor monikers generated heavy false-positive noise (`85%+` non-cyber results on broad queries due to pop-culture and collegiate/agricultural collisions). Applying targeted Boolean/domain qualifiers in **Carrot2** successfully isolated peer-reviewed intrusion analysis and public disclosure correlation (`Vault 7`), enabling the extraction of a six-stage **Course of Action (CoA) Matrix** mapped across the Cyber Kill Chain.

---

## 2. Threat Actor Profiles (Malpedia & OSINT Correlation)

| Intelligence Field | Profile A: `ProjectSauron` | Profile B: `Longhorn` |
| :--- | :--- | :--- |
| **Primary Actor Name** | `ProjectSauron` | `Longhorn` |
| **Tracked Aliases** | `Strider`, `Sauron` | `APT-C-39`, `Lamberts`, `PLATINUM TERMINAL`, `the Lamberts` |
| **Attributed Origin** | Unattributed on Malpedia | United States (listed on Malpedia) |
| **Active Since** | ~2011 (historical espionage campaigns) | At least `2011` |
| **Associated Malware Families** | `win.remsec_strider` (`Remsec`) | `win.lambert`, `osx.lambert`, `elf.vault8_hive`, `win.unidentified_020_cia_vault7` |
| **Targeted Sectors** | Government, military, telecommunications, financial, and IoT/big-data infrastructure | Government, international organizations, finance, telecom, energy, aerospace, IT, and education |
| **Primary TTPs** | Modular covert implants, custom network protocols, passive credential/data harvesting | Zero-day exploitation, multi-OS backdoor Trojans (Windows/macOS/Linux), selective uninstallation on unintended targets |

---

## 3. OSINT Collection & Search Disambiguation Analysis (`Carrot2`)

A critical operational challenge in open-source threat intelligence is **entity collision**—when threat actor aliases overlap with high-volume public topics:

1. **Disambiguating `ProjectSauron`:**
   * **Initial Query:** `ProjectSauron` returned **41 clustered documents** across primary thematic nodes: `Project` (16), `Malware` (4), `Analysis` (2), `Attack` (2), and `Targeting` (2).
   * **Noise Filtering:** Unrelated clusters (`Dark Lord Sauron`, `Middle-earth`) were filtered out to isolate academic threat research (*Taylor et al., 2019, Handbook of Big Data and IoT Security*), which detailed ProjectSauron's targeting of IoT and big-data systems alongside peers such as `NetTraveler` and `Transparent Tribe`.

2. **Disambiguating `Longhorn`:**
   * **Initial Query:** Searching `Longhorn APT` produced **30 results** dominated by non-cyber clusters (collegiate athletics, cattle, and universities)[cite: 10].
   * **Refined Query:** Pivoting to `"longhorn cyber espionage warfare"` narrowed the corpus to **3 high-signal documents**, directly surfacing public reporting on the **Vault 7** disclosures—corroborating Malpedia's linkage between Longhorn's `Lambert` / `Hive` toolsets (`elf.vault8_hive`, `win.unidentified_020_cia_vault7`) and disclosed surveillance frameworks.

---

## 4. Cyber Kill Chain Course of Action (CoA) Matrix (`ProjectSauron`)

Synthesizing defensive controls from the extracted CTI literature establishes a layered mitigation matrix across all seven phases of the **Cyber Kill Chain** to counter modular espionage frameworks like `Remsec`:

| Cyber Kill Chain Phase | Detect | Deny | Disrupt / Degrade | Destroy / Contain |
| :--- | :--- | :--- | :--- | :--- |
| **1. Reconnaissance** | Threat intelligence monitoring | — | — | — |
| **2. Weaponization** | — | File hash comparison / blocklists | — | — |
| **3. Delivery** | — | — | — | Adaptive zone defense |
| **4. Exploitation** | — | Firewall ACLs & privilege separation | — | — |
| **5. Installation** | Network IDS (`NIDS`) | Payload/channel encryption | Endpoint malware protection (EDR) | — |
| **6. Command & Control (C2)** | Centralized log monitoring | — | Traffic queuing / throttling | **DNS sinkholes** |
| **7. Actions on Objectives** | Centralized log monitoring | Data-at-rest & egress encryption | — | **DNS sinkholes** |

---

## 5. Key Defensive Takeaways for SOC & CTI Teams
* **Multi-Platform Visibility:** Because actors such as `Longhorn` maintain cross-platform implants (`win.lambert`, `osx.lambert`, `elf.vault8_hive`), endpoint detection telemetry must cover Linux servers and macOS executive workstations in addition to Windows endpoints.
* **DNS Sinkholing & Egress Control:** Enforcing DNS sinkholes and strict outbound firewall ACLs disrupts covert C2 beaconing even when custom modular implants (`Remsec`) evade static signature detection.

---

## References
* Fraunhofer FKIE. *Malpedia Threat Actor & Family Inventory: ProjectSauron (`win.remsec_strider`) & Longhorn (`APT-C-39`)*. https://malpedia.caad.fkie.fraunhofer.de/
* Carrot2. *Search Results Clustering Engine*. https://search.carrot2.org/
* Taylor, P. J., Dargahi, T., & Dehghantanha, A. (2019). *Analysis of APT Actors Targeting IoT and Big Data Systems: Shell_Crew, NetTraveler, ProjectSauron, CopyKittens, Volatile Cedar and Transparent Tribe as a Case Study*. In *Handbook of Big Data and IoT Security* (pp. 257–272). Springer. https://doi.org/10.1007/978-3-030-10543-3_11
