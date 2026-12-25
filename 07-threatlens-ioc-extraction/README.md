# ThreatLens — IoC Extractor & Defanger

![React](https://img.shields.io/badge/React-Frontend-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-Application-3178C6)
![Cybersecurity](https://img.shields.io/badge/Cybersecurity-SOC%20%7C%20DFIR-172554)
![Testing](https://img.shields.io/badge/Functional%20Testing-9%2F10%20Passed-success)
![Evidence](https://img.shields.io/badge/Evidence-Synthetic-orange)

## Project Overview

ThreatLens is a cybersecurity investigation and automation application designed to streamline the extraction, classification, normalization, and defanging of potential Indicators of Compromise (IoCs) from unstructured security evidence.

Developed using Google AI Studio, the application supports workflows relevant to Security Operations Centers (SOCs), digital forensics, incident response, and cyber threat intelligence.

I developed this project to explore how cybersecurity automation can reduce repetitive manual analysis while improving the organization, consistency, and documentation of investigative findings.

**[Launch ThreatLens — Interactive Application](https://ai.studio/apps/4060206a-7256-4fb9-8853-f3bbab92468d)**

## Application Preview

![ThreatLens Workbench](screenshots/01-basic-extraction.PNG)

## Key Features

### Automated Indicator Extraction

- IPv4 addresses
- Domain names
- URLs
- Email addresses
- MD5 hashes
- SHA-1 hashes
- SHA-256 hashes

### Indicator Processing

- Automated deduplication and normalization
- Standard, strict, and parentheses defanging formats
- RFC 1918 private IP address filtering
- Configurable domain and IP allowlists
- Nested indicator suppression
- Indicator occurrence tracking
- Source line references
- Individual indicator annotations

### Investigation and Reporting

- Interactive security analysis dashboard
- Indicator classification and distribution
- Investigation metadata and analyst notes
- Automated PDF investigation reports
- Markdown, JSON, and plain text output options
- Built-in synthetic investigation datasets

## Technical Architecture

ThreatLens uses a modular application architecture that separates the user interface, indicator processing engine, data models, and report generation logic.

| Technology | Purpose |
|---|---|
| React | Interactive application interface |
| TypeScript | Typed application logic and data models |
| Vite | Development and build tooling |
| Tailwind CSS | Interface styling |
| Regular Expressions | Indicator extraction and pattern matching |
| jsPDF | Automated PDF report generation |
| Lucide React | Interface icons |
| Google AI Studio | AI-assisted application development |

The current indicator extraction functionality uses local, rule-based application logic rather than relying on AI-generated indicator classification.

### Processing Workflow

```mermaid
flowchart TD
    A[Raw Security Evidence] --> B[Pattern Extraction]
    B --> C[Indicator Validation]
    C --> D[Normalization and Deduplication]
    D --> E[Configurable Filtering]
    E --> F[Defanging]
    F --> G[Analysis Dashboard]
    G --> H[Analyst Review]
    H --> I[Investigation Report and Exports]
```

## Simulated Investigation Scenarios

### 1. Phishing Email Analysis

ThreatLens was tested against a synthetic phishing email containing suspicious URLs, sender addresses, authentication failures, attachment hashes, and network indicators.
The application successfully extracted seven active unique indicators while suppressing seven unnecessary or filtered indicators.

![Phishing Analysis](screenshots/13-phishing-analysis-dashboard.PNG)

[View Synthetic Phishing Email](sample-data/phishing-email.txt)

### 2. Firewall Log Analysis

Simulated firewall logs were processed to identify repeated network indicators, suspicious connections, DNS queries, and download URLs.

| Metric | Result |
|---|---:|
| Raw Pattern Matches | 17 |
| Duplicate Matches Collapsed | 8 |
| Suppressed Unique Indicators | 5 |
| Active Unique Indicators | 4 |
| Reduction in Indicator Volume | 76.5% |

The application demonstrated its ability to consolidate repetitive evidence into a smaller, more manageable set of indicators for analyst review.

![Firewall Log Analysis](screenshots/15-firewall-analysis-dashboard.PNG)

[View Synthetic Firewall Logs](sample-data/firewall-logs.txt)

### 3. Investigation Report Generation

ThreatLens generates structured PDF investigation reports containing investigation metadata, executive summaries, analyst observations, defanged indicators, source references, and recommended investigative actions.

![Investigation Report](screenshots/02-investigation-report.PNG)

[View Sample Investigation Report](reports/TL-TEST-001-Investigation-Report.pdf)

## Functional Testing and Validation

Ten functional testing categories were evaluated using controlled synthetic evidence.

| Test Category | Status |
|---|---|
| Basic IoC Extraction | PASS |
| Defanging Formats | PASS |
| Deduplication and Normalization | PASS |
| Private IP Filtering | PASS |
| Allowlist Filtering | PASS |
| Phishing Email Analysis | PASS |
| Firewall Log Analysis | PASS |
| Investigation Report Generation | PASS |
| Output Formats | PARTIAL |
| Input Validation and Edge Cases | PASS |

### Validation Summary

- 10 functional testing categories
- 9 fully passed categories
- 1 partially validated category
- 0 failed categories
- 21 documented testing screenshots
- 8 reproducible synthetic test datasets
- 3 defanging formats evaluated
- 3 output preview formats evaluated

Complete JSON syntax validation and downloadable output file verification remain outstanding.

[View Full Testing and Validation Documentation](documentation/testing-and-validation.md)

## Repository Structure

```text
07-threatlens-ioc-extraction/
├── README.md
├── documentation/
│   └── testing-and-validation.md
├── reports/
│   └── Sample Investigation Report
├── sample-data/
│   └── Synthetic Testing Datasets
├── screenshots/
│   └── Functional Testing Evidence
└── source-code/
    ├── package.json
    ├── vite.config.ts
    ├── tsconfig.json
    └── src/
        ├── App.tsx
        ├── components/
        ├── data/
        ├── lib/
        │   ├── iocEngine.ts
        │   └── reportGenerator.ts
        └── types/
```

## Source Code

The application source code is available for technical review.

| Component | Description |
|---|---|
| [IoC Engine](source-code/src/lib/iocEngine.ts) | Indicator extraction, normalization, deduplication, and filtering |
| [Report Generator](source-code/src/lib/reportGenerator.ts) | Automated investigation report generation |
| [Data Models](source-code/src/types/ioc.ts) | Structured indicator definitions |
| [Analysis Dashboard](source-code/src/components/AnalysisDashboardView.tsx) | Investigation analytics and visualization |
| [Allowlist Configuration](source-code/src/components/AllowlistView.tsx) | Configurable indicator filtering |
| [Export Preview](source-code/src/components/ExportPreview.tsx) | Structured investigation output |
| [Sample Datasets](source-code/src/data/samples.ts) | Built-in investigation examples |

[Browse Application Source Code](source-code/)

## Running Locally

Requirements: Node.js and npm.

```bash
git clone https://github.com/melaniapena/cybersecurity-portfolio.git
cd cybersecurity-portfolio/07-threatlens-ioc-extraction/source-code
npm install
npm run dev
```

Open the local development URL displayed in the terminal.

## Cybersecurity Applications

ThreatLens demonstrates concepts applicable to:

- SOC alert triage
- Phishing email investigations
- Network security monitoring
- Cyber threat intelligence collection
- Digital forensic evidence organization
- Incident response documentation
- Indicator sharing and reporting
- Security workflow automation

The application is designed to support analyst workflows rather than replace professional judgment or independent threat verification.

## Skills Demonstrated

- Cybersecurity automation
- Indicator of Compromise analysis
- Cyber threat intelligence
- Network security analysis
- Phishing investigation
- Digital forensic reporting
- AI-assisted application development
- Functional testing and validation
- Data normalization and filtering
- Technical documentation
- Security analytics visualization

## Limitations and Future Improvements

- Automated regression testing
- Expanded IPv6 support
- Additional malformed input and boundary testing
- External threat intelligence integration
- Improved local time zone handling
- Complete export file validation
- Performance testing with larger datasets
- Additional application security testing

## Ethical and Security Considerations

All investigation evidence used throughout this project is synthetic and intended for educational and demonstration purposes.

Extracted indicators represent potential investigative artifacts and should not be interpreted as independently verified malicious activity.

The application does not replace professional investigative judgment, validated threat intelligence, or established evidence-handling procedures.

## Author

**Melania Peña**

University of Scranton

- B.S. in Cybercrime & Homeland Security — Expected 2027
- Minor in Computer Science
- M.S. in Cybercrime and Investigations — Expected May 2028

Professional interests include digital forensics, security operations, cyber threat intelligence, incident response, and cybersecurity automation.

[LinkedIn](https://www.linkedin.com/in/melania-pena/) |
[Cybersecurity Portfolio](https://github.com/melaniapena/cybersecurity-portfolio)

