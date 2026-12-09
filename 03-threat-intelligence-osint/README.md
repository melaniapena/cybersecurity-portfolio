
# 03 | Cyber Threat Intelligence & OSINT

[← Back to Cybersecurity Portfolio](../README.md)

---


**Project Category:** Cyber Threat Intelligence  
**Focus Area:** Open-Source Intelligence and Threat Actor Analysis  
**Project Type:** Academic Cyber Intelligence Investigation  
**Status:** Completed

## Featured Investigation: Threat Actor Profiling & Email Infrastructure Analysis

### Project Overview

This academic cyber threat intelligence investigation demonstrates the application of Open-Source Intelligence (OSINT) techniques to threat actor research, email infrastructure analysis, and structured intelligence collection.

Using Malpedia, CentralOps, and Carrot2, the investigation examines publicly available threat intelligence, evaluates email and domain infrastructure, and identifies relevant cybersecurity research through search result clustering.

The project emphasizes intelligence reliability, source evaluation, analytical limitations, and responsible information collection.

### Investigation Objectives

* Research advanced persistent threat (APT) actors using publicly available intelligence.
* Identify associated malware families and documented threat actor aliases.
* Evaluate email addresses, domain infrastructure, and mail exchange records.
* Apply search engine clustering techniques to identify relevant intelligence sources.
* Distinguish relevant intelligence from unrelated or misleading search results.
* Evaluate source reliability and intelligence confidence.
* Translate collected intelligence into defensive cybersecurity recommendations.

### Tools & Technologies

| Tool / Technology | Purpose |
| :--- | :--- |
| **Malpedia** | Threat actor profiling and malware family identification |
| **CentralOps Email Dossier** | Email address and domain infrastructure analysis |
| **Carrot2** | Search result clustering and intelligence discovery |
| **DNS / MX Records** | Email infrastructure and mail server analysis |
| **Cyber Kill Chain** | Analysis of documented defensive countermeasures |
| **OSINT Methodology** | Publicly available intelligence collection and evaluation |

### Investigation Components

#### 1. Threat Actor Profiling — Malpedia

* Researched ProjectSauron, also known as Strider or Sauron.
* Identified Remsec (`win.remsec_strider`) as an associated malware family.
* Examined documented cyberespionage activity.
* Evaluated attribution limitations and available threat actor information.
* Researched Longhorn and its documented cyberespionage activity.
* Examined published associations between Longhorn and tools referenced in the Vault 7 disclosures without treating these associations as independent attribution.


#### 2. Email Infrastructure Analysis — CentralOps

* Examined email address verification results.
* Evaluated domain validity and mail exchange records.
* Reviewed available domain registration information.
* Distinguished infrastructure validation from confirmed email legitimacy.

#### 3. Search Engine Intelligence — Carrot2

* Applied search result clustering to ProjectSauron research.
* Identified relevant malware, targeting, attack, and analysis clusters.
* Distinguished cybersecurity intelligence from unrelated search results.
* Located academic research examining APT activity and defensive countermeasures.

### Key Findings

* ProjectSauron is associated with advanced cyberespionage activity and the Remsec malware family.
* Country attribution was not explicitly established by the examined Malpedia actor profile.
* Email infrastructure validation alone does not establish sender legitimacy or rule out phishing.
* Search result clustering supports intelligence discovery but requires manual relevance assessment.
* Academic research provides additional context for evaluating threat actor behavior and defensive measures.


### Supporting Investigation Evidence

[View Supporting OSINT & Cyber Threat Intelligence Evidence](./evidence/README.md)

The evidence collection includes original screenshots documenting:

* Longhorn threat actor profiling using Malpedia.
* Malware family identification and published attribution information.
* Search query refinement using Carrot2.
* Identification of Vault 7 as a relevant intelligence lead.

Additional findings are documented in the original academic investigation report and referenced technical literature.
Original screenshots for certain investigation components are unavailable. These limitations are documented to maintain analytical transparency.


### Skills Demonstrated

* Open-Source Intelligence (OSINT)
* Cyber threat intelligence collection
* Advanced persistent threat research
* Malware family identification
* Email and domain infrastructure analysis
* DNS and MX record interpretation
* Search engine intelligence collection
* Source reliability assessment
* Intelligence correlation and analytical reasoning
* Technical intelligence reporting

### Investigation Scope & Limitations
This project was conducted within an academic cybersecurity environment using publicly available information and course-provided investigation materials.
Threat actor information is based on published intelligence sources rather than independent attribution.
Email verification and domain infrastructure results do not independently establish mailbox ownership, sender authenticity, or malicious intent.
Search result counts, clusters, and publicly available infrastructure information may change over time.
The investigation emphasizes responsible OSINT collection, analytical transparency, and the distinction between observed information and confirmed malicious activity.
