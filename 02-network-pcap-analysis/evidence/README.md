
# Network Security — Evidence Documentation


[← Back to Project Overview](../README.md) | [Portfolio Home](../../README.md)

---

## Evidence Overview

This directory contains supporting Wireshark screenshots
documenting packet inspection, traffic filtering,
ARP activity, and network traffic correlation.

The evidence supports findings presented in the
[ARP Storm Analysis Report](../arp-storm-pcap-analysis.md).

Observed packet characteristics are distinguished
from inferred attack activity and unconfirmed outcomes.

## Evidence Index

| Evidence | Description | Supported Finding |
| :--- | :--- | :--- |
| [Figure 1 — Capture Overview](./01-capture-overview.png) | Original Wireshark packet capture overview | 622 captured packets and repeated ARP broadcast activity |
| [Figure 2 — Deep Packet Inspection](./02-frame-inspection.png) | Expanded Ethernet II and ARP headers for Frame 22 | Source MAC, claimed sender IP, target IP, and ARP opcode |
| [Figure 3 — ARP Request Filtering](./03-arp-request-filter.png) | Wireshark display filter `arp.opcode == 1` | 622 of 622 packets classified as ARP requests |
| [Figure 4 — Sender IP Correlation](./04-sender-ip-correlation.png) | Selected packet records from Frames 60–70 | Multiple claimed sender IP addresses associated with the same observed source MAC |

## Evidence Handling & Limitations

* All screenshots originate from an academic network security investigation conducted using Wireshark.
* Screenshots are retained as visual supporting evidence for the documented packet-level findings.
* A separate screenshot of the ARP reply filter is unavailable. However, the retained ARP request filter screenshot establishes that all 622 captured packets were ARP requests.
* The retained screenshots do not independently establish the full capture duration.
* Observed IP and MAC addresses are investigative observables and are not confirmed malicious indicators.
* The evidence does not independently establish successful ARP cache poisoning, attacker identity, or network-wide disruption.

## Related Documentation

* [Network Forensics Project Overview](../README.md)
* [Full ARP Storm Investigation Report](../arp-storm-pcap-analysis.md)
* [Network Observable Dataset](../network-iocs.csv)
