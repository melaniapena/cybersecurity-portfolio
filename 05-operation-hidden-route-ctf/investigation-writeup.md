# Operation Hidden Route | Investigation Write-Up

[← Back to Project Overview](README.md)

## 1. Executive Summary

Operation Hidden Route was a simulated cyber intelligence investigation
involving a coordinated terrorist campaign, suspected insider activity,
and potential threats to critical infrastructure.
Working alongside my teammate, I analyzed multiple sources of digital
evidence to uncover concealed information, identify relationships
between investigative leads, and support the attribution of an
Advanced Persistent Threat (APT) group.
The investigation consisted of five interconnected challenges and
resulted in a first-place finish.

## 2. Investigation Scope

The investigation involved several categories of intelligence:

- Digital forensic artifacts
- Indicators of compromise (IOCs)
- Geographic coordinates and GPS waypoints
- Vulnerability intelligence
- Recovered email communications
- Logistics and operational records
- Encoded information
- Threat actor intelligence

The primary objective was to correlate these sources of information
to develop a comprehensive understanding of the simulated threat.

---

## 3. Technical Investigation

### 3.1 Digital Forensics and IOC Analysis

**Objective:** Examine recovered digital artifacts to identify
indicators associated with malicious activity.

The investigation involved reviewing forensic evidence and identifying
information relevant to a suspected malicious executable. Particular
attention was given to artifacts that could establish connections
between suspicious activity and the broader investigation.
This portion of the investigation reinforced the importance of
distinguishing relevant indicators from unrelated information.

**Skills Applied**

- Digital evidence analysis
- Indicator identification
- Artifact correlation
- Analytical reasoning

---

### 3.2 Geospatial and Vulnerability Intelligence

**Objective:** Evaluate potential threats to critical infrastructure
through geographic and vulnerability intelligence.

We examined information associated with GPS waypoints and correlated
geographic locations with surrounding infrastructure, population
information, scheduled events, and documented vulnerabilities.
The analysis required consideration of multiple factors when
evaluating potential consequences.

| Intelligence Source | Analytical Purpose |
|---|---|
| GPS Waypoints | Establish geographic context |
| Population Data | Understand potential community impact |
| Infrastructure Records | Identify critical services |
| Event Information | Understand situational context |
| CVE Records | Assess documented technical vulnerabilities |

**Key Takeaway**

This portion of the investigation demonstrated the importance of
considering both technical vulnerabilities and their potential
real-world consequences when assessing cybersecurity risk.

**Skills Applied**

- Geospatial intelligence (GEOINT)
- Vulnerability assessment
- Risk analysis
- Critical infrastructure protection
- Intelligence correlation

---

### 3.3 Insider Threat and Communication Analysis

**Objective:** Examine recovered communications and operational
records for evidence of potential insider involvement.

We reviewed email communications and structured logistics data to
identify relationships and patterns relevant to the investigation.
Microsoft Excel was used to examine records and compare information
across multiple data fields.
The investigation required interpreting individual pieces of
information within the context of the broader operation.

**Skills Applied**

- Email analysis
- Insider threat assessment
- Structured data analysis
- Pattern recognition
- Cross-source correlation

---

### 3.4 Concealed Information and Data Decoding

**Objective:** Recover concealed information from digital artifacts
and web-based resources.

CyberChef was used to transform encoded information into readable
content. Browser developer tools were also used to examine web-based
artifacts provided within the authorized challenge environment.
The recovered information contributed additional context to the
investigation and supported subsequent intelligence analysis.

**Tools Utilized**

- CyberChef
- Browser Developer Tools

**Skills Applied**

- Data decoding
- Encoding recognition
- Web artifact analysis
- Information recovery
- Digital evidence interpretation

---

### 3.5 Threat Actor Attribution

**Objective:** Identify the suspected APT group associated with the
simulated campaign using established cyber threat intelligence
resources.

MITRE ATT&CK was used to research documented threat groups and
compare available intelligence with the evidence collected
throughout the investigation.
This stage demonstrated the importance of considering multiple
sources of evidence when developing an attribution assessment.

**Analytical Considerations**

- Known threat actor characteristics
- Documented tactics, techniques, and procedures (TTPs)
- Associated threat actor aliases
- Available indicators of compromise
- Consistency with recovered intelligence

**Skills Applied**

- Cyber threat intelligence (CTI)
- Open-source intelligence (OSINT)
- Threat actor profiling
- MITRE ATT&CK research
- Intelligence assessment

---

## 4. Application of the Intelligence Cycle

The investigation reflected several stages of the intelligence cycle.

| Phase | Application |
|---|---|
| Planning and Direction | Established investigative objectives based on the mission briefing. |
| Collection | Gathered relevant information from provided digital artifacts and intelligence resources. |
| Processing | Decoded information and organized structured data for analysis. |
| Analysis | Correlated findings, evaluated relationships, and assessed potential threats. |
| Dissemination | Communicated findings between team members and submitted challenge responses. |
| Feedback | Used challenge results to reassess findings and guide further investigation. |

## 5. Analytical Limitations

The investigation was conducted within a simulated academic
environment using evidence supplied for the competition.
Although the investigation incorporated established intelligence
resources, the findings were specific to the fictional scenario.
Threat actor attribution in a real-world investigation would require
additional corroboration, independent validation, and an assessment
of confidence levels.

## 6. Competition Outcome

| Metric | Result |
|---|---|
| Final Placement | 🥇 1st Place |
| Team Size | 2 |
| Investigation Challenges | 5 |
| Competition Type | Cyber Intelligence CTF |

## 7. Personal Reflection

One of the aspects I enjoyed most about this competition was being
able to apply several concepts I had learned throughout the semester
within a single investigation. Each challenge required us to approach
the evidence differently while keeping the overall objective in mind.
Working with my teammate also reinforced how important communication
is throughout an investigation. Sharing our findings and considering
different interpretations of the evidence allowed us to make
connections and work through the challenges together.

Placing first was especially rewarding because it demonstrated my
ability to apply the knowledge I had gained throughout the semester
in a practical and competitive environment. This experience further
strengthened my interest in cyber threat intelligence, digital
investigations, and critical infrastructure protection.

## 8. Resources

- [MITRE ATT&CK](https://attack.mitre.org/)
- [CyberChef](https://gchq.github.io/CyberChef/)
- [National Vulnerability Database](https://nvd.nist.gov/)
- [CVE Program](https://www.cve.org/)

---

*This write-up is a retrospective of an authorized academic
cybersecurity exercise. Original examination materials, challenge
flags, identifying information, and direct solutions have been
excluded to preserve academic integrity.*
