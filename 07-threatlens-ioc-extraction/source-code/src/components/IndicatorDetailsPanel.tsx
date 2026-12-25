import { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ShieldOff,
  X,
} from 'lucide-react';
import type { DefangStyle, ExtractedIoc } from '../types/ioc';
import { getTypeTextColor } from './IocTable';

interface IndicatorDetailsPanelProps {
  item: ExtractedIoc;
  rawText: string;
  defangStyle: DefangStyle;
  note: string;
  onNoteChange: (note: string) => void;
  isSelectedForExport: boolean;
  onToggleSelectForExport: () => void;
  onQuickAllowlist: (item: ExtractedIoc) => void;
  onClose: () => void;
  currentIndex: number;
  totalCount: number;
  onNavigate: (direction: 'prev' | 'next') => void;
}

const QUICK_NOTE_CHIPS = [
  'C2 infrastructure',
  'Phishing landing',
  'Payload dropper',
  'Sender relay',
  'Needs verification',
];

function highlightTokenInLine(line: string, token: string): Array<{ text: string; match: boolean }> {
  if (!token) return [{ text: line, match: false }];
  const lowerLine = line.toLowerCase();
  const lowerToken = token.toLowerCase();
  const segments: Array<{ text: string; match: boolean }> = [];

  let cursor = 0;
  while (cursor < line.length) {
    const idx = lowerLine.indexOf(lowerToken, cursor);
    if (idx === -1) {
      segments.push({ text: line.slice(cursor), match: false });
      break;
    }
    if (idx > cursor) {
      segments.push({ text: line.slice(cursor, idx), match: false });
    }
    segments.push({ text: line.slice(idx, idx + token.length), match: true });
    cursor = idx + token.length;
  }

  return segments.length > 0 ? segments : [{ text: line, match: false }];
}

export function IndicatorDetailsPanel({
  item,
  rawText,
  defangStyle,
  note,
  onNoteChange,
  isSelectedForExport,
  onToggleSelectForExport,
  onQuickAllowlist,
  onClose,
  currentIndex,
  totalCount,
  onNavigate,
}: IndicatorDetailsPanelProps) {
  const [copiedField, setCopiedField] = useState<'defanged' | 'original' | null>(null);
  const [contextRadius, setContextRadius] = useState<1 | 2 | 4>(2);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const copyToClipboard = async (value: string, field: 'defanged' | 'original') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 1400);
    } catch {
      // Clipboard unavailable
    }
  };

  const allSourceLines = rawText.split(/\r?\n/);
  const observedRawForms = Array.from(new Set(item.occurrences.map((o) => o.rawMatch)));

  const canAllowlist =
    item.type === 'domain' ||
    item.type === 'ipv4' ||
    item.type === 'ipv6' ||
    item.type === 'url' ||
    item.type === 'email';

  const applyQuickNote = (snippet: string) => {
    const trimmed = note.trim();
    if (!trimmed) {
      onNoteChange(snippet);
      return;
    }
    if (trimmed.toLowerCase().includes(snippet.toLowerCase())) {
      return;
    }
    onNoteChange(`${trimmed}; ${snippet}`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Indicator details for ${item.defanged}`}
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Subtle backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/45 dark:bg-black/65 backdrop-blur-[1px] transition-opacity"
      />

      {/* Slide-over panel */}
      <aside className="relative z-10 w-full max-w-xl bg-white dark:bg-[#151E2E] border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col h-full">
        {/* Panel Header */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800/90 flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs">
              <span className={`font-semibold ${getTypeTextColor(item.type)}`}>
                {item.typeLabel}
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                {item.count} {item.count === 1 ? 'occurrence' : 'occurrences'}
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                {currentIndex + 1} of {totalCount}
              </span>
            </div>
            <h2 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-50 truncate">
              Indicator Details
            </h2>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              disabled={totalCount <= 1}
              onClick={() => onNavigate('prev')}
              title="Previous indicator"
              aria-label="Previous indicator"
              className="p-1.5 rounded-md text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              disabled={totalCount <= 1}
              onClick={() => onNavigate('next')}
              title="Next indicator"
              aria-label="Next indicator"
              className="p-1.5 rounded-md text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <span aria-hidden="true" className="mx-1 h-4 w-px bg-slate-200 dark:bg-slate-800" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close indicator details"
              className="p-1.5 rounded-md text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {/* Defanged & Original Values */}
          <section aria-label="Indicator values" className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  Defanged Value ({defangStyle})
                </span>
                <button
                  type="button"
                  onClick={() => copyToClipboard(item.defanged, 'defanged')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-sky-700 dark:text-sky-400 hover:underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded"
                >
                  {copiedField === 'defanged' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-teal-500" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy defanged</span>
                    </>
                  )}
                </button>
              </div>
              <div className="px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-800">
                <code className="block font-mono text-[13px] leading-relaxed text-slate-900 dark:text-sky-200 break-all select-all">
                  {item.defanged}
                </code>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    Original Value
                  </span>
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                    ·
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    Inert plain text (non-clickable)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard(item.canonical, 'original')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded"
                >
                  {copiedField === 'original' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy raw</span>
                    </>
                  )}
                </button>
              </div>
              <div className="px-3.5 py-2.5 rounded-lg bg-white dark:bg-[#0F1726] border border-slate-200 dark:border-slate-800">
                <code className="block font-mono text-[12.5px] leading-relaxed text-slate-700 dark:text-slate-300 break-all select-all">
                  {item.canonical}
                </code>
              </div>

              {observedRawForms.length > 1 && (
                <div className="pt-1 text-[11.5px] text-slate-500 dark:text-slate-400">
                  <span>Observed source variants deduplicated into this entry: </span>
                  <span className="font-mono text-slate-700 dark:text-slate-300 break-all">
                    {observedRawForms.join(' , ')}
                  </span>
                </div>
              )}
            </div>
          </section>

          {/* Structured Metadata Strip */}
          <section
            aria-label="Indicator metadata"
            className="py-3.5 border-y border-slate-200 dark:border-slate-800/90 grid grid-cols-3 gap-4"
          >
            <div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Indicator Type
              </div>
              <div className={`mt-1 text-xs font-semibold ${getTypeTextColor(item.type)}`}>
                {item.typeLabel}
                {item.isPrivateIp ? ' (Private)' : ''}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Occurrences
              </div>
              <div className="mt-1 font-mono text-xs font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {item.count}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Source Lines
              </div>
              <div className="mt-1 font-mono text-xs font-medium tabular-nums text-slate-800 dark:text-slate-200 break-words">
                {item.lines.map((l) => `L${l}`).join(', ')}
              </div>
            </div>
          </section>

          {/* Individual Analyst Notes */}
          <section aria-labelledby="panel-analyst-notes" className="space-y-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <label
                id="panel-analyst-notes"
                htmlFor="indicator-detail-note"
                className="text-xs font-semibold text-slate-900 dark:text-slate-100"
              >
                Analyst Notes
              </label>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Original evidence remains unchanged
              </span>
            </div>

            <textarea
              id="indicator-detail-note"
              rows={3}
              value={note}
              onChange={(e) => onNoteChange(e.target.value)}
              placeholder="Document triage context, verdict, attribution notes, or containment action for this indicator..."
              className="w-full px-3 py-2 text-xs leading-relaxed bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-sky-500 resize-y"
            />

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[11.5px]">
              <span className="text-slate-500 dark:text-slate-400">Quick insert:</span>
              {QUICK_NOTE_CHIPS.map((snippet, idx) => (
                <div key={snippet} className="inline-flex items-center gap-2.5">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                      /
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => applyQuickNote(snippet)}
                    className="font-medium text-sky-700 dark:text-sky-400 hover:text-teal-600 dark:hover:text-teal-300 hover:underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded"
                  >
                    {snippet}
                  </button>
                </div>
              ))}
              {note.trim() && (
                <>
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                    /
                  </span>
                  <button
                    type="button"
                    onClick={() => onNoteChange('')}
                    className="font-medium text-slate-500 hover:text-rose-700 dark:text-slate-400 dark:hover:text-rose-400 transition-colors"
                  >
                    Clear note
                  </button>
                </>
              )}
            </div>
          </section>

          {/* Surrounding Investigation Context (Read-Only) */}
          <section aria-labelledby="panel-surrounding-context" className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3
                  id="panel-surrounding-context"
                  className="text-xs font-semibold text-slate-900 dark:text-slate-100"
                >
                  Surrounding Investigation Data
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Read-only excerpts ({item.occurrences.length} of {item.count}{' '}
                  {item.count === 1 ? 'hit' : 'hits'} shown)
                </p>
              </div>

              <div
                role="group"
                aria-label="Context lines window"
                className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-[#0B1120] border border-slate-200/80 dark:border-slate-800"
              >
                {([1, 2, 4] as const).map((radius) => (
                  <button
                    key={radius}
                    type="button"
                    onClick={() => setContextRadius(radius)}
                    className={`px-2 py-0.5 text-[11px] font-medium rounded-md transition-colors tabular-nums ${
                      contextRadius === radius
                        ? 'bg-white dark:bg-[#1E293B] text-slate-900 dark:text-sky-300 shadow-xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    ±{radius} lines
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {item.occurrences.map((occ, occIdx) => {
                const startIdx = Math.max(0, occ.lineNumber - 1 - contextRadius);
                const endIdx = Math.min(allSourceLines.length - 1, occ.lineNumber - 1 + contextRadius);
                const contextSlice = allSourceLines.slice(startIdx, endIdx + 1);

                return (
                  <div
                    key={`${occ.lineNumber}-${occIdx}`}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50/70 dark:bg-[#0B1120]"
                  >
                    <div className="px-3 py-1.5 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400 bg-slate-100/70 dark:bg-[#111927]">
                      <span className="font-mono tabular-nums font-medium text-slate-700 dark:text-slate-300">
                        Line {occ.lineNumber}
                      </span>
                      <span className="font-mono truncate max-w-[260px]" title={occ.rawMatch}>
                        Matched: {occ.rawMatch}
                      </span>
                    </div>

                    <div className="py-1.5 font-mono text-[11.5px] leading-relaxed overflow-x-auto">
                      {contextSlice.map((ctxLine, offset) => {
                        const actualLineNum = startIdx + offset + 1;
                        const isMatchLine = actualLineNum === occ.lineNumber;
                        const segments = isMatchLine
                          ? highlightTokenInLine(ctxLine, occ.rawMatch)
                          : [{ text: ctxLine, match: false }];

                        return (
                          <div
                            key={actualLineNum}
                            className={`px-3 py-0.5 flex items-start gap-3 ${
                              isMatchLine
                                ? 'bg-sky-50/80 dark:bg-sky-500/12 text-slate-900 dark:text-slate-100'
                                : 'text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            <span
                              className={`shrink-0 w-8 text-right tabular-nums select-none ${
                                isMatchLine
                                  ? 'font-semibold text-sky-700 dark:text-sky-400'
                                  : 'text-slate-400 dark:text-slate-600'
                              }`}
                            >
                              {actualLineNum}
                            </span>
                            <span className="whitespace-pre-wrap break-all">
                              {segments.map((seg, segIdx) =>
                                seg.match ? (
                                  <mark
                                    key={segIdx}
                                    className="bg-amber-200/80 dark:bg-teal-500/25 text-slate-950 dark:text-teal-200 rounded-xs px-0.5"
                                  >
                                    {seg.text}
                                  </mark>
                                ) : (
                                  <span key={segIdx}>{seg.text || ' '}</span>
                                )
                              )}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Panel Footer Actions */}
        <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-800/90 bg-slate-50/80 dark:bg-[#111927] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={isSelectedForExport}
              onChange={onToggleSelectForExport}
              className="rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] text-sky-600 focus:ring-sky-500"
            />
            <span>Include in exports</span>
          </label>

          <div className="flex items-center gap-2">
            {canAllowlist && (
              <button
                type="button"
                onClick={() => {
                  onQuickAllowlist(item);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#151E2E] hover:text-amber-700 dark:hover:text-amber-400 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <ShieldOff className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Allowlist</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-sky-600 hover:bg-sky-500 text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              Done
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
