# Network Forensics & Packet Analysis: ARP Broadcast Storm & Multi-Subnet Spoofing (`arp-storm.pcap`)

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

---


## 3. Wireshark Triage Methodology & Frame Inspection

### Step 1: Protocol & Opcode Isolation
Wireshark display filters were applied to examine the protocol distribution and identify ARP request and reply activity.
* `arp.opcode == 1` returned **622 of 622 packets (100.0%)**, establishing that every packet within the examined capture was an ARP request.
* `arp.opcode == 2` returned **0 packets (0.0%)**, indicating that no ARP replies were observed within the available capture.
The absence of observed ARP replies does not independently establish that no devices responded elsewhere on the network or that normal network activity was absent.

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

### Network Infrastructure Hardening
1. **Switch Port Isolation & MAC Tracing:** Query the switch CAM/MAC address table (`show mac address-table address 0007.0daf.f454`) to locate the physical ingress interface and administratively shut down or quarantine the port pending host forensics.
2. **Dynamic ARP Inspection (DAI):** Enable DAI paired with DHCP Snooping on access switches to validate ARP packets against trusted IP-to-MAC bindings and drop frames claiming unauthorized gateway IPs.
3. **Broadcast Storm Control & Port Security:** Configure Layer-2 broadcast storm-control thresholds on access ports and enforce sticky MAC limits to prevent broadcast domain saturation.

### Sample SOC Detection Logic
* **Wireshark Hunting Filter (Multi-IP Single-MAC Spoof Check):**
  ```text
  arp.opcode == 1 && eth.src == 00:07:0d:af:f4:54 && eth.dst == ff:ff:ff:ff:ff:ff

* **Splunk SPL Query (Detecting High-Rate Unanswered ARP Requests):**

```spl
index=network sourcetype=zeek:arp OR sourcetype=packet_capture opcode=1
| stats dc(src_ip) AS distinct_sender_ips, dc(dest_ip) AS distinct_targets, count AS total_requests BY src_mac
| where distinct_sender_ips > 3 OR total_requests > 100
| sort - total_requests
