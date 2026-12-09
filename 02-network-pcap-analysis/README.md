
# 02 | Network Forensics & Packet Analysis

[← Back to Cybersecurity Portfolio](../README.md)

---


**Project Category:** Network Security  
**Focus Area:** Packet Analysis and ARP Traffic Investigation  
**Project Type:** Academic Network Security Lab  
**Status:** Completed

## Featured Investigation: ARP Broadcast Storm & Suspected Multi-Subnet Spoofing

### Project Overview

This academic network security investigation examines a packet capture (`arp-storm.pcap`) containing 622 packets recorded over approximately 29 seconds.

Using Wireshark, the investigation identifies abnormal Layer-2 broadcast activity, repeated ARP requests, and suspicious IP-to-MAC address associations involving a single observed source MAC address (`00:07:0d:af:f4:54`).

The analysis focuses on identifying anomalous network behavior, evaluating potential ARP spoofing, and developing defensive recommendations to mitigate similar activity.

### Investigation Objectives

* Analyze network traffic using Wireshark display filters.
* Identify abnormal ARP broadcast patterns.
* Examine Ethernet II and ARP header fields.
* Correlate sender IP addresses with observed MAC addresses.
* Evaluate potential ARP spoofing and network disruption.
* Develop network security mitigation and monitoring recommendations.

### Tools & Technologies

| Tool / Technology | Purpose |
| :--- | :--- |
| **Wireshark** | Packet capture analysis and protocol inspection |
| **Ethernet II** | Layer-2 frame and MAC address analysis |
| **ARP** | IP-to-MAC address correlation and anomaly identification |
| **Wireshark Display Filters** | Isolation of ARP requests and replies |
| **Splunk SPL** | Illustrative detection query development |
| **Dynamic ARP Inspection (DAI)** | Proposed mitigation against ARP spoofing |
| **DHCP Snooping** | Proposed IP-to-MAC binding validation |
| **Broadcast Storm Control** | Proposed mitigation against excessive broadcast traffic |

### Key Findings

* **622 packets** analyzed over approximately **29 seconds**.
* **100% ARP request traffic** within the examined capture.
* **Zero ARP replies** observed within the capture.
* **Six distinct claimed sender IP addresses** associated with a single observed source MAC address.
* Suspicious address associations consistent with potential ARP spoofing and broadcast flooding.

### Folder Contents

* **[ARP Storm & Spoofing Analysis Report](./arp-storm-pcap-analysis.md)** — Executive summary, packet telemetry analysis, IP-to-MAC address correlation, and defensive recommendations.
* **[Network Observables & IoC Dataset](./network-iocs.csv)** — Structured CSV containing observed MAC addresses, claimed sender IP addresses, and target network observables.
* **[Supporting Network Forensic Evidence](./evidence/README.md)** — Indexed collection of four original Wireshark screenshots documenting packet telemetry, ARP protocol filtering, deep packet inspection, and sender IP address correlation.

### Network Observable Classification

The `network-iocs.csv` dataset contains 13 documented network observables, including one source MAC address, six claimed sender IP addresses, and six ARP target IP addresses.

* **Observation Confidence:** Represents confidence that an observable was recorded in the examined packet capture, not confidence that it is malicious.
* **Malicious Status:** Distinguishes suspicious activity from confirmed indicators of compromise.
* **Defanged Values:** Provides non-clickable representations of IP addresses for safer security reporting.
* **MITRE ATT&CK Mapping:** T1557.002 (ARP Cache Poisoning) represents a potential behavioral association rather than a confirmed attack technique.

The listed IP addresses and MAC address should not be used as production blocklist entries without additional investigation and corroboration.


### Skills Demonstrated

* Network traffic analysis
* Packet-level forensic investigation
* Layer-2 protocol analysis
* Wireshark display filtering
* Suspicious network behavior identification
* IP-to-MAC address correlation
* Network security mitigation planning
* Security monitoring and detection logic development
* Technical and executive-level reporting

### Investigation Scope & Limitations

This investigation was conducted using an academic packet capture within an educational environment.

The observed traffic patterns are consistent with an ARP broadcast storm and suspected ARP spoofing. However, the packet capture alone does not independently establish successful ARP cache poisoning, attacker identity, or the full operational impact on the affected network.

The absence of ARP replies within the capture does not necessarily establish that no devices responded outside the available capture visibility.

The Splunk detection query and network security controls are presented as illustrative defensive recommendations rather than validated production deployments.

Network observables are retained for investigative context and should not automatically be classified as confirmed malicious indicators.
