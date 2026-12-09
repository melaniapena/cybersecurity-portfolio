# Network Forensics & Packet Analysis: ARP Broadcast Storm & Multi-Subnet Spoofing (`arp-storm.pcap`)


[← Back to Project Overview](./README.md) | [Portfolio Home](../README.md)

---

> **Disclaimer:** *This technical write-up documents a controlled network packet forensics exercise conducted for academic and defensive SOC skill development.*

---


## 1. Executive Summary (BLUF)
**Bottom Line Up Front:** Packet-level forensic analysis of `arp-storm.pcap` using Wireshark identified abnormal Layer-2 Address Resolution Protocol (ARP) broadcast activity consistent with an ARP broadcast storm and suspected multi-subnet spoofing.
Over an approximately 29-second capture window, a single observed source MAC address (`00:07:0d:af:f4:54`) transmitted 622 consecutive 60-byte ARP request frames (`arp.opcode == 1`) to the Layer-2 broadcast address (`ff:ff:ff:ff:ff:ff`). No ARP replies (`arp.opcode == 2`) were observed within the available capture.
Further examination identified six distinct claimed sender IP addresses associated with the same source MAC address:
* `69.76.216.1`
* `24.166.172.1`
* `65.28.78.1`
* `65.26.92.1`
* `67.52.222.1`
* `24.145.164.129`
The observed traffic patterns suggest potential automated network reconnaissance, ARP spoofing, broadcast flooding, or abnormal behavior originating from a misconfigured or compromised network device.

### Analytical Assessment
The repeated broadcast requests and changing sender IP addresses represent suspicious network behavior that warrants further investigation.
However, the available packet capture does not independently establish successful ARP cache poisoning, gateway impersonation, attacker identity, or network-wide service disruption.
The findings support defensive recommendations involving Dynamic ARP Inspection (DAI), DHCP snooping, broadcast storm control, and network traffic monitoring.

---


## 2. Capture & Traffic Telemetry Overview

| Metric / Field | Observed Value |
| :--- | :--- |
| **Capture File** | `arp-storm.pcap` |
| **Capture Duration** | Approximately 29 seconds |
| **Total Packets Captured** | 622 packets |
| **Protocol Distribution** | 100% ARP |
| **Frame Length** | Uniform 60-byte frames as recorded in the capture |
| **Average Packet Rate** | Approximately 21.4 packets per second |
| **Source MAC Address** | `00:07:0d:af:f4:54` |
| **MAC Vendor Resolution** | `Cisco_af:f4:54` (Wireshark vendor identification) |
| **Destination MAC Address** | `ff:ff:ff:ff:ff:ff` (Layer-2 Broadcast) |
| **ARP Requests (Opcode 1)** | 622 packets (100%) |
| **ARP Replies (Opcode 2)** | 0 packets observed (0%) |
| **Distinct Claimed Sender IPs** | At least 6 |
| **Observed Source MAC Addresses** | 1 |

### Traffic Pattern Assessment
The capture demonstrates repeated ARP broadcast requests originating from a single observed source MAC address while claiming multiple sender IP addresses.
Although Wireshark resolves the MAC address prefix to Cisco, vendor identification alone does not establish the physical device type, ownership, or identity of the originating host. MAC addresses can also be spoofed.
The absence of ARP replies describes the available capture and does not necessarily indicate that no responses occurred elsewhere on the network.
The average packet rate is calculated using the approximate capture duration and should be interpreted as an estimate rather than a measured peak transmission rate.


### Supporting Evidence

![Wireshark Capture Overview](./evidence/01-capture-overview.png)

*Figure 1. Original Wireshark capture overview displaying 622 captured packets, repeated ARP broadcast activity, and a consistent observed source MAC address.*


---


## 3. Wireshark Triage Methodology & Frame Inspection

### Step 1: Protocol & Opcode Isolation
Wireshark display filters were applied to examine the protocol distribution and identify ARP request and reply activity.
* `arp.opcode == 1` returned **622 of 622 packets (100.0%)**, establishing that every packet within the examined capture was an ARP request.
* `arp.opcode == 2` returned **0 packets (0.0%)**, indicating that no ARP replies were observed within the available capture.
The absence of observed ARP replies does not independently establish that no devices responded elsewhere on the network or that normal network activity was absent.


#### Supporting Evidence

![ARP Request Filtering](./evidence/03-arp-request-filter.png)

*Figure 2. Wireshark display filter (`arp.opcode == 1`) confirming that all 622 captured packets (100%) were classified as ARP requests.*

**Evidence Limitation:** A separate screenshot of the ARP reply filter is unavailable. However, the retained request filter screenshot accounts for all 622 captured packets.


### Step 2: Deep Packet Inspection (Reference Frame #22)
Ethernet II and ARP header fields were examined in Frame `#22` (`t = 0.856709s`) to establish the packet structure and identify relevant network observables.
| Header Field | Observed Value |
| :--- | :--- |
| Ethernet Source MAC | `00:07:0d:af:f4:54` |
| Wireshark Vendor Resolution | `Cisco_af:f4:54` |
| Ethernet Destination MAC | `ff:ff:ff:ff:ff:ff` |
| EtherType | `0x0806` (ARP) |
| Hardware Type | Ethernet (1) |
| Protocol Type | IPv4 (`0x0800`) |
| ARP Opcode | Request (1) |
| Sender MAC Address | `00:07:0d:af:f4:54` |
| Claimed Sender IP | `69.76.216.1` |
| Target MAC Address | `00:00:00:00:00:00` |
| Target IP Address | `69.76.223.222` |
**Analytical Assessment:** Frame #22 demonstrates a broadcast ARP request in which the observed source MAC address claims the sender IP address `69.76.216.1` while attempting to resolve the MAC address associated with `69.76.223.222`.
The individual frame does not independently establish spoofing. Its significance becomes apparent when correlated with additional frames containing different claimed sender IP addresses.


#### Supporting Evidence

![Frame 22 Deep Packet Inspection](./evidence/02-frame-inspection.png)

*Figure 3. Expanded Ethernet II and ARP header inspection of Frame #22, displaying the observed source MAC address, broadcast destination, ARP request opcode, claimed sender IP address, and target IP address.*


### Step 3: Sender IP Correlation & Suspicious ARP Activity
Comparison of selected frames identified six distinct claimed sender IP addresses associated with the same observed source MAC address (`00:07:0d:af:f4:54`).
| Frame # | Timestamp (s) | Source MAC | Claimed Sender IP ("Tell") | Target IP ("Who has") | Observed Anomaly |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `1` | `0.000000` | `00:07:0d:af:f4:54` | `24.166.172.1` | `24.166.173.159` | Initial observed ARP request |
| `4` | `0.211791` | `00:07:0d:af:f4:54` | `65.28.78.1` | `65.28.78.76` | Different sender IP claimed by the same MAC |
| `22` | `0.856709` | `00:07:0d:af:f4:54` | `69.76.216.1` | `69.76.223.222` | Additional sender IP and target address |
| `28` | `1.065493` | `00:07:0d:af:f4:54` | `65.26.92.1` | `65.26.92.195` | Fourth distinct claimed sender IP in selected frames |
| `60` | `2.027941` | `00:07:0d:af:f4:54` | `24.145.164.129` | `24.145.164.165` | Fifth distinct claimed sender IP in selected frames |
| `66` | `2.114539` | `00:07:0d:af:f4:54` | `67.52.222.1` | `67.52.222.107` | Sixth distinct claimed sender IP in selected frames |


#### Supporting Evidence

![Sender IP Correlation](./evidence/04-sender-ip-correlation.png)

*Figure 4. Selected packet records from Frames #60–70 demonstrating multiple claimed sender IP addresses associated with the same observed source MAC address.*

The observed address associations support the hypothesis of suspicious ARP activity but do not independently confirm successful ARP cache poisoning or malicious intent.


### Step 4: Analytical Assessment & Alternative Explanations
The repeated ARP broadcasts and changing claimed sender IP addresses are consistent with several potential explanations:
* Automated ARP-based network reconnaissance.
* Attempted ARP spoofing or IP address impersonation.
* Abnormal broadcast flooding.
* Misconfigured network infrastructure.
* Legitimate multi-address network device behavior.
* Compromised network infrastructure generating anomalous traffic.
The available capture supports a hypothesis of suspicious ARP activity but does not independently establish which explanation is correct.

### Step 5: Investigation Limitations
Additional evidence would be required to confirm malicious activity and determine the operational impact of the observed traffic.
Relevant supporting evidence would include:
* Switch MAC address tables.
* DHCP snooping binding tables.
* Host ARP cache entries.
* Network topology and subnet configurations.
* Switch interface utilization and broadcast counters.
* Additional packet captures and endpoint telemetry.
The observed IP addresses cannot independently establish subnet boundaries or default gateway assignments without supporting network configuration data.
Successful ARP cache poisoning, man-in-the-middle activity, and network-wide service disruption were not independently confirmed within the available capture.

---


## 4. Detection & Layer-2 Mitigation Controls

### 4.1 Recommended Network Security Controls
Based on the observed ARP traffic patterns, the following defensive controls are recommended to reduce the risk of ARP spoofing, broadcast flooding, and Layer-2 network disruption.
| Security Control | Function | Security Benefit |
| :--- | :--- | :--- |
| Dynamic ARP Inspection (DAI) | Validates ARP packets against trusted IP-to-MAC bindings. | Helps prevent unauthorized ARP address associations and cache poisoning. |
| DHCP Snooping | Maintains trusted DHCP-derived IP-to-MAC bindings and restricts unauthorized DHCP server activity. | Provides a trusted binding database for DAI. |
| Broadcast Storm Control | Limits excessive broadcast traffic on switch interfaces. | Reduces the potential impact of broadcast flooding. |
| Switch Port Security | Restricts permitted MAC addresses on designated switch ports. | Reduces unauthorized device access and certain MAC spoofing risks. |
| VLAN Segmentation | Separates network devices into logical broadcast domains. | Limits the potential scope of Layer-2 network disruption. |
| Network Monitoring | Collects packet-level telemetry and network infrastructure logs. | Supports early detection, investigation, and incident response. |
These controls are proposed defensive measures. Their deployment and effectiveness were not independently tested during this investigation.

### 4.2 Illustrative SIEM Detection Logic (Splunk SPL)
A conceptual Splunk Search Processing Language (SPL) query was developed to identify repeated ARP requests involving multiple claimed sender IP addresses associated with a single source MAC address.
```spl
index=network sourcetype=arp_telemetry arp_opcode=1
| bin _time span=30s
| stats count AS arp_requests
    dc(arp_sender_ip) AS unique_sender_ips
    values(arp_sender_ip) AS claimed_sender_ips
    BY _time src_mac
| where arp_requests >= 100 AND unique_sender_ips >= 3
| sort - arp_requests
```

### Detection Logic Breakdown

* `index=network` identifies the assumed network telemetry index.
* `sourcetype=arp_telemetry` identifies the assumed ARP-specific data source.
* `arp_opcode=1` isolates ARP request activity.
* `bin _time span=30s` groups events into 30-second intervals.
* `count` calculates the number of observed ARP requests.
* `dc(arp_sender_ip)` calculates the number of distinct claimed sender IP addresses.
* `values(arp_sender_ip)` lists the observed sender IP addresses.
* The `where` clause identifies activity exceeding both illustrative detection thresholds.

### 4.3 Detection Limitations
The SPL query is an illustrative detection concept and was not executed or validated within a live Splunk environment.
The index, source type, and field names represent assumed data mappings. Successful implementation would require packet-level ARP telemetry to be ingested and parsed into searchable fields.
The proposed thresholds of 100 ARP requests and three distinct sender IP addresses per 30-second interval are preliminary examples rather than established industry standards.
Legitimate multi-address network devices, network discovery activity, and infrastructure configurations may generate similar patterns. Detection thresholds should therefore be adjusted using established network baselines.
An alert generated by this query would warrant further investigation rather than automatically establish malicious activity.

### 4.4 Recommended SOC Response Workflow

If similar activity were detected within an operational network, the following response procedures would be recommended:

1. Validate the alert against available packet captures and network telemetry.
2. Identify the associated switch interface and VLAN.
3. Compare claimed sender IP addresses against trusted DHCP bindings and authorized device configurations.
4. Examine host ARP caches and switch broadcast counters for evidence of compromise or disruption.
5. Coordinate with network administrators to contain confirmed malicious activity.
6. Preserve relevant packet captures, logs, and configuration records.
7. Monitor the affected network following remediation.

This workflow represents a proposed incident response procedure rather than actions performed during the academic investigation.

---

## 5. References & Technical Resources

### Primary Investigation Evidence
* `arp-storm.pcap` — Academic packet capture examined as part of the Introduction to Network Security course at the University of Scranton.
* Wireshark packet inspection, protocol filtering, and Ethernet II/ARP header analysis conducted during the academic investigation.

### Technical References

1. Plummer, D. C. (1982). [RFC 826: An Ethernet Address Resolution Protocol](https://www.rfc-editor.org/rfc/rfc826). RFC Editor.

2. Wireshark Foundation. (n.d.). [Display Filter Reference: Address Resolution Protocol](https://www.wireshark.org/docs/dfref/a/arp.html).

3. Splunk. (n.d.). [Search Processing Language (SPL) Search Reference](https://help.splunk.com/en/splunk-enterprise/search/spl-search-reference).

### Source & Methodology Statement
The packet-level findings presented in this report are derived from the academic packet capture and associated Wireshark analysis.
External technical documentation provides additional protocol and detection engineering context. Proposed security controls and illustrative SIEM detection logic do not represent independently validated production implementations.

