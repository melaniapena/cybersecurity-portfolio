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


"""
Offline IoC Extractor & Defanger
================================

Author: Melania Pena
Project: Cybersecurity Portfolio
Language: Python 3

Purpose:
    Support defensive cybersecurity operations by automating the
    extraction, validation, deduplication, and defanging of common
    cybersecurity observables from unstructured text.

Supported Observables:
    - URLs
    - IPv4 addresses
    - Domain names
    - MD5 hashes
    - SHA-1 hashes
    - SHA-256 hashes

Output Formats:
    - CSV
    - JSON

Dependencies:
    Python standard library only.

Security Considerations:
    This utility operates offline and does not perform external
    network requests or reputation lookups.

    Extracted observables are not automatically classified as
    malicious indicators of compromise.

    Output files contain both original and defanged values.
    Original values should be handled with appropriate caution.

    This tool is intended for educational and defensive
    cybersecurity applications.
"""

import argparse
import csv
import ipaddress
import json
import re
import sys
from pathlib import Path
from typing import Dict, List

# --- Observable Extraction Patterns ---
URL_PATTERN = re.compile(r"\b(?:https?|ftp)://[^\s<>\"'\]\)]+", re.IGNORECASE)
IPV4_PATTERN = re.compile(
    r"(?<![\w.])(?:[0-9]{1,3}\.){3}[0-9]{1,3}(?!\w|\.[0-9])"
)
SHA256_PATTERN = re.compile(r"\b[a-fA-F0-9]{64}\b")
SHA1_PATTERN = re.compile(r"\b[a-fA-F0-9]{40}\b")
MD5_PATTERN = re.compile(r"\b[a-fA-F0-9]{32}\b")
DOMAIN_PATTERN = re.compile(
    r"(?<![a-zA-Z0-9_.-])"
    r"(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+"
    r"(?:com|net|org|io|gov|edu|ru|cn|kp|uk|de|xyz|top|info|biz|co)"
    r"(?![a-zA-Z0-9_-]|\.[a-zA-Z0-9_-])",
    re.IGNORECASE,
)



def defang_indicator(ioc_type: str, value: str) -> str:
    
    """Convert network observables into less clickable notation.
    Defanging reduces the risk of accidental interaction with
    potentially suspicious network destinations.
    Cryptographic hashes remain unchanged.
    Returns:
        str: The defanged observable.
    """
    
    if ioc_type == "url":
        defanged = re.sub(r"^https://", "hxxps://", value, flags=re.IGNORECASE)
        defanged = re.sub(r"^http://", "hxxp://", defanged, flags=re.IGNORECASE)
        defanged = re.sub(r"^ftp://", "fxp://", defanged, flags=re.IGNORECASE)
        return defanged.replace(".", "[.]")
    if ioc_type in {"ipv4", "domain"}:
        return value.replace(".", "[.]")
    return value

# --- Validation & Defanging ---
def is_valid_ipv4(candidate: str) -> bool:
    
    """Check whether a candidate string is a valid IPv4 address.
    Returns:
        bool: True if the address is valid, otherwise False.
    """
    
    try:
        ipaddress.IPv4Address(candidate)
        return True
    except ValueError:
        return False

# --- Observable Extraction Engine ---
def extract_iocs(raw_text: str) -> List[Dict[str, str]]:
    
    """Extract and deduplicate cybersecurity observables from text.
    URLs are extracted first to reduce duplicate extraction of
    embedded hostnames. IPv4 addresses are validated before inclusion.
    Supported hash formats include MD5, SHA-1, and SHA-256.
    Returns:
        A list of structured observable records.
    Note:
        Extracted values are not independently verified as malicious.
    """
    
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

    
    # 1. Extract URLs and exclude matched URL spans from subsequent extraction
    for match in URL_PATTERN.finditer(raw_text):
        clean_url = match.group().rstrip(".,;:")
        add_record("url", clean_url)

    cleaned_text = URL_PATTERN.sub(" ", raw_text)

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

# --- Structured Data Export ---
def export_csv(records: List[Dict[str, str]], output_path: Path) -> None:
    
    """Export structured observable records to a UTF-8 CSV file.
    The output contains original and defanged observable values.
    Existing output files are not overwritten.
    Raises:
        FileExistsError: If the destination file already exists.
        OSError: If the output file cannot be created or written.
    """
    
    with output_path.open("x", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(
            handle, fieldnames=["indicator_type", "indicator_value", "defanged_value"]
        )
        writer.writeheader()
        writer.writerows(records)


def export_json(records: List[Dict[str, str]], output_path: Path) -> None:
    
    """Export structured observable records to a UTF-8 JSON file.
    The machine-readable output supports subsequent analysis
    and potential integration with security automation workflows.
    Raises:
        FileExistsError: If the destination file already exists.
        OSError: If the output file cannot be created or written.
    """
    
    with output_path.open("x", encoding="utf-8") as handle:
        json.dump(records, handle, indent=2)


# --- Command-Line Interface ---
def main() -> int:
    
    """Manage command-line arguments and observable processing.
    Validates input and output paths, processes input text,
    extracts observables, and exports structured results.
    Returns:
        int: 0 for successful execution or 1 for handled
        processing and file-related errors.
    Note:
        Invalid command-line arguments are handled by argparse.
    """

    parser = argparse.ArgumentParser(
        description="Offline IoC Extractor & Defanger for SOC Triage"
    )

    parser.add_argument(
        "-i", "--input",
        required=True,
        help="Path to raw log, email, or report file"
    )

    parser.add_argument(
        "-o", "--output",
        default=None,
        help="Output file path"
    )

    parser.add_argument(
        "-f", "--format",
        choices=["csv", "json"],
        default="csv",
        help="Output format (csv or json)"
    )

    args = parser.parse_args()

    input_path = Path(args.input)
    output_path = Path(
        args.output or f"extracted_iocs.{args.format}"
    )

    try:
        # Validate input file
        if not input_path.is_file():
            raise FileNotFoundError(
                f"Input file not found or not a regular file: {input_path}"
            )

        # Prevent overwriting the original input
        if input_path.resolve() == output_path.resolve():
            raise ValueError(
                "Input and output paths must be different."
            )

        # Validate output destination
        if output_path.exists():
            raise FileExistsError(
                f"Output file already exists: {output_path}"
            )

        if not output_path.parent.is_dir():
            raise FileNotFoundError(
                f"Output directory does not exist: {output_path.parent}"
            )

        if output_path.suffix.lower() != f".{args.format}":
            raise ValueError(
                f"Output extension must match the selected format: .{args.format}"
            )

        # Read and validate input content
        raw_content = input_path.read_text(encoding="utf-8")

        if not raw_content.strip():
            raise ValueError(
                "Input file is empty or contains only whitespace."
            )

        # Extract cybersecurity observables
        records = extract_iocs(raw_content)

        if not records:
            print("[!] No supported observables were identified.")

        # Export structured results
        if args.format == "json":
            export_json(records, output_path)
        else:
            export_csv(records, output_path)

        print(
            f"[+] Extracted {len(records)} unique observables "
            f"-> {output_path}"
        )

        return 0

    except UnicodeDecodeError:
        print(
            "[-] Error: Input file must contain valid UTF-8 text.",
            file=sys.stderr
        )
        return 1

    except (OSError, ValueError, RuntimeError) as error:
        print(f"[-] Error: {error}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())



if __name__ == "__main__":
    main()
