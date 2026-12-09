# Cyber Threat Intelligence (CTI) & OSINT Brief: APT Profiling (`ProjectSauron` & `Longhorn`)


[← Back to Project Overview](./README.md) | [Portfolio Home](../README.md)

---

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


#### Supporting Evidence

![Malpedia Longhorn Threat Actor Profile](./evidence/01-longhorn-profile.png)

*Figure 1. Original Malpedia threat actor profile documenting Longhorn's aliases, associated malware families, published country attribution, and reported cyberespionage activity.*

The published attribution and malware associations represent source-reported intelligence rather than independently verified findings.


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

## 4. Email & Domain Infrastructure Investigation — CentralOps

### 4.1 Collection Objective

CentralOps Email Dossier was used to examine email addresses and associated domain infrastructure as part of an academic OSINT investigation.
The objective was to evaluate technical email verification results, domain validity, mail exchange records, and available domain registration information to understand their relevance to phishing investigations.

### 4.2 Intelligence Collection Methodology

The investigation examined the following technical indicators:

| Intelligence Field | Investigative Purpose |
| :--- | :--- |
| Email Address Syntax | Evaluate whether the address follows a valid email format |
| Domain Validity | Determine whether the associated domain is technically resolvable |
| MX Records | Identify mail servers responsible for receiving email for the domain |
| Domain Registration | Examine available registration and administrative information |
| Email Verification | Evaluate the technical verification status returned by CentralOps |

### 4.3 Email Verification Classification

CentralOps verification results were evaluated using the following classifications:

| Classification | Interpretation | Analytical Limitation |
| :--- | :--- | :--- |
| OK | Positive technical verification result | Does not establish sender authenticity or trustworthiness |
| Unverifiable | Insufficient information to confirm email validity | Does not necessarily indicate malicious activity |
| Bad | Negative technical verification result | May indicate an invalid address or infrastructure issue rather than malicious intent |

These classifications describe technical verification outcomes and should not be interpreted as definitive phishing or threat classifications.

### 4.4 Infrastructure Analysis

Domain and mail exchange information provides useful context when evaluating email infrastructure.
MX records identify mail servers associated with a domain, while available registration information may provide additional administrative and historical context.
However, legitimate email infrastructure can also be abused by malicious actors. Similarly, incomplete registration information or an unverifiable email address does not independently establish malicious intent.

### 4.5 Application to Phishing Investigations

Email infrastructure verification can support preliminary phishing investigations by identifying technical inconsistencies and generating additional investigative leads.
A more comprehensive phishing investigation would also examine:

* Email message headers and routing information.
* Sender and reply-to address inconsistencies.
* Sender Policy Framework (SPF) authentication results.
* DomainKeys Identified Mail (DKIM) authentication results.
* Domain-based Message Authentication, Reporting, and Conformance (DMARC) results.
* Suspicious hyperlinks and attachment characteristics.
* Domain reputation and relevant threat intelligence.

These additional techniques represent recommended investigative procedures rather than completed activities within this academic exercise.

### 4.6 Analytical Assessment & Limitations

CentralOps provides useful preliminary intelligence regarding email addresses and associated domain infrastructure.
However, technical verification alone does not establish mailbox ownership, sender identity, message authenticity, or malicious intent.
Verification results may also be affected by mail server security policies, catch-all configurations, privacy protections, and temporary infrastructure conditions.
The collected information should therefore be treated as supporting intelligence rather than definitive evidence of phishing or compromise.

---


## 5. Search Engine Intelligence Analysis — Carrot2

### 5.1 Collection Objective

Carrot2 was used to organize search engine results into thematic clusters and identify relevant intelligence concerning ProjectSauron and Longhorn.
The investigation focused on search query refinement, intelligence discovery, source relevance, and the identification of academic cybersecurity research.

### 5.2 ProjectSauron Search Results

| Collection Field | Observed Result |
| :--- | :--- |
| Search Query | `ProjectSauron` |
| Collection Tool | Carrot2 |
| Collection Date | November 16, 2026 |
| Total Search Results | 41 |
| Primary Objective | Identify relevant threat actor intelligence and academic research |

#### Search Result Cluster Analysis

| Cluster | Documents | Intelligence Relevance |
| :--- | :--- | :--- |
| Project | 16 | Requires additional relevance assessment |
| Malware | 4 | High |
| Analysis | 2 | High |
| Attack | 2 | High |
| Targeting | 2 | High |
| Dark Lord Sauron | Not recorded | Unrelated |
| Middle-earth | Not recorded | Unrelated |

The search generated both cybersecurity-related and unrelated results. References to fictional characters and locations demonstrated the importance of manually evaluating search result relevance.
The Malware, Analysis, Attack, and Targeting clusters provided useful starting points for additional intelligence collection.
Cluster membership alone does not establish source reliability or factual accuracy.

### 5.3 Academic Intelligence Discovery

A relevant academic publication was identified within the Targeting cluster.

| Publication Field | Collected Information |
| :--- | :--- |
| Title | Analysis of APT Actors Targeting IoT and Big Data Systems: Shell_Crew, NetTraveler, ProjectSauron, CopyKittens, Volatile Cedar and Transparent Tribe as a Case Study |
| Authors | Paul J. Taylor, Tooska Dargahi, and Ali Dehghantanha |
| Publication Year | 2019 |
| Publication Type | Academic book chapter |
| Publisher | Springer |
| Printed Page Range | 257–272 |
| Length | 16 pages |
| DOI | `10.1007/978-3-030-10543-3_11` |


#### Supporting Academic Reference

The defensive countermeasures discussed above are documented in Table 9 (Course of Action Matrix for ProjectSauron APT), page 269, of Taylor, Dargahi, and Dehghantanha (2019).

The original academic table is referenced rather than reproduced in this public portfolio.

[Access the Original Academic Publication](https://doi.org/10.1007/978-3-030-10543-3_11)


#### Defensive Intelligence Findings

Table 9 of the publication presents a Course of Action Matrix for ProjectSauron, organizing defensive countermeasures across Cyber Kill Chain phases.
The identified defensive measures included:

* File hash comparison.
* Firewall access control lists (ACLs).
* Network intrusion detection systems (NIDS).
* Encryption.
* Endpoint malware protection.
* Security log monitoring.
* DNS sinkholes.

These measures represent defensive recommendations identified through academic research rather than controls independently implemented or tested during this investigation.

### 5.4 Longhorn Search Query Refinement

The initial search for `Longhorn APT` generated numerous unrelated results concerning football, cattle, and universities.
To improve intelligence relevance, the search query was refined using cybersecurity-specific terminology.

| Collection Field | Observed Result |
| :--- | :--- |
| Initial Search Query | `Longhorn APT` |
| Refined Search Query | `longhorn cyber espionage warfare` |
| Refined Search Results | 3 |
| Result Cluster | Other topics |
| Relevant Intelligence Lead | Vault 7 |
| Collection Date | November 16, 2026 |

#### Intelligence Analysis

The refined search produced three results, including a reference to Vault 7.
This result was relevant because the previously examined Malpedia profile also documented associations between certain Longhorn tools and the Vault 7 disclosures.
The overlapping information provided a potential intelligence lead for further investigation.
However, search engine associations do not independently establish threat actor attribution, government sponsorship, or operator identity.


#### Supporting Evidence

![Carrot2 Longhorn Search Results](./evidence/03-longhorn-search-results.png)

*Figure 2. Original Carrot2 search results for the refined query `longhorn cyber espionage warfare`, displaying three retrieved results and identifying Vault 7 as a relevant intelligence lead.*

The initial search returned 30 results, while the refined query returned three results, representing a 90% reduction in search volume.

This reduction demonstrates the value of targeted search query refinement but does not independently establish improved accuracy or threat actor attribution.


### 5.5 Cross-Source Intelligence Correlation

| Intelligence Finding | Malpedia | Carrot2 |
| :--- | :--- | :--- |
| ProjectSauron cyberespionage activity | Published threat actor profile | Relevant cybersecurity research clusters |
| ProjectSauron defensive countermeasures | Threat actor and malware context | Academic Course of Action Matrix |
| Longhorn and Vault 7 associations | Published tool associations | Relevant search result |
| Threat actor attribution | Published intelligence assessments | Additional investigative leads |

The combined use of Malpedia and Carrot2 demonstrates how structured threat intelligence databases and search engine clustering can complement one another.
Overlapping information can strengthen an investigative hypothesis, but independent source verification remains necessary before drawing definitive conclusions.

### 5.6 Analytical Limitations

* Search result counts and cluster classifications reflect the collection date and may change over time.
* Search engine clustering does not independently evaluate factual accuracy or source credibility.
* Individual documents may appear in multiple thematic clusters.
* Unrelated search results require manual relevance assessment.
* Multiple sources may rely on the same underlying intelligence report.
* Search result associations do not independently establish threat actor attribution.
* Defensive countermeasures identified in academic literature were not independently tested.

The investigation demonstrates the importance of combining targeted search queries, manual source evaluation, and cross-source intelligence correlation.

---


## 6. Consolidated Intelligence Findings

### 6.1 Key Intelligence Findings

| Finding ID | Intelligence Finding | Collection Source | Confidence |
| :--- | :--- | :--- | :--- |
| CTI-001 | ProjectSauron is associated with the Remsec malware family. | Malpedia | High |
| CTI-002 | ProjectSauron is associated with documented cyberespionage activity. | Malpedia | Moderate |
| CTI-003 | Longhorn is associated with Lambert, Hive, and Vault 7-related malware entries. | Malpedia | High |
| CTI-004 | Longhorn has a published United States attribution assessment. | Malpedia | Moderate |
| CTI-005 | The ProjectSauron search returned 41 results across relevant and unrelated thematic clusters. | Carrot2 | High |
| CTI-006 | Academic research identified defensive countermeasures associated with ProjectSauron. | Academic Literature | High |
| CTI-007 | Refined Longhorn search queries identified Vault 7 as a relevant intelligence lead. | Carrot2 | High |
| CTI-008 | Email infrastructure verification provides preliminary technical intelligence but does not establish sender legitimacy. | CentralOps / Analytical Assessment | High |

### 6.2 Intelligence Confidence Framework

The following qualitative confidence framework was applied to organize and communicate intelligence findings.

| Confidence Level | Definition |
| :--- | :--- |
| High | The finding is directly documented in the examined source or supported by clear collection evidence. |
| Moderate | The finding is supported by published intelligence but requires additional corroboration. |
| Low | The finding is based on limited, ambiguous, or insufficiently corroborated information. |
| Undetermined | Available information is insufficient to establish a meaningful assessment. |

Confidence ratings are specific to individual findings. High confidence that an association was documented by a source does not necessarily establish high confidence in the underlying attribution.

### 6.3 Intelligence Gaps

The following intelligence gaps remain unresolved:

* Independent attribution of ProjectSauron and Longhorn operators.
* Independent verification of reported malware capabilities.
* Confirmation of the independence of overlapping intelligence sources.
* Comprehensive email message authentication and header analysis.
* Independent validation of defensive countermeasure effectiveness.

These gaps identify opportunities for further investigation rather than evidence of confirmed malicious activity.

### 6.4 Defensive Intelligence Recommendations

Based on the collected intelligence, the following defensive measures are recommended:

* Corroborate threat actor intelligence using multiple reputable sources.
* Monitor relevant malware intelligence and published threat indicators.
* Apply email authentication controls, including SPF, DKIM, and DMARC.
* Conduct additional email header and infrastructure analysis when investigating suspected phishing.
* Incorporate relevant threat intelligence into security monitoring and detection development.
* Maintain documented source references, collection dates, and confidence assessments.
* Periodically reassess intelligence findings as new information becomes available.

These recommendations represent potential defensive applications of the collected intelligence rather than independently implemented security controls.

---


## 7. Conclusion

This investigation demonstrates the application of multiple Open-Source Intelligence (OSINT) collection techniques to cyber threat intelligence, email infrastructure analysis, and cybersecurity research.
Malpedia supported structured threat actor profiling and malware family identification. CentralOps provided preliminary email and domain infrastructure intelligence, while Carrot2 supported search query refinement, thematic clustering, and academic intelligence discovery.
The investigation highlighted the importance of evaluating source reliability, distinguishing relevant information from unrelated results, and recognizing the limitations of publicly available intelligence.
Rather than treating individual tool outputs as definitive evidence, the analysis emphasized contextual interpretation, corroboration, and transparent confidence assessments.
The methodologies demonstrated in this project are relevant to defensive cybersecurity operations, phishing investigations, cyber threat intelligence collection, and SOC alert triage.

---

## Supplemental Intelligence Source Verification

As part of the final portfolio audit, additional
intelligence sources were reviewed to corroborate
reported threat actor associations, targeting patterns,
and attribution assessments.

### ProjectSauron

Malpedia associates ProjectSauron with the Remsec
malware family (`win.remsec_strider`).
Kaspersky's published research identifies government,
military, scientific research, telecommunications,
and financial organizations among the actor's
reported targets.
The Council on Foreign Relations identifies the
United States as a suspected state sponsor.
This attribution remains a source-reported assessment
rather than an independently established finding.
The academic discussion of IoT and Big Data security
provides additional defensive research context but
does not independently establish historical targeting
of those sectors.

### Longhorn

Malpedia documents Longhorn's reported aliases,
targeting patterns, and associated malware families.
The Council on Foreign Relations identifies the
United States as a suspected state sponsor and
documents associations between the actor's tools
and the Vault 7 disclosures.
These findings support the intelligence profiles
maintained in the structured CTI dataset but do not
constitute independent confirmation of attribution.

### Analytical Limitations

External source verification establishes that the
reviewed associations are documented in published
intelligence resources.
It does not independently establish threat actor
identity, state sponsorship, or the authenticity
of every reported operational association.

---

## 8. References & Technical Resources

### Threat Intelligence Sources

* Fraunhofer FKIE. (n.d.). [Malpedia — Malware and Threat Actor Intelligence](https://malpedia.caad.fkie.fraunhofer.de/).
* Fraunhofer FKIE. (n.d.). [Malpedia — Longhorn Threat Actor Profile](https://malpedia.caad.fkie.fraunhofer.de/actor/longhorn).
* Fraunhofer FKIE. (n.d.). [Malpedia — Remsec Malware Family](https://malpedia.caad.fkie.fraunhofer.de/details/win.remsec_strider).
* Kaspersky Lab. (2016). [ProjectSauron: Top Level Cyber-Espionage Platform](https://securelist.com/faq-the-projectsauron-apt/75533/).
* Council on Foreign Relations. (n.d.). [Project Sauron — Cyber Operations Tracker](https://www.cfr.org/cyber-operations/project-sauron).
* Council on Foreign Relations. (n.d.). [Longhorn — Cyber Operations Tracker](https://www.cfr.org/cyber-operations/longhorn).

### OSINT Collection Tools

* CentralOps. (n.d.). [Email Dossier](https://centralops.net/co/EmailDossier.aspx).
* Carrot2. (n.d.). [Search Results Clustering](https://search.carrot2.org/).

### Academic Literature

* Hassan, N. A., & Hijazi, R. (2018). *Open Source Intelligence Methods and Tools: A Practical Guide to Online Intelligence*. Apress.
* Taylor, P. J., Dargahi, T., & Dehghantanha, A. (2019). Analysis of APT actors targeting IoT and big data systems: Shell_Crew, NetTraveler, ProjectSauron, CopyKittens, Volatile Cedar and Transparent Tribe as a case study. In *Handbook of Big Data and IoT Security* (pp. 257–272). Springer. https://doi.org/10.1007/978-3-030-10543-3_11

### Source & Methodology Statement

This report is based on academic OSINT investigations conducted in November 2026.
Threat actor information and search engine results reflect the information available during the original collection period. Publicly available intelligence and infrastructure information may change over time.
Intelligence confidence assessments represent analytical judgments developed for this investigation rather than official confidence ratings issued by the referenced sources.
