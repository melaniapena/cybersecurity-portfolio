# Cyber Threat Intelligence (CTI) & OSINT Brief: APT Profiling (`ProjectSauron` & `Longhorn`)

> **Scope & Methodology:** *This intelligence brief synthesizes open-source threat intelligence (OSINT) collected from **Fraunhofer FKIE Malpedia** and **Carrot2** search-results clustering to evaluate two advanced persistent threat (APT) actors, namely **ProjectSauron** and **Longhorn**, their associated malware families, query-disambiguation requirements, and Cyber Kill Chain defensive countermeasures.*

---


## 1. Executive Summary (BLUF)

**Bottom Line Up Front:** This academic cyber threat intelligence investigation applied Open-Source Intelligence (OSINT) techniques to advanced persistent threat (APT) profiling, email infrastructure verification, and structured search engine intelligence collection.
Using Malpedia, CentralOps Email Dossier, and Carrot2, the investigation examined publicly available intelligence to identify documented threat actor characteristics, associated malware families, email infrastructure information, and relevant cybersecurity research.
Threat actor research focused on ProjectSauron and Longhorn, evaluating published intelligence, malware associations, and attribution limitations.
Email infrastructure analysis examined domain validity, mail exchange records, and email verification results to evaluate technical indicators relevant to phishing investigations.
Search engine clustering was used to identify relevant intelligence sources, refine search queries, and distinguish cybersecurity-related information from unrelated results.

### Analytical Assessment
The investigation demonstrates the value of combining multiple OSINT collection methods to develop contextualized cyber threat intelligence.
However, publicly available intelligence, email verification results, and search engine associations do not independently establish threat actor identity, malicious intent, or confirmed compromise.
The findings emphasize the importance of source evaluation, corroboration, responsible intelligence collection, and analytical transparency.


---


## 2. Intelligence Collection Methodology

### 2.1 Intelligence Requirements

The investigation was guided by the following intelligence requirements:

* Identify documented threat actor aliases and associated malware families.
* Examine publicly available threat actor attribution information.
* Evaluate email address and domain infrastructure information.
* Identify relevant academic and technical intelligence sources.
* Distinguish relevant intelligence from unrelated or misleading information.
* Assess analytical limitations and potential defensive applications.

### 2.2 Collection Sources & Tools

| Intelligence Source | Collection Method | Information Collected |
| :--- | :--- | :--- |
| Malpedia | Threat actor profile research | Actor aliases, malware associations, activity descriptions, and published attribution information |
| CentralOps Email Dossier | Email infrastructure verification | Domain information, MX records, and email verification results |
| Carrot2 | Search engine result clustering | Relevant intelligence sources, search categories, and thematic associations |
| Academic Literature | Secondary source research | Documented APT activity and defensive countermeasures |

### 2.3 Analytical Methodology

The investigation applied the following analytical principles:

1. **Collection:** Gather relevant information using publicly available intelligence tools.
2. **Processing:** Organize collected information according to its relevance and investigative purpose.
3. **Evaluation:** Examine source credibility, information quality, and potential limitations.
4. **Correlation:** Compare related findings across available intelligence sources.
5. **Analysis:** Develop evidence-based interpretations while considering alternative explanations.
6. **Reporting:** Document findings, supporting evidence, and analytical limitations.

### 2.4 Responsible OSINT Collection
The investigation was conducted for academic and defensive cybersecurity purposes.
Collected information was evaluated within the limitations of each intelligence source. Published threat actor associations were not treated as independently verified attribution, and email infrastructure verification was not treated as proof of sender legitimacy.
Search engine results were manually evaluated for relevance before being incorporated into the investigation.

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
