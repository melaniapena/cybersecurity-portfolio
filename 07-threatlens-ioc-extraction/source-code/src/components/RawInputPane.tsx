import { useRef, useState } from 'react';
import { Trash2, Upload } from 'lucide-react';
import { SAMPLE_DATASETS } from '../data/samples';
import type { DefangStyle } from '../types/ioc';

interface RawInputPaneProps {
  rawText: string;
  onChange: (value: string) => void;
  lineCount: number;
  charCount: number;
  totalRawHits: number;
  defangStyle: DefangStyle;
  onDefangStyleChange: (style: DefangStyle) => void;
  excludePrivateIps: boolean;
  onTogglePrivateIps: () => void;
  skipUrlDomains: boolean;
  onToggleSkipUrlDomains: () => void;
  applyAllowlist: boolean;
  onToggleApplyAllowlist: () => void;
  allowlistCount: number;
}

const DEFANG_PRESETS: Array<{ id: DefangStyle; label: string; hint: string }> = [
  { id: 'standard', label: 'Standard [.]', hint: 'hxxps://host[.]example' },
  { id: 'strict', label: 'Strict [:]', hint: 'hxxps[:]//host[.]example' },
  { id: 'parens', label: 'Parens (.)', hint: 'hxxps://host(.)example' },
];

export function RawInputPane({
  rawText,
  onChange,
  lineCount,
  charCount,
  totalRawHits,
  defangStyle,
  onDefangStyleChange,
  excludePrivateIps,
  onTogglePrivateIps,
  skipUrlDomains,
  onToggleSkipUrlDomains,
  applyAllowlist,
  onToggleApplyAllowlist,
  allowlistCount,
}: RawInputPaneProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);

  const readFile = (file: File) => {
    setFileError(null);
    if (file.size > 5 * 1024 * 1024) {
      setFileError('File exceeds 5 MB browser limit.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange(reader.result);
      }
    };
    reader.onerror = () => {
      setFileError('Unable to read file as plain text.');
    };
    reader.readAsText(file);
  };

  return (
    <section
      aria-label="Raw artifact input"
      className="flex flex-col bg-white dark:bg-[#151E2E] border border-slate-200 dark:border-slate-800/90 rounded-xl overflow-hidden min-h-[460px] lg:h-[calc(100vh-11.5rem)]"
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0];
        if (file) readFile(file);
      }}
    >
      {/* Pane header */}
      <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-slate-800/90 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
            Raw Investigation Evidence
          </h2>
          <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            <span>{lineCount.toLocaleString()} lines</span>
            <span aria-hidden="true">·</span>
            <span>{charCount.toLocaleString()} chars</span>
            <span aria-hidden="true">·</span>
            <span>{totalRawHits.toLocaleString()} raw matches</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <input
            ref={fileInputRef}
            type="file"
            accept=".txt,.log,.eml,.msg,.csv,.json,.md,.xml,.cef"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) readFile(file);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <Upload className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            <span>Import File</span>
          </button>
          <button
            type="button"
            disabled={!rawText}
            onClick={() => {
              setFileError(null);
              onChange('');
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-rose-700 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Quick sample bar */}
      <div className="px-4 sm:px-5 py-2 border-b border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#111927] flex items-center gap-3 text-xs overflow-x-auto">
        <span className="text-slate-500 dark:text-slate-400 shrink-0">Load sample:</span>
        {SAMPLE_DATASETS.map((sample, index) => (
          <div key={sample.id} className="flex items-center gap-3 shrink-0">
            {index > 0 && (
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                /
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                setFileError(null);
                onChange(sample.content);
              }}
              className="font-medium text-sky-700 dark:text-sky-400 hover:text-teal-600 dark:hover:text-teal-300 hover:underline underline-offset-2 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded"
            >
              {sample.id === 'phishing-email'
                ? 'Phishing Email'
                : sample.id === 'firewall-logs'
                  ? 'Firewall Logs'
                  : 'Triage Notes'}
            </button>
          </div>
        ))}
      </div>

      {fileError && (
        <div className="px-4 sm:px-5 py-2 text-xs text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 border-b border-rose-200 dark:border-rose-900">
          {fileError}
        </div>
      )}

      {/* Raw text input area */}
      <div className="relative flex-1 flex flex-col min-h-0">
        <textarea
          value={rawText}
          onChange={(e) => onChange(e.target.value)}
          spellCheck={false}
          aria-label="Paste raw investigation notes, firewall logs, or email headers"
          placeholder="Paste raw firewall logs, suspicious email headers, sandbox reports, or drop a .log / .eml / .txt file here.&#10;&#10;All URLs, IP addresses, domains, emails, and file hashes are extracted locally in your browser and automatically defanged."
          className={`flex-1 w-full p-4 sm:p-5 bg-transparent dark:bg-[#0F1726]/70 font-mono text-[12.5px] leading-relaxed text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 resize-none focus:outline-none transition-colors ${
            isDragging ? 'bg-sky-50/70 dark:bg-sky-950/40' : ''
          }`}
        />
        {isDragging && (
          <div className="pointer-events-none absolute inset-3 rounded-lg border-2 border-dashed border-sky-500 bg-sky-50/85 dark:bg-[#0B1120]/90 flex items-center justify-center">
            <span className="text-sm font-semibold text-sky-700 dark:text-sky-300">
              Drop log or email file to extract indicators
            </span>
          </div>
        )}
      </div>

      {/* Bottom extraction & defanging controls */}
      <div className="px-4 sm:px-5 py-3.5 border-t border-slate-200 dark:border-slate-800/90 bg-slate-50/80 dark:bg-[#111927] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
            Defang Notation
          </span>
          <div
            role="group"
            aria-label="Defang notation preset"
            className="inline-flex items-center p-0.5 rounded-lg bg-slate-200/80 dark:bg-[#0B1120] border border-slate-200/80 dark:border-slate-800"
          >
            {DEFANG_PRESETS.map((preset) => {
              const active = defangStyle === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  title={preset.hint}
                  onClick={() => onDefangStyleChange(preset.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                    active
                      ? 'bg-white dark:bg-[#1E293B] text-slate-900 dark:text-sky-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 border-t border-slate-200/70 dark:border-slate-800/80">
          <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={excludePrivateIps}
              onChange={onTogglePrivateIps}
              className="rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] text-sky-600 focus:ring-sky-500"
            />
            <span>Exclude private IPs (RFC1918)</span>
          </label>

          <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={skipUrlDomains}
              onChange={onToggleSkipUrlDomains}
              className="rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] text-sky-600 focus:ring-sky-500"
            />
            <span>Skip URL/email-nested domains</span>
          </label>

          <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={applyAllowlist}
              onChange={onToggleApplyAllowlist}
              className="rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] text-sky-600 focus:ring-sky-500"
            />
            <span>Apply allowlist ({allowlistCount})</span>
          </label>
        </div>
      </div>
    </section>
  );
}
