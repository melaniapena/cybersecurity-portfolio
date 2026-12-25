# ThreatLens — Functional Testing and Validation

## Testing Overview

Functional testing was conducted to evaluate the accuracy, reliability, and usability of ThreatLens, an automated Indicator of Compromise (IoC) extraction and defanging application developed using Google AI Studio.
Testing was performed using controlled synthetic cybersecurity evidence, including simulated phishing emails, firewall logs, repeated indicators, malformed inputs, and ordinary text.
Expected results were established before testing and compared against the application's actual output.

## Testing Objectives

- Validate automated IoC extraction and classification.
- Evaluate supported defanging formats.
- Verify deduplication and normalization.
- Test RFC 1918 private IP filtering.
- Validate configurable allowlist functionality.
- Evaluate simulated SOC investigation workflows.
- Verify investigation report generation.
- Evaluate structured output formats.
- Assess malformed and empty input handling.

## Testing Environment

- Platform: Google AI Studio
- Application: ThreatLens
- Testing Method: Manual functional testing
- Evidence Type: Synthetic cybersecurity investigation data
- Testing Date: December 14, 2026

## Test Results

| Test ID | Test Category | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TL-TEST-001 | Basic IoC Extraction | 8 unique indicators | 8 correctly extracted indicators | PASS |
| TL-TEST-002 | Defanging Formats | Consistent indicators across three formats | 13 unique indicators retained across all formats | PASS |
| TL-TEST-003 | Deduplication | 4 unique indicators | 4 unique indicators; 9 duplicate matches collapsed | PASS |
| TL-TEST-004 | Private IP Filtering | 5 active IPs when enabled; 11 when disabled | Expected counts confirmed | PASS |
| TL-TEST-005 | Allowlist Filtering | 6 indicators reduced to 4 | 2 allowlisted indicators suppressed | PASS |
| TL-TEST-006 | Phishing Email Analysis | 7 active indicators | 7 active indicators; 7 suppressed | PASS |
| TL-TEST-007 | Firewall Log Analysis | 4 active unique indicators | 4 active indicators from 17 raw matches | PASS |
| TL-TEST-008 | Investigation Report | Accurate, structured investigation report | PDF successfully generated and reviewed | PASS |
| TL-TEST-009 | Output Formats | Consistent Markdown, JSON, and plain text output | All three previews and Markdown clipboard validated | PARTIAL |
| TL-TEST-010 | Input Validation | Reject malformed indicators and handle empty input | Expected results confirmed | PASS |

## Testing Evidence

### Basic IoC Extraction

ThreatLens successfully identified URLs, IPv4 addresses, domains, email addresses, and MD5, SHA-1, and SHA-256 hashes.

- [Test Dataset](../sample-data/basic-ioc-extraction.txt)
- [Screenshot](../screenshots/01-basic-extraction.png)

### Defanging Formats

All three supported defanging formats were evaluated. Indicator counts remained consistent when switching between standard, strict, and parentheses notation.

- [Standard Notation](../screenshots/03-standard-defanging.png)
- [Strict Notation](../screenshots/04-strict-defanging.png)
- [Parentheses Notation](../screenshots/05-parentheses-defanging.png)

### Deduplication and Normalization

Repeated indicators in original and previously defanged formats were consolidated while preserving occurrence counts and source line references.

- [Test Dataset](../sample-data/deduplication-test.txt)
- [Screenshot](../screenshots/06-deduplication-normalization.png)

### Private IP Filtering

RFC 1918 filtering correctly suppressed private IPv4 addresses while retaining non-private test addresses. Boundary testing was also conducted for the 172.16.0.0/12 range.

- [Test Dataset](../sample-data/private-ip-filtering.txt)
- [Filtering Enabled](../screenshots/07-private-ip-filter-enabled.png)
- [Filtering Disabled](../screenshots/08-private-ip-filter-disabled.png)

### Allowlist Filtering

Custom domain and IP address entries were successfully suppressed without removing unrelated indicators.

- [Test Dataset](../sample-data/allowlist-test.txt)
- [Allowlist Configuration](../screenshots/09-allowlist-configuration.png)
- [Allowlist Disabled](../screenshots/10-allowlist-disabled.png)
- [Allowlist Enabled](../screenshots/11-allowlist-enabled.png)

### Phishing Email Analysis

Synthetic phishing evidence was processed to extract relevant indicators, reduce unnecessary matches, and associate analyst notes with individual indicators.

- [Test Dataset](../sample-data/phishing-email.txt)
- [Workbench Results](../screenshots/12-phishing-email-analysis.png)
- [Analysis Dashboard](../screenshots/13-phishing-analysis-dashboard.png)

### Firewall Log Analysis

Simulated firewall logs were analyzed to evaluate indicator extraction, occurrence tracking, deduplication, and filtering.

- [Test Dataset](../sample-data/firewall-logs.txt)
- [Workbench Results](../screenshots/14-firewall-log-analysis.png)
- [Analysis Dashboard](../screenshots/15-firewall-analysis-dashboard.png)

### Investigation Report Generation

ThreatLens successfully generated a structured PDF containing an executive summary, analyst notes, defanged indicators, source line references, and recommended investigative actions.

- [Report Preview](../screenshots/02-investigation-report.png)
- [Sample Investigation Report](../reports/TL-TEST-001-Investigation-Report.pdf)

### Output Formats

Markdown, JSON, and plain text previews were evaluated for indicator consistency and preservation of defanged notation. Markdown clipboard functionality was also verified.

- [Markdown Output](../screenshots/16-markdown-output.png)
- [JSON Output](../screenshots/17-json-output.png)
- [Plain List Output](../screenshots/18-plain-list-output.png)

### Edge Cases and Input Validation

Malformed IPv4 addresses, incomplete email addresses, invalid hashes, ordinary text, and empty input were tested.

- [Input Validation Dataset](../sample-data/input-validation.txt)
- [Ordinary Text Dataset](../sample-data/no-indicators.txt)
- [Malformed Input](../screenshots/19-input-validation.png)
- [Ordinary Text](../screenshots/20-no-indicators.png)
- [Empty Input](../screenshots/21-empty-input.png)

## Measurable Results

| Metric | Result |
|---|---|
| Testing Categories Exercised | 10 |
| Categories Passed | 9 |
| Categories Partially Validated | 1 |
| Categories Failed | 0 |
| Testing Screenshots | 21 |
| Synthetic Test Datasets | 8 |
| Defanging Formats Tested | 3 |
| Output Preview Formats Tested | 3 |
| PDF Report Generation | Verified |

### Firewall Log Analysis Results

| Metric | Count |
|---|---:|
| Raw Pattern Matches | 17 |
| Duplicate Matches Collapsed | 8 |
| Suppressed Unique Indicators | 5 |
| Active Unique Indicators | 4 |

The firewall log test demonstrated a 76.5% reduction from raw pattern matches to active unique indicators through deduplication and configurable filtering.
This reduction demonstrates the application's potential to assist analysts with organizing evidence and reducing repetitive manual processing.

## Identified Limitations

- The automatically populated report date may differ from the user's local date due to time zone handling.
- Complete JSON syntax validation and downloadable output file verification remain outstanding.
- Allowlist presets and subdomain matching require additional independent testing.
- Testing was conducted using synthetic evidence rather than production security logs.
- Regex-based extraction identifies potential indicators but does not independently establish malicious intent.
- Functional testing does not constitute a comprehensive application security audit.

## Future Improvements

- Improve local time zone handling.
- Implement automated regression testing.
- Expand malformed input and boundary testing.
- Add IPv6 extraction and validation.
- Evaluate integration with external threat intelligence sources.
- Conduct additional performance and security testing.
- Expand validation using larger synthetic datasets.

## Conclusion

Functional testing demonstrated that ThreatLens can successfully extract, classify, normalize, defang, and organize indicators from multiple forms of synthetic cybersecurity evidence.
The application also demonstrated configurable filtering, visual analysis, and structured investigation reporting capabilities relevant to SOC analysis, cyber threat intelligence, and incident response workflows.
Through this project, I strengthened my understanding of cybersecurity automation, indicator analysis, application development, functional testing, and technical documentation.
All investigation evidence used throughout this testing process was synthetic and does not represent confirmed malicious activity.
