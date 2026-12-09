#!/usr/bin/env python3
"""
ioc_defanger.py — Standalone Offline IoC Extractor & Defanger

Parses raw incident logs, email headers, or threat reports to extract,
deduplicate, and defang Indicators of Compromise (IPv4 addresses, URLs,
domains, MD5, SHA-1, and SHA-256 hashes) using only the Python standard library.

Usage:
    python3 ioc_defanger.py -i sample_alert.txt -o extracted_iocs.csv
    python3 ioc_defanger.py -i sample_alert.txt -o extracted_iocs.json --format json
"""

import argparse
import csv
import ipaddress
import json
import re
from pathlib import Path
from typing import Dict, List

# Regular expressions for common cyber observables
URL_PATTERN = re.compile(r"\b(?:https?|ftp)://[^\s<>\"'\]\)]+", re.IGNORECASE)
IPV4_PATTERN = re.compile(r"\b(?:\d{1,3}\.){3}\d{1,3}\b")
SHA256_PATTERN = re.compile(r"\b[a-fA-F0-9]{64}\b")
SHA1_PATTERN = re.compile(r"\b[a-fA-F0-9]{40}\b")
MD5_PATTERN = re.compile(r"\b[a-fA-F0-9]{32}\b")
DOMAIN_PATTERN = re.compile(
    r"\b(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+"
    r"(?:com|net|org|io|gov|edu|ru|cn|kp|uk|de|xyz|top|info|biz|co)\b",
    re.IGNORECASE,
)


def defang_indicator(ioc_type: str, value: str) -> str:
    """Convert live network indicators into safe, non-clickable notation."""
    if ioc_type == "url":
        defanged = re.sub(r"^https://", "hxxps://", value, flags=re.IGNORECASE)
        defanged = re.sub(r"^http://", "hxxp://", defanged, flags=re.IGNORECASE)
        defanged = re.sub(r"^ftp://", "fxp://", defanged, flags=re.IGNORECASE)
        return defanged.replace(".", "[.]")
    if ioc_type in {"ipv4", "domain"}:
        return value.replace(".", "[.]")
    return value


def is_valid_ipv4(candidate: str) -> bool:
    """Validate that an IPv4 string has legal octets (0-255)."""
    try:
        ipaddress.IPv4Address(candidate)
        return True
    except ValueError:
        return False


def extract_iocs(raw_text: str) -> List[Dict[str, str]]:
    """Extract and deduplicate IoCs from unstructured text."""
    results: List[Dict[str, str]] = []
    seen = set()

    def add_record(ioc_type: str, value: str) -> None:
        normalized = value.lower() if ioc_type in {"domain", "md5", "sha1", "sha256"} else value
        key = (ioc_type, normalized)
        if key not in seen:
            seen.add(key)
            results.append(
                {
                    "indicator_type": ioc_type,
                    "indicator_value": normalized,
                    "defanged_value": defang_indicator(ioc_type, normalized),
                }
            )

    # 1. Extract URLs first and strip them so their hostnames aren't double-counted
    urls = URL_PATTERN.findall(raw_text)
    cleaned_text = raw_text
    for url in urls:
        clean_url = url.rstrip(".,;:")
        add_record("url", clean_url)
        cleaned_text = cleaned_text.replace(clean_url, " ")

    # 2. Extract and validate IPv4 addresses
    for ip_candidate in IPV4_PATTERN.findall(cleaned_text):
        if is_valid_ipv4(ip_candidate):
            add_record("ipv4", ip_candidate)

    # 3. Extract standalone domains
    for domain in DOMAIN_PATTERN.findall(cleaned_text):
        add_record("domain", domain)

    # 4. Extract cryptographic hashes (longest first to prevent substring collisions)
    for sha256 in SHA256_PATTERN.findall(cleaned_text):
        add_record("sha256", sha256)
    for sha1 in SHA1_PATTERN.findall(cleaned_text):
        add_record("sha1", sha1)
    for md5 in MD5_PATTERN.findall(cleaned_text):
        add_record("md5", md5)

    return results


def export_csv(records: List[Dict[str, str]], output_path: Path) -> None:
    """Write extracted IoCs to a SIEM-ready CSV file."""
    with output_path.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(
            handle, fieldnames=["indicator_type", "indicator_value", "defanged_value"]
        )
        writer.writeheader()
        writer.writerows(records)


def export_json(records: List[Dict[str, str]], output_path: Path) -> None:
    """Write extracted IoCs to a formatted JSON file."""
    with output_path.open("w", encoding="utf-8") as handle:
        json.dump(records, handle, indent=2)


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Offline IoC Extractor & Defanger for Tier-1 SOC Triage"
    )
    parser.add_argument(
        "-i", "--input", required=True, help="Path to raw log, email, or report file"
    )
    parser.add_argument(
        "-o", "--output", default="extracted_iocs.csv", help="Output file path"
    )
    parser.add_argument(
        "-f",
        "--format",
        choices=["csv", "json"],
        default="csv",
        help="Output format (csv or json)",
    )
    args = parser.parse_args()

    input_path = Path(args.input)
    if not input_path.is_file():
        raise FileNotFoundError(f"Input file not found: {input_path}")

    raw_content = input_path.read_text(encoding="utf-8", errors="ignore")
    records = extract_iocs(raw_content)

    output_path = Path(args.output)
    if args.format == "json":
        export_json(records, output_path)
    else:
        export_csv(records, output_path)

    print(f"[+] Extracted {len(records)} unique IoCs -> {output_path}")


if __name__ == "__main__":
    main()
