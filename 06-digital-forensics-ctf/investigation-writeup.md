# Digital Forensics CTF | Investigation Write-Up

[← Back to Project Overview](README.md)

## 1. Executive Summary

As part of a collaborative digital forensics Capture the Flag
competition, my team, Root Access, investigated two simulated
criminal cases involving digital evidence recovered from multiple
sources.
The investigations required us to examine forensic artifacts,
identify relevant evidence, establish investigative context,
and communicate our findings through a formal forensic report.

Our team earned second place in the competition.

## 2. Investigation Scope

The investigation consisted of two independent case scenarios.

| Investigation | Primary Focus |
|---|---|
| MISA and EMO Robot Forensics | IoT device forensics and digital communications |
| Lone Wolf Investigation | Digital activity, behavioral indicators, and evidence correlation |

Both investigations required consideration of the technical,
legal, and ethical responsibilities associated with digital
forensic examinations.

## 3. Forensic Tools and Methodology

The investigation incorporated several digital forensic tools.

| Tool | Investigative Application |
|---|---|
| FTK Imager | Examination of forensic images and file structures |
| Autopsy | File recovery and digital artifact analysis |
| Magnet AXIOM | Examination and correlation of digital evidence |

### Investigative Approach

The following framework summarizes the forensic methodology
represented throughout the investigation.

1. Identify relevant sources of digital evidence.
2. Examine available forensic artifacts.
3. Recover and organize relevant information.
4. Correlate findings across multiple evidence sources.
5. Evaluate the significance and limitations of the evidence.
6. Document findings in an objective forensic report.

---

## 4. Case One – MISA and EMO Robot Forensics

### 4.1 Investigation Objective

The objective of this investigation was to examine digital
artifacts associated with smart robotic devices and determine
their relevance to a simulated criminal investigation.
The case demonstrated how Internet of Things (IoT) devices
can retain information concerning user activity, communications,
connectivity, and multimedia content.

### 4.2 Device and Connectivity Analysis

The investigation examined artifacts associated with device
connectivity and potential relationships between smart robotic
devices and other electronic devices.

Evidence categories included:

- Bluetooth connectivity records
- Associated smartphone information
- Device-specific directories
- Network identifiers
- Application-generated artifacts

These artifacts provided opportunities to establish relationships
between devices and better understand their usage.

### 4.3 Multimedia and Communication Analysis

Camera directories, photographs, application data, and digital
communications were examined for information relevant to
the investigation.
The analysis illustrated the investigative value of information
generated through routine interactions with consumer technology.

### 4.4 Evidentiary Significance

| Artifact | Potential Investigative Value |
|---|---|
| Bluetooth Records | Establish associations between devices |
| Camera Directories | Identify stored multimedia evidence |
| Application Data | Provide context surrounding device usage |
| Network Identifiers | Support device and network correlation |
| Digital Communications | Establish interactions and contextual information |

### 4.5 Analytical Considerations

One significant consideration in IoT investigations is the
distinction between device activity and user attribution.
The presence of information on a particular device does not
independently establish who generated that information.
Additional corroborating evidence may be necessary to support
conclusions regarding ownership, access, and user activity.

---

## 5. Case Two – Lone Wolf Investigation

### 5.1 Investigation Objective

The objective of the second investigation was to examine
digital evidence associated with a fictional suspect and
evaluate its relevance to potential criminal activity.
The investigation focused on reconstructing digital behavior,
identifying relevant patterns, and evaluating the significance
of recovered artifacts.

### 5.2 Browser and Internet Activity

Browser-related artifacts were examined to identify online
activity relevant to the investigation.
The analysis considered how search activity and browsing
records could contribute to an understanding of an individual's
interests, behavior, and potential motivations.

### 5.3 File and Data Recovery

Recovered files and personal documents were examined to
identify potentially relevant information.
This portion of the investigation demonstrated the importance
of considering both active and deleted data during a forensic
examination.

### 5.4 Cloud Storage Analysis

Cloud-related artifacts were considered alongside locally
stored evidence to develop a broader understanding of
digital activity.
The investigation highlighted the importance of accounting
for information distributed across multiple storage environments.

### 5.5 Evidence Correlation

| Evidence Category | Potential Investigative Value |
|---|---|
| Browser History | Establish patterns of online activity |
| Deleted Files | Recover previously removed information |
| Personal Documents | Provide contextual information |
| Cloud Storage | Identify additional sources of evidence |
| File Metadata | Support chronological reconstruction |

### 5.6 Analytical Considerations

Digital behavior must be interpreted within the context of
the complete investigation.

Although individual search records or recovered documents
may raise investigative concerns, establishing criminal intent
requires careful evaluation of corroborating evidence and
alternative explanations.

---

## 6. Legal and Ethical Considerations

The forensic report addressed several legal and ethical
considerations associated with digital investigations.

### Search and Seizure

The investigation considered the importance of lawful
authorization and the scope of digital evidence collection.

### Evidence Integrity

Maintaining the integrity of digital evidence is essential
to ensuring that investigative findings remain reliable
and reproducible.

### Admissibility of Evidence

The forensic report considered the relevance of evidence,
its collection procedures, and its potential use in legal
proceedings.

### Investigative Objectivity

The role of a forensic examiner is to communicate findings
accurately while recognizing evidentiary limitations and
avoiding unsupported conclusions regarding guilt or innocence.

---

## 7. Personal Contributions

My primary responsibilities involved developing the following
sections of the collaborative forensic report.

| Report Section | Responsibility |
|---|---|
| Abstract | Summarized the investigation's purpose, methodology, and scope |
| Case Background | Established the circumstances and objectives of both investigations |
| Suspect Summary | Organized relevant information associated with each fictional suspect |

Developing these sections required me to synthesize information
from multiple portions of the investigation and communicate
technical findings in an organized and objective manner.
I also had to ensure that the information presented remained
consistent with the available evidence while avoiding assumptions
that extended beyond the investigation's findings.

## 8. Investigative Limitations

Both investigations were conducted within an academic environment
using fictional scenarios and supplied digital evidence.
Several limitations must be considered when interpreting
digital forensic findings:

- Device ownership does not independently establish user activity.
- Deleted information does not automatically indicate criminal intent.
- Browser activity requires contextual interpretation.
- Digital artifacts may provide incomplete information.
- Investigative conclusions require appropriate corroboration.

## 9. Competition Outcome

| Metric | Result |
|---|---|
| Final Placement | 🥈 2nd Place |
| Team Name | Root Access |
| Team Size | 3 |
| Case Investigations | 2 |
| Primary Deliverable | Collaborative Digital Forensics Report |

## 10. Personal Reflection

One of the aspects I found most interesting throughout this
competition was the amount of information that could be recovered
from devices that people interact with on a daily basis. Prior
to this investigation, I had not fully considered the extent
to which smart robotic devices could contribute to a criminal
investigation.

Additionally, working on the forensic report allowed me to
develop a greater appreciation for the importance of technical
writing within digital forensics. Being able to identify relevant
evidence is only one component of an investigation. Investigators
must also be able to explain its significance in a manner that
is accurate, understandable, and supported by the available
information.
This experience strengthened my interest in the intersection
of cybersecurity, criminal justice, and digital investigations
while allowing me to further develop my analytical, collaborative,
and professional writing skills.

---

## 11. Resources

- [Autopsy](https://www.autopsy.com/)
- [Exterro FTK Imager](https://www.exterro.com/)
- [Magnet Forensics](https://www.magnetforensics.com/)

---

*This document is a retrospective of a collaborative academic
digital forensics competition. Original evidence, challenge
solutions, and identifying information have been excluded.
All case scenarios and suspects are fictional.*
