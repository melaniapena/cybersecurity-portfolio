# Network Forensics & Packet Analysis: ARP Broadcast Storm & Multi-Subnet Spoofing (`arp-storm.pcap`)

> **Disclaimer:** *This technical write-up documents a controlled network packet forensics exercise conducted for academic and defensive SOC skill development.*

---

## 1. Executive Summary (BLUF)
Packet-level forensic triage of **`arp-storm.pcap`** in **Wireshark** identified a high-velocity Layer-2 Address Resolution Protocol (ARP) broadcast storm coupled with multi-subnet gateway IP spoofing[cite: 9]. Over a **~29-second capture window**, a single Cisco-attributed hardware interface (`00:07:0d:af:f4:54`) transmitted **622 consecutive 60-byte ARP Request frames** (`arp.opcode == 1`) to the Layer-2 broadcast address (`ff:ff:ff:ff:ff:ff`) while receiving **zero ARP Replies** (`arp.opcode == 2`).

Rather than resolving a legitimate local neighbor, the offending MAC address rotated across multiple unrelated `/24` gateway IP addresses (`69.76.216.1`, `24.166.172.1`, `65.28.78.1`, `65.26.92.1`, `67.52.222.1`, and `24.145.164.129`), indicating automated network reconnaissance, ARP cache poisoning/spoofing, or a misconfigured/compromised Layer-2 device.

---

## 2. Capture & Traffic Telemetry Overview

| Metric / Field | Observed Value |
| :--- | :--- |
| **Capture File** | `arp-storm.pcap` |
| **Capture Duration** | `~29 seconds` (`0.000000s` to `~29.0s`) |
| **Total Packets Captured** | `622 packets` (`100%` ARP protocol) |
| **Frame Length** | Uniform `60 bytes` (`480 bits` on wire; Ethernet II + ARP + trailer) |
| **Source MAC Address** | `00:07:0d:af:f4:54` (OUI: `Cisco_af:f4:54`) |
| **Destination MAC Address** | `ff:ff:ff:ff:ff:ff` (Layer-2 Broadcast) |
| **ARP Opcode Distribution** | `622` ARP Requests (`Opcode 1`) / `0` ARP Replies (`Opcode 2`) |

---

## 3. Wireshark Triage Methodology & Frame Inspection

### Step 1: Protocol & Opcode Isolation
Applying Wireshark display filters isolated the unidirectional nature of the traffic burst[cite: 9]:
* `arp.opcode == 1` returned **622 of 622 packets (`100.0%`)**, confirming every frame in the capture was an outbound broadcast ARP request.
* `arp.opcode == 2` returned **0 packets (`0.0%`)**, confirming no hosts on the local broadcast domain responded to the queries—ruling out normal workstation web browsing or standard neighbor resolution.

### Step 2: Deep Packet Inspection (Reference Frame `#22`)
Inspecting Ethernet II and ARP header fields on Frame `#22` (`t = 0.856709s`) established the baseline spoofing structure:
* **Ethernet II Header:** Source `00:07:0d:af:f4:54` (`Cisco_af:f4:54`) $\rightarrow$ Destination `ff:ff:ff:ff:ff:ff` (`Broadcast`), EtherType `0x0806` (ARP).
* **ARP Payload:** Hardware Type `Ethernet (1)`, Protocol Type `IPv4 (0x0800)`, Opcode `Request (1)`[cite: 9].
* **Address Mapping:** Sender MAC `00:07:0d:af:f4:54` claiming Sender IP `69.76.216.1`, probing Target MAC `00:00:00:00:00:00` for Target IP `69.76.223.222`.

### Step 3: Multi-Subnet Sender IP Spoofing & Sweep Correlation
Comparing sequential frames revealed that the exact same source MAC (`00:07:0d:af:f4:54`) forged `.1` / `.129` gateway addresses across at least six distinct public IP blocks while sweeping sequential and disparate host IPs:

| Frame # | Timestamp (s) | Source MAC | Spoofed Sender IP ("Tell") | Probed Target IP ("Who has") | Anomaly Indicator |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `1` | `0.000000` | `00:07:0d:af:f4:54` | `24.166.172.1` | `24.166.173.159` | Initial burst start; gateway `.1` impersonation |
| `4` | `0.211791` | `00:07:0d:af:f4:54` | `65.28.78.1` | `65.28.78.76` | Rapid switch to unrelated `/24` subnet |
| `22` | `0.856709` | `00:07:0d:af:f4:54` | `69.76.216.1` | `69.76.223.222` | Cross-subnet sweep (`69.76.x.x` block) |
| `28` | `1.065493` | `00:07:0d:af:f4:54` | `65.26.92.1` | `65.26.92.195` | Fourth distinct gateway IP claimed by single MAC |
| `60` | `2.027941` | `00:07:0d:af:f4:54` | `24.145.164.129` | `24.145.164.165` | Fifth distinct subnet (`24.145.164.x`) |
| `66` | `2.114539` | `00:07:0d:af:f4:54` | `67.52.222.1` | `67.52.222.107` | Sixth distinct subnet (`67.52.222.x`) |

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
