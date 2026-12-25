import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { ALLOWLIST_PRESETS } from '../data/samples';
import { refangValue } from '../lib/iocEngine';

interface AllowlistViewProps {
  allowlist: string[];
  applyAllowlist: boolean;
  onToggleApplyAllowlist: () => void;
  onAddEntries: (entries: string[]) => void;
  onRemoveEntry: (entry: string) => void;
  onClearAllowlist: () => void;
}

export function AllowlistView({
  allowlist,
  applyAllowlist,
  onToggleApplyAllowlist,
  onAddEntries,
  onRemoveEntry,
  onClearAllowlist,
}: AllowlistViewProps) {
  const [inputValue, setInputValue] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = inputValue
      .split(/[\r\n,]+/)
      .map((s) => refangValue(s.trim()).toLowerCase())
      .filter(Boolean);
    if (parsed.length === 0) return;
    onAddEntries(parsed);
    setInputValue('');
  };

  return (
    <main className="max-w-[1040px] mx-auto px-4 sm:px-6 py-6 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800/90">
        <div className="max-w-xl">
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Benign Allowlist
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Suppress known-good domains, mail relays, XML schemas, or public resolver IPs so they stay out of your extracted table and reports. Subdomains of allowlisted domains are suppressed automatically.
          </p>
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={applyAllowlist}
            onChange={onToggleApplyAllowlist}
            className="rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] text-sky-600 focus:ring-sky-500"
          />
          <span>Apply allowlist during extraction</span>
        </label>
      </div>

      {/* Add entries form */}
      <form
        onSubmit={handleAdd}
        className="p-5 bg-white dark:bg-[#151E2E] border border-slate-200 dark:border-slate-800/90 rounded-xl space-y-3"
      >
        <label
          htmlFor="allowlist-input"
          className="block text-xs font-medium text-slate-700 dark:text-slate-300"
        >
          Add domains or IP addresses (comma or newline separated; bracketed entries are normalized automatically)
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="allowlist-input"
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="e.g. corp-internal.example, 8.8.8.8, protection.outlook.com"
            className="flex-1 px-3 py-2 font-mono text-xs bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-sky-600 text-white hover:bg-sky-500 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Add to Allowlist</span>
          </button>
        </div>
      </form>

      {/* Preset packs */}
      <section aria-labelledby="presets-heading" className="space-y-3">
        <h2 id="presets-heading" className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          Common Infrastructure Presets
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ALLOWLIST_PRESETS.map((preset) => (
            <div
              key={preset.name}
              className="p-4 bg-white dark:bg-[#151E2E] border border-slate-200 dark:border-slate-800/90 rounded-xl flex flex-col justify-between gap-3"
            >
              <div>
                <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {preset.name}
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {preset.description}
                </p>
                <p className="mt-2 font-mono text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {preset.entries.join(', ')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onAddEntries(preset.entries)}
                className="self-start text-xs font-medium text-sky-700 dark:text-sky-400 hover:text-teal-600 dark:hover:text-teal-300 hover:underline underline-offset-2"
              >
                Add {preset.entries.length} entries
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Active allowlist table */}
      <section aria-labelledby="active-allowlist-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <h2
            id="active-allowlist-heading"
            className="text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums"
          >
            Active Entries ({allowlist.length})
          </h2>
          {allowlist.length > 0 && (
            <button
              type="button"
              onClick={onClearAllowlist}
              className="text-xs font-medium text-slate-500 hover:text-rose-700 dark:text-slate-400 dark:hover:text-rose-400 transition-colors"
            >
              Remove all
            </button>
          )}
        </div>

        {allowlist.length === 0 ? (
          <div className="py-10 text-center border border-slate-200 dark:border-slate-800/90 rounded-xl bg-white dark:bg-[#151E2E]">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Your allowlist is empty. All extracted domains and IPs will be shown in the workbench.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 dark:divide-slate-800/80 border border-slate-200 dark:border-slate-800/90 rounded-xl bg-white dark:bg-[#151E2E] overflow-hidden">
            {allowlist.map((entry) => (
              <div
                key={entry}
                className="px-4 py-2.5 flex items-center justify-between gap-4 text-xs"
              >
                <code className="font-mono text-slate-800 dark:text-slate-200">{entry}</code>
                <button
                  type="button"
                  onClick={() => onRemoveEntry(entry)}
                  aria-label={`Remove ${entry} from allowlist`}
                  className="p-1 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
