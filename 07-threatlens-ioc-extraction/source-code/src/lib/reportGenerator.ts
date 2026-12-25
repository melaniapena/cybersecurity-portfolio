import { jsPDF } from 'jspdf';
import type { DefangStyle, ExtractedIoc, ExtractionResult } from '../types/ioc';

export interface ReportMetadata {
  caseName: string;
  caseId: string;
  analystName: string;
  analysisDate: string;
  investigationNotes: string;
  nextSteps: string[];
  includeSourceLines: boolean;
  includeIndicatorNotes: boolean;
}

export interface ReportInput {
  metadata: ReportMetadata;
  items: ExtractedIoc[];
  indicatorNotes: Record<string, string>;
  extraction: ExtractionResult;
  defangStyle: DefangStyle;
  excludePrivateIps: boolean;
  skipUrlDomains: boolean;
  applyAllowlist: boolean;
}

/**
 * Deterministically builds factual, evidence-grounded recommended next steps
 * strictly based on which indicator types actually exist in the extracted dataset.
 * Never invents threat actors, malware families, or unverified findings.
 */
export function buildFactualNextSteps(items: ExtractedIoc[]): string[] {
  if (items.length === 0) {
    return [
      'Confirm the scope of the raw evidence and re-run extraction if additional logs or headers are collected.',
    ];
  }

  const hasUrls = items.some((i) => i.type === 'url');
  const hasDomains = items.some((i) => i.type === 'domain');
  const hasIps = items.some((i) => i.type === 'ipv4' || i.type === 'ipv6');
  const hasEmails = items.some((i) => i.type === 'email');
  const hasHashes = items.some(
    (i) => i.type === 'md5' || i.type === 'sha1' || i.type === 'sha256'
  );
  const hasCustom = items.some((i) => i.type === 'custom');

  const steps: string[] = [];

  if (hasUrls || hasDomains) {
    steps.push(
      'Query web proxy, secure web gateway, and recursive DNS logs for historical requests to the extracted URLs and domains.'
    );
  }
  if (hasIps) {
    steps.push(
      'Search firewall, VPN, and network flow telemetry for inbound or outbound traffic involving the extracted IP addresses.'
    );
  }
  if (hasHashes) {
    steps.push(
      'Sweep endpoint detection (EDR) and file telemetry for the extracted MD5, SHA-1, and SHA-256 digests to identify affected hosts.'
    );
  }
  if (hasEmails) {
    steps.push(
      'Review mail gateway logs to identify additional recipients or messages associated with the extracted email addresses.'
    );
  }
  if (hasCustom) {
    steps.push(
      'Validate custom-matched artifacts against internal ticketing, SIEM, or asset management records.'
    );
  }

  steps.push(
    'Validate each extracted indicator against internal allowlists and threat intelligence feeds prior to enforcing permanent blocks.'
  );
  steps.push(
    'Preserve the original unmodified investigation logs alongside this defanged report for case documentation and handoff.'
  );

  return steps;
}

/**
 * Generates a strictly factual executive summary paragraph derived only from
 * computed extraction counts and user-supplied case metadata.
 */
export function buildExecutiveSummary(input: ReportInput): string {
  const { items, extraction, defangStyle } = input;
  const typeSummaryParts: string[] = [];

  const countsByLabel = new Map<string, number>();
  for (const item of items) {
    countsByLabel.set(item.typeLabel, (countsByLabel.get(item.typeLabel) || 0) + 1);
  }
  for (const [label, count] of countsByLabel.entries()) {
    typeSummaryParts.push(`${count} ${label}`);
  }

  const breakdownSentence =
    typeSummaryParts.length > 0
      ? `The included indicator set comprises ${typeSummaryParts.join(', ')}.`
      : 'No active indicators were included in this report.';

  const suppressionSentence =
    extraction.filteredOutCount > 0
      ? ` ${extraction.filteredOutCount.toLocaleString()} additional unique ${
          extraction.filteredOutCount === 1 ? 'indicator was' : 'indicators were'
        } suppressed by active filtering or allowlist rules.`
      : '';

  return (
    `Regex-based extraction processed ${extraction.lineCount.toLocaleString()} source ` +
    `${extraction.lineCount === 1 ? 'line' : 'lines'} (${extraction.charCount.toLocaleString()} characters), ` +
    `identifying ${extraction.totalRawHits.toLocaleString()} raw pattern ` +
    `${extraction.totalRawHits === 1 ? 'match' : 'matches'} and collapsing ` +
    `${extraction.duplicatesRemoved.toLocaleString()} duplicate ` +
    `${extraction.duplicatesRemoved === 1 ? 'occurrence' : 'occurrences'}.${suppressionSentence} ` +
    `${items.length.toLocaleString()} unique ${
      items.length === 1 ? 'indicator is' : 'indicators are'
    } documented below using ${defangStyle} defanging notation so all network artifacts remain non-clickable. ` +
    breakdownSentence
  );
}

function escapeMdCell(text: string): string {
  return text.replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
}

export function buildReportFilename(metadata: ReportMetadata, ext: 'md' | 'pdf'): string {
  const rawBase = (metadata.caseId || metadata.caseName || 'investigation-report')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const base = rawBase || 'investigation-report';
  const datePart = (metadata.analysisDate || new Date().toISOString().slice(0, 10)).slice(0, 10);
  return `${base}-${datePart}.${ext}`;
}

export function generateReportMarkdown(input: ReportInput): string {
  const {
    metadata,
    items,
    indicatorNotes,
    extraction,
    defangStyle,
    excludePrivateIps,
    skipUrlDomains,
    applyAllowlist,
  } = input;

  const caseName = metadata.caseName.trim() || 'Untitled Investigation';
  const caseId = metadata.caseId.trim() || 'Unassigned';
  const analystName = metadata.analystName.trim() || 'Unspecified';
  const analysisDate = metadata.analysisDate.trim() || new Date().toISOString().slice(0, 10);
  const summary = buildExecutiveSummary(input);

  const lines: string[] = [];

  lines.push(`# Cybersecurity Investigation Report: ${caseName}`);
  lines.push('');
  lines.push('| Field | Value |');
  lines.push('| :--- | :--- |');
  lines.push(`| Case Name | ${escapeMdCell(caseName)} |`);
  lines.push(`| Case ID | ${escapeMdCell(caseId)} |`);
  lines.push(`| Analyst | ${escapeMdCell(analystName)} |`);
  lines.push(`| Analysis Date | ${escapeMdCell(analysisDate)} |`);
  lines.push(`| Defang Format | ${defangStyle} |`);
  lines.push(`| Indicators Documented | ${items.length} |`);
  lines.push('');

  lines.push('## 1. Executive Summary');
  lines.push('');
  lines.push(summary);
  lines.push('');

  lines.push('## 2. Extraction & Filtering Metrics');
  lines.push('');
  lines.push('| Metric | Count |');
  lines.push('| :--- | ---: |');
  lines.push(`| Source Lines Processed | ${extraction.lineCount} |`);
  lines.push(`| Raw Regex Matches | ${extraction.totalRawHits} |`);
  lines.push(`| Duplicates Collapsed | ${extraction.duplicatesRemoved} |`);
  lines.push(`| Suppressed — Private IPs (${excludePrivateIps ? 'Enabled' : 'Disabled'}) | ${extraction.suppressedPrivateIps} |`);
  lines.push(`| Suppressed — Nested URL/Email Domains (${skipUrlDomains ? 'Enabled' : 'Disabled'}) | ${extraction.suppressedNestedDomains} |`);
  lines.push(`| Suppressed — Allowlist Rules (${applyAllowlist ? 'Enabled' : 'Disabled'}) | ${extraction.suppressedAllowlist} |`);
  lines.push(`| Unique Indicators Included in Report | ${items.length} |`);
  lines.push('');

  lines.push('## 3. Analyst Notes');
  lines.push('');
  lines.push(
    metadata.investigationNotes.trim() ||
      '_No overall investigation notes were recorded for this report._'
  );
  lines.push('');

  lines.push('## 4. Extracted Indicators of Compromise (Defanged)');
  lines.push('');

  if (items.length === 0) {
    lines.push('_No indicators selected for inclusion._');
  } else {
    const headers = ['Type', 'Defanged Indicator', 'Hits'];
    const aligns = [':---', ':---', '---:'];
    if (metadata.includeSourceLines) {
      headers.push('Source Lines');
      aligns.push(':---');
    }
    if (metadata.includeIndicatorNotes) {
      headers.push('Analyst Note');
      aligns.push(':---');
    }

    lines.push(`| ${headers.join(' | ')} |`);
    lines.push(`| ${aligns.join(' | ')} |`);

    for (const item of items) {
      const row = [
        escapeMdCell(item.typeLabel),
        `\`${escapeMdCell(item.defanged)}\``,
        String(item.count),
      ];
      if (metadata.includeSourceLines) {
        const lineList =
          item.lines.length > 6
            ? `${item.lines.slice(0, 6).join(', ')} (+${item.lines.length - 6})`
            : item.lines.join(', ');
        row.push(lineList);
      }
      if (metadata.includeIndicatorNotes) {
        row.push(escapeMdCell((indicatorNotes[item.id] || '').trim() || '—'));
      }
      lines.push(`| ${row.join(' | ')} |`);
    }
  }
  lines.push('');

  lines.push('## 5. Recommended Next Steps');
  lines.push('');
  const validSteps = metadata.nextSteps.map((s) => s.trim()).filter(Boolean);
  if (validSteps.length === 0) {
    lines.push('_No recommended next steps specified._');
  } else {
    validSteps.forEach((step, idx) => {
      lines.push(`${idx + 1}. ${step}`);
    });
  }
  lines.push('');

  return lines.join('\n');
}

export function exportReportPdf(input: ReportInput): void {
  const {
    metadata,
    items,
    indicatorNotes,
    extraction,
    defangStyle,
    excludePrivateIps,
    skipUrlDomains,
    applyAllowlist,
  } = input;

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'letter',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 48;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  const caseName = metadata.caseName.trim() || 'Untitled Investigation';
  const caseId = metadata.caseId.trim() || 'Unassigned';
  const analystName = metadata.analystName.trim() || 'Unspecified';
  const analysisDate = metadata.analysisDate.trim() || new Date().toISOString().slice(0, 10);

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - margin - 24) {
      doc.addPage();
      y = margin;
    }
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(36);
    y += 8;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(15, 23, 42);
    doc.text(title, margin, y);
    y += 6;
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.75);
    doc.line(margin, y, pageWidth - margin, y);
    y += 14;
  };

  // Document Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(37, 99, 235);
  doc.text('CYBERSECURITY INVESTIGATION REPORT', margin, y);
  y += 18;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(15, 23, 42);
  const titleLines = doc.splitTextToSize(caseName, contentWidth) as string[];
  doc.text(titleLines, margin, y);
  y += titleLines.length * 22 + 4;

  // Metadata Box
  const metaBoxHeight = 52;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.75);
  doc.rect(margin, y, contentWidth, metaBoxHeight, 'FD');

  const colW = contentWidth / 4;
  const metaItems: Array<[string, string]> = [
    ['CASE ID', caseId],
    ['ANALYST', analystName],
    ['ANALYSIS DATE', analysisDate],
    ['DEFANG FORMAT', `${defangStyle} (${items.length} IoCs)`],
  ];

  metaItems.forEach(([label, value], i) => {
    const x = margin + i * colW + 10;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(label, x, y + 18);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    const clipped = doc.splitTextToSize(value, colW - 16) as string[];
    doc.text(clipped[0] || value, x, y + 34);
  });

  y += metaBoxHeight + 16;

  // 1. Executive Summary
  drawSectionHeading('1. Executive Summary');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(51, 65, 85);
  const summaryLines = doc.splitTextToSize(buildExecutiveSummary(input), contentWidth) as string[];
  for (const line of summaryLines) {
    ensureSpace(15);
    doc.text(line, margin, y);
    y += 14;
  }
  y += 6;

  // Metrics Strip
  ensureSpace(46);
  const metricCols = [
    ['Raw Matches', String(extraction.totalRawHits)],
    ['Duplicates Removed', String(extraction.duplicatesRemoved)],
    ['Suppressed', String(extraction.filteredOutCount)],
    ['Active Included', String(items.length)],
  ];
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.rect(margin, y, contentWidth, 38, 'FD');
  const mColW = contentWidth / 4;
  metricCols.forEach(([label, val], idx) => {
    const x = margin + idx * mColW + 10;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text(label, x, y + 14);
    doc.setFont('courier', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text(val, x, y + 29);
  });
  y += 46;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  const filterNote =
    `Active suppression rules — Private IPs: ${excludePrivateIps ? 'On' : 'Off'} (${extraction.suppressedPrivateIps}), ` +
    `URL/Email Nested Domains: ${skipUrlDomains ? 'On' : 'Off'} (${extraction.suppressedNestedDomains}), ` +
    `Allowlist: ${applyAllowlist ? 'On' : 'Off'} (${extraction.suppressedAllowlist}).`;
  const filterNoteLines = doc.splitTextToSize(filterNote, contentWidth) as string[];
  doc.text(filterNoteLines, margin, y);
  y += filterNoteLines.length * 12 + 8;

  // 2. Analyst Notes
  drawSectionHeading('2. Analyst Notes');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(51, 65, 85);
  const notesText =
    metadata.investigationNotes.trim() ||
    'No overall investigation notes were recorded for this report.';
  const noteLines = doc.splitTextToSize(notesText, contentWidth) as string[];
  for (const line of noteLines) {
    ensureSpace(15);
    doc.text(line, margin, y);
    y += 14;
  }
  y += 8;

  // 3. Extracted Indicators of Compromise (Defanged)
  drawSectionHeading('3. Extracted Indicators of Compromise (Defanged)');

  if (items.length === 0) {
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9.5);
    doc.setTextColor(100, 116, 139);
    doc.text('No indicators selected for inclusion.', margin, y);
    y += 18;
  } else {
    const colTypeW = 54;
    const colHitsW = 34;
    const colLinesW = metadata.includeSourceLines ? 66 : 0;
    const colNoteW = metadata.includeIndicatorNotes ? 120 : 0;
    const colIndW = contentWidth - colTypeW - colHitsW - colLinesW - colNoteW;

    const drawTableHeader = () => {
      ensureSpace(24);
      doc.setFillColor(241, 245, 249);
      doc.rect(margin, y - 10, contentWidth, 18, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(71, 85, 105);

      let cx = margin + 4;
      doc.text('Type', cx, y + 2);
      cx += colTypeW;
      doc.text('Defanged Indicator', cx, y + 2);
      cx += colIndW;
      doc.text('Hits', cx + colHitsW - 6, y + 2, { align: 'right' });
      cx += colHitsW;
      if (metadata.includeSourceLines) {
        doc.text('Lines', cx + 4, y + 2);
        cx += colLinesW;
      }
      if (metadata.includeIndicatorNotes) {
        doc.text('Analyst Note', cx + 4, y + 2);
      }
      y += 14;
    };

    drawTableHeader();

    for (const item of items) {
      doc.setFont('courier', 'normal');
      doc.setFontSize(8.2);
      const indLines = doc.splitTextToSize(item.defanged, colIndW - 8) as string[];

      const lineStr =
        item.lines.length > 4
          ? `L${item.lines.slice(0, 4).join(', ')} +${item.lines.length - 4}`
          : `L${item.lines.join(', ')}`;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      const srcLines = metadata.includeSourceLines
        ? (doc.splitTextToSize(lineStr, colLinesW - 8) as string[])
        : [];
      const rowNoteText = (indicatorNotes[item.id] || '').trim() || '—';
      const rowNoteLines = metadata.includeIndicatorNotes
        ? (doc.splitTextToSize(rowNoteText, colNoteW - 8) as string[])
        : [];

      const maxRowLines = Math.max(1, indLines.length, srcLines.length, rowNoteLines.length);
      const rowHeight = maxRowLines * 11 + 8;

      if (y + rowHeight > pageHeight - margin - 24) {
        doc.addPage();
        y = margin;
        drawTableHeader();
      }

      let cx = margin + 4;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(30, 41, 59);
      doc.text(item.typeLabel, cx, y + 4);
      cx += colTypeW;

      doc.setFont('courier', 'normal');
      doc.setFontSize(8.2);
      doc.setTextColor(15, 23, 42);
      doc.text(indLines, cx, y + 4);
      cx += colIndW;

      doc.setFont('courier', 'normal');
      doc.setFontSize(8.2);
      doc.setTextColor(51, 65, 85);
      doc.text(String(item.count), cx + colHitsW - 6, y + 4, { align: 'right' });
      cx += colHitsW;

      if (metadata.includeSourceLines) {
        doc.setFont('courier', 'normal');
        doc.setFontSize(7.8);
        doc.setTextColor(100, 116, 139);
        doc.text(srcLines, cx + 4, y + 4);
        cx += colLinesW;
      }

      if (metadata.includeIndicatorNotes) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(71, 85, 105);
        doc.text(rowNoteLines, cx + 4, y + 4);
      }

      y += rowHeight;
      doc.setDrawColor(241, 245, 249);
      doc.setLineWidth(0.5);
      doc.line(margin, y - 4, pageWidth - margin, y - 4);
    }
    y += 8;
  }

  // 4. Recommended Next Steps
  drawSectionHeading('4. Recommended Next Steps');
  const validSteps = metadata.nextSteps.map((s) => s.trim()).filter(Boolean);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(51, 65, 85);

  if (validSteps.length === 0) {
    ensureSpace(16);
    doc.text('No recommended next steps specified.', margin, y);
    y += 14;
  } else {
    validSteps.forEach((step, idx) => {
      const wrapped = doc.splitTextToSize(`${idx + 1}. ${step}`, contentWidth - 6) as string[];
      ensureSpace(wrapped.length * 13 + 6);
      doc.text(wrapped, margin, y);
      y += wrapped.length * 13 + 5;
    });
  }

  // Page Footer with Page Numbers
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p += 1) {
    doc.setPage(p);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.5);
    doc.line(margin, pageHeight - 32, pageWidth - margin, pageHeight - 32);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `ThreatLens · Case ${caseId} — Defanged Investigation Report (Inert Artifacts Only)`,
      margin,
      pageHeight - 20
    );
    doc.text(`Page ${p} of ${totalPages}`, pageWidth - margin, pageHeight - 20, {
      align: 'right',
    });
  }

  doc.save(buildReportFilename(metadata, 'pdf'));
}
