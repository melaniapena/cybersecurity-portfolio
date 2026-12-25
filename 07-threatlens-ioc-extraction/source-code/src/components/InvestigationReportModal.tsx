import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Download, FileText, Plus, Trash2, X } from 'lucide-react';
import {
  buildExecutiveSummary,
  buildFactualNextSteps,
  buildReportFilename,
  exportReportPdf,
  generateReportMarkdown,
  type ReportMetadata,
} from '../lib/reportGenerator';
import type { DefangStyle, ExtractedIoc, ExtractionResult } from '../types/ioc';
import { getTypeTextColor } from './IocTable';

export interface InvestigationReportBuilderProps {
  selectedItems: ExtractedIoc[];
  allActiveItems: ExtractedIoc[];
  indicatorNotes: Record<string, string>;
  extraction: ExtractionResult;
  defangStyle: DefangStyle;
  excludePrivateIps: boolean;
  skipUrlDomains: boolean;
  applyAllowlist: boolean;
  mode: 'modal' | 'page';
  onClose?: () => void;
}

export function InvestigationReportBuilder({
  selectedItems,
  allActiveItems,
  indicatorNotes,
  extraction,
  defangStyle,
  excludePrivateIps,
  skipUrlDomains,
  applyAllowlist,
  mode,
  onClose,
}: InvestigationReportBuilderProps) {
  const todayIso = new Date().toISOString().slice(0, 10);

  const [caseName, setCaseName] = useState('');
  const [caseId, setCaseId] = useState(`TL-${todayIso.replace(/-/g, '')}-01`);
  const [analystName, setAnalystName] = useState('');
  const [analysisDate, setAnalysisDate] = useState(todayIso);
  const [investigationNotes, setInvestigationNotes] = useState('');
  const [scope, setScope] = useState<'selected' | 'all'>('selected');
  const [includeSourceLines, setIncludeSourceLines] = useState(true);
  const [includeIndicatorNotes, setIncludeIndicatorNotes] = useState(true);
  const [previewTab, setPreviewTab] = useState<'formatted' | 'markdown'>('formatted');
  const [copiedMd, setCopiedMd] = useState(false);

  const reportItems = scope === 'selected' ? selectedItems : allActiveItems;

  const [nextSteps, setNextSteps] = useState<string[]>(() =>
    buildFactualNextSteps(selectedItems.length > 0 ? selectedItems : allActiveItems)
  );
  const [newStepText, setNewStepText] = useState('');

  useEffect(() => {
    if (mode !== 'modal' || !onClose) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, onClose]);

  const metadata: ReportMetadata = useMemo(
    () => ({
      caseName,
      caseId,
      analystName,
      analysisDate,
      investigationNotes,
      nextSteps,
      includeSourceLines,
      includeIndicatorNotes,
    }),
    [
      caseName,
      caseId,
      analystName,
      analysisDate,
      investigationNotes,
      nextSteps,
      includeSourceLines,
      includeIndicatorNotes,
    ]
  );

  const reportInput = useMemo(
    () => ({
      metadata,
      items: reportItems,
      indicatorNotes,
      extraction,
      defangStyle,
      excludePrivateIps,
      skipUrlDomains,
      applyAllowlist,
    }),
    [
      metadata,
      reportItems,
      indicatorNotes,
      extraction,
      defangStyle,
      excludePrivateIps,
      skipUrlDomains,
      applyAllowlist,
    ]
  );

  const executiveSummary = useMemo(() => buildExecutiveSummary(reportInput), [reportInput]);
  const markdownReport = useMemo(() => generateReportMarkdown(reportInput), [reportInput]);

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(markdownReport);
      setCopiedMd(true);
      window.setTimeout(() => setCopiedMd(false), 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleDownloadMarkdown = () => {
    const blob = new Blob([markdownReport], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = buildReportFilename(metadata, 'md');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadPdf = () => {
    exportReportPdf(reportInput);
  };

  const handleAddStep = () => {
    const trimmed = newStepText.trim();
    if (!trimmed) return;
    setNextSteps((prev) => [...prev, trimmed]);
    setNewStepText('');
  };

  const contentPanel = (
    <div
      className={`bg-white dark:bg-[#151E2E] border border-slate-200 dark:border-slate-800/90 rounded-xl flex flex-col overflow-hidden ${
        mode === 'modal' ? 'w-full max-w-6xl max-h-[92vh] shadow-2xl' : 'w-full'
      }`}
    >
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800/90 flex items-center justify-between gap-4 shrink-0">
        <div>
          <h2
            id="report-modal-title"
            className="font-display text-base font-bold text-slate-900 dark:text-slate-50"
          >
            {mode === 'modal' ? 'Generate Investigation Report' : 'Investigation Report Builder'}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Compiles a formal cybersecurity report strictly from your extracted defanged indicators and entered case details—without inventing findings.
          </p>
        </div>
        {mode === 'modal' && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close report generator"
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Two-Column Body */}
      <div
        className={`flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 ${
          mode === 'modal' ? 'overflow-y-auto lg:overflow-hidden' : ''
        }`}
      >
        {/* Left Column: Case Details Form */}
        <div
          className={`lg:col-span-5 p-5 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800/90 space-y-4 bg-slate-50/50 dark:bg-[#111927] ${
            mode === 'modal' ? 'lg:overflow-y-auto' : ''
          }`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="sm:col-span-2">
              <label
                htmlFor="report-case-name"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Case Name
              </label>
              <input
                id="report-case-name"
                type="text"
                value={caseName}
                onChange={(e) => setCaseName(e.target.value)}
                placeholder="e.g. Phishing Wire Remittance Triage"
                className="w-full px-3 py-2 text-xs bg-white dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <label
                htmlFor="report-case-id"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Case ID
              </label>
              <input
                id="report-case-id"
                type="text"
                value={caseId}
                onChange={(e) => setCaseId(e.target.value)}
                placeholder="e.g. TL-20261205-01"
                className="w-full px-3 py-2 font-mono text-xs bg-white dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <label
                htmlFor="report-analysis-date"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Analysis Date
              </label>
              <input
                id="report-analysis-date"
                type="date"
                value={analysisDate}
                onChange={(e) => setAnalysisDate(e.target.value)}
                className="w-full px-3 py-2 font-mono text-xs bg-white dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="report-analyst-name"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Analyst Name
              </label>
              <input
                id="report-analyst-name"
                type="text"
                value={analystName}
                onChange={(e) => setAnalystName(e.target.value)}
                placeholder="e.g. Alex Rivera, SOC Tier 2"
                className="w-full px-3 py-2 text-xs bg-white dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="report-notes"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
            >
              Investigation Notes
            </label>
            <textarea
              id="report-notes"
              rows={4}
              value={investigationNotes}
              onChange={(e) => setInvestigationNotes(e.target.value)}
              placeholder="Summarize intake source, affected business unit, initial triage observations, or ticket links..."
              className="w-full px-3 py-2 text-xs leading-relaxed bg-white dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-sky-500 resize-y"
            />
          </div>

          {/* Scope & Table Inclusion Options */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800/80 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Indicator Scope
              </span>
              <div
                role="group"
                aria-label="Report indicator scope"
                className="inline-flex items-center p-0.5 rounded-lg bg-slate-200/80 dark:bg-[#0B1120] border border-slate-200/80 dark:border-slate-800"
              >
                <button
                  type="button"
                  onClick={() => setScope('selected')}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors tabular-nums ${
                    scope === 'selected'
                      ? 'bg-white dark:bg-[#1E293B] text-slate-900 dark:text-sky-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Selected ({selectedItems.length})
                </button>
                <button
                  type="button"
                  onClick={() => setScope('all')}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors tabular-nums ${
                    scope === 'all'
                      ? 'bg-white dark:bg-[#1E293B] text-slate-900 dark:text-sky-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  All Active ({allActiveItems.length})
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeSourceLines}
                  onChange={(e) => setIncludeSourceLines(e.target.checked)}
                  className="rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] text-sky-600 focus:ring-sky-500"
                />
                <span>Include source lines</span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeIndicatorNotes}
                  onChange={(e) => setIncludeIndicatorNotes(e.target.checked)}
                  className="rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] text-sky-600 focus:ring-sky-500"
                />
                <span>Include per-indicator notes</span>
              </label>
            </div>
          </div>

          {/* Editable Recommended Next Steps */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800/80 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Recommended Next Steps ({nextSteps.length})
              </span>
              <button
                type="button"
                onClick={() => setNextSteps(buildFactualNextSteps(reportItems))}
                className="text-[11px] font-medium text-sky-700 dark:text-sky-400 hover:underline underline-offset-2"
              >
                Reset from extracted types
              </button>
            </div>

            <div className="space-y-1.5">
              {nextSteps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <input
                    type="text"
                    value={step}
                    aria-label={`Recommended step ${idx + 1}`}
                    onChange={(e) =>
                      setNextSteps((prev) =>
                        prev.map((item, i) => (i === idx ? e.target.value : item))
                      )
                    }
                    className="flex-1 px-2.5 py-1.5 text-xs bg-white dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-200 focus:outline-none focus:border-sky-500"
                  />
                  <button
                    type="button"
                    aria-label={`Remove step ${idx + 1}`}
                    onClick={() => setNextSteps((prev) => prev.filter((_, i) => i !== idx))}
                    className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={newStepText}
                onChange={(e) => setNewStepText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddStep();
                  }
                }}
                placeholder="Add custom next step..."
                className="flex-1 px-2.5 py-1.5 text-xs bg-white dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
              />
              <button
                type="button"
                onClick={handleAddStep}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#151E2E] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Live Report Preview */}
        <div className="lg:col-span-7 flex flex-col min-h-0 bg-white dark:bg-[#151E2E]">
          <div className="px-5 py-2.5 border-b border-slate-200 dark:border-slate-800/90 flex items-center justify-between gap-3 shrink-0 bg-slate-50/70 dark:bg-[#111927]">
            <div
              role="tablist"
              aria-label="Report preview mode"
              className="inline-flex items-center p-0.5 rounded-lg bg-slate-200/80 dark:bg-[#0B1120] border border-slate-200/80 dark:border-slate-800"
            >
              <button
                role="tab"
                aria-selected={previewTab === 'formatted'}
                type="button"
                onClick={() => setPreviewTab('formatted')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                  previewTab === 'formatted'
                    ? 'bg-white dark:bg-[#1E293B] text-slate-900 dark:text-sky-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Document Preview
              </button>
              <button
                role="tab"
                aria-selected={previewTab === 'markdown'}
                type="button"
                onClick={() => setPreviewTab('markdown')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                  previewTab === 'markdown'
                    ? 'bg-white dark:bg-[#1E293B] text-slate-900 dark:text-sky-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Markdown Source
              </button>
            </div>

            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
              {buildReportFilename(metadata, 'pdf')}
            </span>
          </div>

          <div
            className={`flex-1 p-5 sm:p-6 ${
              mode === 'modal' ? 'overflow-y-auto' : 'overflow-x-auto'
            }`}
          >
            {previewTab === 'markdown' ? (
              <pre className="font-mono text-[12px] leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-wrap break-words select-all">
                <code>{markdownReport}</code>
              </pre>
            ) : (
              <article className="space-y-6 text-xs text-slate-700 dark:text-slate-300">
                <header className="pb-4 border-b border-slate-200 dark:border-slate-800/90 space-y-3">
                  <div className="text-[11px] font-semibold text-sky-700 dark:text-sky-400">
                    ThreatLens · Cybersecurity Investigation Report
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                    {caseName.trim() || 'Untitled Investigation'}
                  </h3>
                  <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                    <div>
                      <dt className="text-[11px] text-slate-500 dark:text-slate-400">Case ID</dt>
                      <dd className="mt-0.5 font-mono font-medium text-slate-900 dark:text-slate-100">
                        {caseId.trim() || 'Unassigned'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-slate-500 dark:text-slate-400">Analyst</dt>
                      <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                        {analystName.trim() || 'Unspecified'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                        Analysis Date
                      </dt>
                      <dd className="mt-0.5 font-mono font-medium tabular-nums text-slate-900 dark:text-slate-100">
                        {analysisDate || todayIso}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                        Defang Format
                      </dt>
                      <dd className="mt-0.5 font-mono font-medium text-slate-900 dark:text-slate-100">
                        {defangStyle}
                      </dd>
                    </div>
                  </dl>
                </header>

                <section className="space-y-2">
                  <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                    1. Executive Summary
                  </h4>
                  <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                    {executiveSummary}
                  </p>
                </section>

                <section className="space-y-2">
                  <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                    2. Analyst Notes
                  </h4>
                  <p className="leading-relaxed whitespace-pre-wrap text-slate-700 dark:text-slate-300">
                    {investigationNotes.trim() ||
                      'No overall investigation notes were recorded for this report.'}
                  </p>
                </section>

                <section className="space-y-2">
                  <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                    3. Extracted Indicators of Compromise ({reportItems.length})
                  </h4>
                  {reportItems.length === 0 ? (
                    <p className="text-slate-500 dark:text-slate-400 italic">
                      No indicators selected for inclusion.
                    </p>
                  ) : (
                    <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-x-auto">
                      <table className="w-full border-collapse text-left text-[11.5px]">
                        <thead className="bg-slate-50 dark:bg-[#0B1120] border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                          <tr>
                            <th className="py-2 px-3 font-medium">Type</th>
                            <th className="py-2 px-3 font-medium">Defanged Indicator</th>
                            <th className="py-2 px-3 font-medium text-right">Hits</th>
                            {includeSourceLines && (
                              <th className="py-2 px-3 font-medium">Lines</th>
                            )}
                            {includeIndicatorNotes && (
                              <th className="py-2 px-3 font-medium">Note</th>
                            )}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                          {reportItems.map((item) => (
                            <tr key={item.id}>
                              <td
                                className={`py-2 px-3 font-semibold whitespace-nowrap ${getTypeTextColor(
                                  item.type
                                )}`}
                              >
                                {item.typeLabel}
                              </td>
                              <td className="py-2 px-3 font-mono text-slate-900 dark:text-slate-100 break-all">
                                <code>{item.defanged}</code>
                              </td>
                              <td className="py-2 px-3 font-mono tabular-nums text-right text-slate-700 dark:text-slate-300">
                                {item.count}
                              </td>
                              {includeSourceLines && (
                                <td className="py-2 px-3 font-mono tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap">
                                  L{item.lines.slice(0, 4).join(', ')}
                                  {item.lines.length > 4 ? ` +${item.lines.length - 4}` : ''}
                                </td>
                              )}
                              {includeIndicatorNotes && (
                                <td className="py-2 px-3 text-slate-600 dark:text-slate-400">
                                  {(indicatorNotes[item.id] || '').trim() || '—'}
                                </td>
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>

                <section className="space-y-2">
                  <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                    4. Recommended Next Steps
                  </h4>
                  {nextSteps.filter((s) => s.trim()).length === 0 ? (
                    <p className="text-slate-500 dark:text-slate-400 italic">
                      No recommended next steps specified.
                    </p>
                  ) : (
                    <ol className="list-decimal pl-5 space-y-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
                      {nextSteps
                        .map((s) => s.trim())
                        .filter(Boolean)
                        .map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                    </ol>
                  )}
                </section>
              </article>
            )}
          </div>
        </div>
      </div>

      {/* Footer Export Bar */}
      <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-800/90 bg-slate-50/80 dark:bg-[#111927] flex flex-wrap items-center justify-between gap-3 shrink-0">
        <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          {reportItems.length} defanged {reportItems.length === 1 ? 'indicator' : 'indicators'} ready for export
        </span>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyMarkdown}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#151E2E] hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            {copiedMd ? (
              <>
                <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                <span>Copied Markdown</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy Markdown</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadMarkdown}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#151E2E] hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <FileText className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
            <span>Export Markdown (.md)</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-sky-600 hover:bg-sky-500 text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Export PDF (.pdf)</span>
          </button>
        </div>
      </div>
    </div>
  );

  if (mode === 'page') {
    return (
      <main className="max-w-[1360px] mx-auto px-4 sm:px-6 py-6 space-y-5">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Investigation Reports
          </h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Generate formal PDF and Markdown case reports directly from your extracted indicators and analyst notes.
          </p>
        </div>
        {contentPanel}
      </main>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/55 dark:bg-black/70 backdrop-blur-[1px]"
      />
      <div className="relative z-10 w-full max-w-6xl">{contentPanel}</div>
    </div>
  );
}
