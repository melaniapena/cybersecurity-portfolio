
# Network Security — Evidence Documentation

[← Back to Project Overview](../README.md) | [Portfolio Home](../../README.md)

---

## Evidence Overview

This directory contains supporting Wireshark screenshots
documenting packet inspection, traffic filtering,
ARP activity, network traffic correlation, and capture
file properties.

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
| [Figure 5 — Capture File Properties](./05-capture-file-properties.png) | Wireshark capture metadata, timestamps, integrity hashes, and aggregate statistics | Verified capture duration, packet count, average packet rate, and reference file integrity hashes |

## Verified Capture Statistics

The following metrics were obtained directly from
Wireshark Capture File Properties, as documented
in Figure 5.

| Metric | Observed Value |
| :--- | :--- |
| Total Captured Packets | 622 |
| Capture Duration | 28.969 seconds |
| Average Packet Rate | 21.5 packets/sec |
| Average Packet Size | 60 bytes |
| Total Captured Bytes | 37,320 bytes |
| Average Throughput | 1,288 bytes/sec |
| Encapsulation | Ethernet |
| Capture File Format | PCAP |
| Integrity Hash Algorithms | SHA-256 and SHA-1 |

These statistics substantiate the capture duration
and average packet rate documented in the investigation
report. The displayed file hashes provide reference
values for subsequent capture integrity verification.

## Evidence Handling & Limitations

* All screenshots originate from an academic network security investigation conducted using Wireshark.
* Screenshots are retained as visual supporting evidence for the documented packet-level findings.
* A separate screenshot of the ARP reply filter is unavailable. However, the retained ARP request filter screenshot establishes that all 622 captured packets were ARP requests.
* The capture duration and aggregate packet statistics are supported by the Wireshark Capture File Properties documented in Figure 5.
* SHA-256 and SHA-1 file hashes are documented as reference values for capture integrity verification.
* Personal local directory information has been redacted from Figure 5 to protect privacy.
* Observed IP and MAC addresses are investigative observables and are not confirmed malicious indicators.
* The evidence does not independently establish successful ARP cache poisoning, attacker identity, or network-wide disruption.

## Related Documentation

* [Network Forensics Project Overview](../README.md)
* [Full ARP Storm Investigation Report](../arp-storm-pcap-analysis.md)
* [Network Observable Dataset](../network-iocs.csv)
