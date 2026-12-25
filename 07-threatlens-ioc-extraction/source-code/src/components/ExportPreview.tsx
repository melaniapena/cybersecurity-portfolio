import { AlertTriangle, Check, Copy, Download } from 'lucide-react';
import type {
  DefangStyle,
  JsonExportOptions,
  MarkdownExportOptions,
  OutputViewMode,
} from '../types/ioc';

interface ExportPreviewProps {
  mode: Exclude<OutputViewMode, 'table'>;
  content: string;
  selectedCount: number;
  defangStyle: DefangStyle;
  markdownOptions: MarkdownExportOptions;
  onMarkdownOptionsChange: (next: MarkdownExportOptions) => void;
  jsonOptions: JsonExportOptions;
  onJsonOptionsChange: (next: JsonExportOptions) => void;
  listDefangOutput: boolean;
  onListDefangChange: (defang: boolean) => void;
  copied: boolean;
  onCopy: () => void;
  onDownload: () => void;
}

export function ExportPreview({
  mode,
  content,
  selectedCount,
  defangStyle,
  markdownOptions,
  onMarkdownOptionsChange,
  jsonOptions,
  onJsonOptionsChange,
  listDefangOutput,
  onListDefangChange,
  copied,
  onCopy,
  onDownload,
}: ExportPreviewProps) {
  const isDefanged =
    mode === 'markdown'
      ? markdownOptions.defangOutput
      : mode === 'json'
        ? jsonOptions.defangOutput
        : listDefangOutput;

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Format-specific options bar */}
      <div className="px-4 sm:px-5 py-2.5 border-b border-slate-200 dark:border-slate-800/90 bg-slate-50/70 dark:bg-[#111927] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-700 dark:text-slate-300">
          {mode === 'markdown' && (
            <>
              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={markdownOptions.includeType}
                  onChange={(e) =>
                    onMarkdownOptionsChange({ ...markdownOptions, includeType: e.target.checked })
                  }
                  className="rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] text-sky-600 focus:ring-sky-500"
                />
                <span>Type</span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={markdownOptions.includeCount}
                  onChange={(e) =>
                    onMarkdownOptionsChange({ ...markdownOptions, includeCount: e.target.checked })
                  }
                  className="rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] text-sky-600 focus:ring-sky-500"
                />
                <span>Hits</span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={markdownOptions.includeLines}
                  onChange={(e) =>
                    onMarkdownOptionsChange({ ...markdownOptions, includeLines: e.target.checked })
                  }
                  className="rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] text-sky-600 focus:ring-sky-500"
                />
                <span>Lines</span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={markdownOptions.includeNotes}
                  onChange={(e) =>
                    onMarkdownOptionsChange({ ...markdownOptions, includeNotes: e.target.checked })
                  }
                  className="rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] text-sky-600 focus:ring-sky-500"
                />
                <span>Notes</span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={markdownOptions.includeHeaderSummary}
                  onChange={(e) =>
                    onMarkdownOptionsChange({
                      ...markdownOptions,
                      includeHeaderSummary: e.target.checked,
                    })
                  }
                  className="rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] text-sky-600 focus:ring-sky-500"
                />
                <span>Heading</span>
              </label>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                |
              </span>
              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none font-medium">
                <input
                  type="checkbox"
                  checked={markdownOptions.defangOutput}
                  onChange={(e) =>
                    onMarkdownOptionsChange({ ...markdownOptions, defangOutput: e.target.checked })
                  }
                  className="rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] text-sky-600 focus:ring-sky-500"
                />
                <span>Defanged ({defangStyle})</span>
              </label>
            </>
          )}

          {mode === 'json' && (
            <>
              <div
                role="group"
                aria-label="JSON structure"
                className="inline-flex items-center p-0.5 rounded-lg bg-slate-200/80 dark:bg-[#0B1120] border border-slate-200/80 dark:border-slate-800"
              >
                <button
                  type="button"
                  onClick={() => onJsonOptionsChange({ ...jsonOptions, structure: 'flat' })}
                  className={`px-2 py-0.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    jsonOptions.structure === 'flat'
                      ? 'bg-white dark:bg-[#1E293B] text-slate-900 dark:text-sky-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Flat Array
                </button>
                <button
                  type="button"
                  onClick={() => onJsonOptionsChange({ ...jsonOptions, structure: 'grouped' })}
                  className={`px-2 py-0.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    jsonOptions.structure === 'grouped'
                      ? 'bg-white dark:bg-[#1E293B] text-slate-900 dark:text-sky-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Grouped by Type
                </button>
              </div>

              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={jsonOptions.pretty}
                  onChange={(e) =>
                    onJsonOptionsChange({ ...jsonOptions, pretty: e.target.checked })
                  }
                  className="rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] text-sky-600 focus:ring-sky-500"
                />
                <span>Pretty</span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={jsonOptions.includeMetadata}
                  onChange={(e) =>
                    onJsonOptionsChange({ ...jsonOptions, includeMetadata: e.target.checked })
                  }
                  className="rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] text-sky-600 focus:ring-sky-500"
                />
                <span>Metadata</span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={jsonOptions.includeLines}
                  onChange={(e) =>
                    onJsonOptionsChange({ ...jsonOptions, includeLines: e.target.checked })
                  }
                  className="rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] text-sky-600 focus:ring-sky-500"
                />
                <span>Lines</span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none font-medium">
                <input
                  type="checkbox"
                  checked={jsonOptions.defangOutput}
                  onChange={(e) =>
                    onJsonOptionsChange({ ...jsonOptions, defangOutput: e.target.checked })
                  }
                  className="rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] text-sky-600 focus:ring-sky-500"
                />
                <span>Defanged</span>
              </label>
            </>
          )}

          {mode === 'list' && (
            <>
              <span className="text-slate-500 dark:text-slate-400">
                One indicator per line for SIEM or firewall blocklists
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none font-medium">
                <input
                  type="checkbox"
                  checked={listDefangOutput}
                  onChange={(e) => onListDefangChange(e.target.checked)}
                  className="rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] text-sky-600 focus:ring-sky-500"
                />
                <span>Defanged ({defangStyle})</span>
              </label>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={selectedCount === 0}
            onClick={onDownload}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#151E2E] hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              Download .{mode === 'markdown' ? 'md' : mode === 'json' ? 'json' : 'txt'}
            </span>
          </button>
          <button
            type="button"
            disabled={selectedCount === 0}
            onClick={onCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 disabled:opacity-40 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Warning if user explicitly turns off defanging */}
      {!isDefanged && (
        <div className="px-4 sm:px-5 py-2 text-xs text-amber-800 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/50 border-b border-amber-200 dark:border-amber-900 flex items-center gap-2">
          <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>
            Defanging is disabled for this export. Output contains raw, unescaped URLs and hosts—verify before pasting into tickets or chat.
          </span>
        </div>
      )}

      {/* Copy-paste-ready monospace block */}
      <div className="flex-1 overflow-auto p-4 sm:p-5 bg-white dark:bg-[#0F1726]/70">
        <pre className="font-mono text-[12.5px] leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre overflow-x-auto select-all">
          <code>{content}</code>
        </pre>
      </div>
    </div>
  );
}
