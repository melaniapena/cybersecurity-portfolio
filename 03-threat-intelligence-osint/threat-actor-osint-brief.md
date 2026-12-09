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


## 3. Threat Actor Profiling — Malpedia

### 3.1 Collection Objective

Malpedia, a publicly accessible malware and threat intelligence knowledge base maintained by Fraunhofer FKIE, was used to research two advanced persistent threat actors: ProjectSauron and Longhorn.
The objective was to identify documented threat actor aliases, associated malware families, reported activities, and available attribution information.

### 3.2 Threat Actor Profile: ProjectSauron

| Intelligence Field | Collected Information |
| :--- | :--- |
| **Primary Actor Name** | ProjectSauron |
| **Known Aliases** | Strider, Sauron |
| **Threat Classification** | Advanced Persistent Threat (APT) |
| **Reported Motivation** | Cyberespionage |
| **Associated Malware** | Remsec |
| **Malpedia Malware Identifier** | `win.remsec_strider` |
| **Country Attribution** | Not explicitly listed in the examined Malpedia profile |
| **Collection Source** | Malpedia |
| **Collection Date** | November 16, 2026 |

#### Intelligence Analysis

ProjectSauron is a documented advanced persistent threat associated with cyberespionage operations involving customized malware and the collection of sensitive information.
The association with Remsec provides a starting point for additional malware research, threat intelligence correlation, and defensive detection development.
The examined Malpedia profile did not explicitly identify a country of origin. Therefore, this investigation does not independently assign ProjectSauron to a specific nation-state.

### 3.3 Threat Actor Profile: Longhorn

| Intelligence Field | Collected Information |
| :--- | :--- |
| **Primary Actor Name** | Longhorn |
| **Known Aliases** | APT-C-39, Lamberts, PLATINUM TERMINAL |
| **Threat Classification** | Advanced Persistent Threat (APT) |
| **Reported Motivation** | Cyberespionage |
| **Reported Activity** | Active since at least 2011 |
| **Published Country Association** | United States |
| **Reported Techniques** | Backdoor Trojans and exploitation of zero-day vulnerabilities |
| **Collection Source** | Malpedia |
| **Collection Date** | November 16, 2026 |

#### Associated Malware Families

| Malpedia Identifier | Reported Association |
| :--- | :--- |
| `elf.vault8_hive` | Hive-related malware |
| `osx.lambert` | Lambert malware associated with macOS |
| `win.lambert` | Lambert malware associated with Windows |
| `win.unidentified_020_cia_vault7` | Malware associated with Vault 7 disclosures |

#### Reported Targeted Sectors

* Government organizations
* Financial services
* Telecommunications
* Energy
* Aerospace
* Information technology

#### Intelligence Analysis

Malpedia describes Longhorn as a cyberespionage actor associated with sophisticated malware, backdoor capabilities, and the exploitation of zero-day vulnerabilities.
The examined actor profile displayed a United States flag and documented associations between certain tools and the Vault 7 disclosures.
These associations provide relevant intelligence leads but do not independently establish government sponsorship, operator identity, or responsibility for individual cyber operations.

### 3.4 Comparative Threat Actor Analysis

| Intelligence Category | ProjectSauron | Longhorn |
| :--- | :--- | :--- |
| Reported Motivation | Cyberespionage | Cyberespionage |
| Malware Associations | Remsec | Lambert, Hive, and Vault 7-associated malware |
| Country Attribution | Not explicitly listed | Published United States association |
| Reported Capabilities | Customized malware and covert intelligence collection | Backdoor Trojans and zero-day exploitation |
| Intelligence Source | Malpedia | Malpedia |
| Independent Attribution | Not established | Not established |

Both threat actors demonstrate the importance of examining malware associations, published activity descriptions, and attribution limitations when developing cyber threat intelligence.
Although the actors share a reported cyberespionage motivation, the available findings do not establish an operational relationship between them.

### 3.5 Intelligence Confidence & Attribution Limitations

| Intelligence Finding | Confidence Assessment | Justification |
| :--- | :--- | :--- |
| Documented actor names and aliases | High | Explicitly recorded in the examined Malpedia profiles |
| Published malware associations | High | Documented in the examined intelligence source |
| Reported cyberespionage motivation | Moderate | Based on published threat intelligence descriptions |
| Longhorn country association | Moderate | Published attribution assessment without independent verification |
| ProjectSauron country attribution | Undetermined | Not explicitly established by the examined profile |
| Independent operator identification | Undetermined | Insufficient evidence |

Confidence ratings reflect the strength of the available evidence for each specific finding rather than certainty regarding the identity or activities of the threat actors.
Malpedia provides valuable intelligence for threat actor research, but its findings should be corroborated with additional technical reports, malware analysis, and independent intelligence sources before being used to make definitive attribution assessments.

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
