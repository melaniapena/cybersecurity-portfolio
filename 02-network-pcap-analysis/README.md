# 02 | Network Intrusion & Packet Analysis

## Featured Investigation: ARP Broadcast Storm & Multi-Subnet Spoofing (`arp-storm.pcap`)
* **Scenario:** Packet-level forensic triage of a 622-packet Layer-2 broadcast burst (`~29 seconds`) in **Wireshark**, isolating unidirectional ARP request flooding (`arp.opcode == 1`) and multi-subnet gateway IP spoofing originating from a single Cisco MAC address (`00:07:0d:af:f4:54`).
* **Tools & Methodology:** Wireshark display filtering (`arp.opcode == 1`, `arp.opcode == 2`), Ethernet II / ARP header field inspection, cross-subnet IP-to-MAC correlation, and Layer-2 switch / SIEM detection rule engineering.

### Folder Contents
* **[ARP Storm & Spoofing Analysis Report (`arp-storm-pcap-analysis.md`)](./arp-storm-pcap-analysis.md)** — Full executive summary, packet telemetry breakdown, multi-subnet spoofing correlation table, and switch/Splunk mitigation controls.
* **[Network Indicators of Compromise (`network-iocs.csv`)](./network-iocs.csv)** — Machine-readable CSV of the offending source MAC address, six spoofed gateway IPs, and probed target hosts.
