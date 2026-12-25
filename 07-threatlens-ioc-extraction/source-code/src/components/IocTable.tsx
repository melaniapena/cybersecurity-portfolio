import { useState } from 'react';
import { Check, Copy, PanelRightOpen, ShieldOff } from 'lucide-react';
import type { ExtractedIoc, IocType } from '../types/ioc';

interface IocTableProps {
  items: ExtractedIoc[];
  selectedIds: Set<string>;
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
  activeDetailId: string | null;
  onInspectIndicator: (item: ExtractedIoc) => void;
  notes: Record<string, string>;
  onNoteChange: (id: string, note: string) => void;
  onQuickAllowlist: (item: ExtractedIoc) => void;
  hasRawInput: boolean;
  onLoadDefaultSample: () => void;
  onClearFilters: () => void;
  isFiltered: boolean;
}

export function getTypeTextColor(type: IocType): string {
  switch (type) {
    case 'url':
      return 'text-rose-700 dark:text-rose-400';
    case 'ipv4':
      return 'text-amber-700 dark:text-amber-400';
    case 'ipv6':
      return 'text-orange-700 dark:text-orange-400';
    case 'domain':
      return 'text-sky-700 dark:text-sky-400';
    case 'email':
      return 'text-teal-700 dark:text-teal-400';
    case 'sha256':
    case 'sha1':
    case 'md5':
      return 'text-slate-600 dark:text-slate-300';
    default:
      return 'text-indigo-700 dark:text-indigo-400';
  }
}

export function IocTable({
  items,
  selectedIds,
  onToggleSelect,
  onToggleSelectAll,
  activeDetailId,
  onInspectIndicator,
  notes,
  onNoteChange,
  onQuickAllowlist,
  hasRawInput,
  onLoadDefaultSample,
  onClearFilters,
  isFiltered,
}: IocTableProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const allSelected = items.length > 0 && items.every((item) => selectedIds.has(item.id));
  const someSelected = items.some((item) => selectedIds.has(item.id)) && !allSelected;

  const copySingle = async (item: ExtractedIoc) => {
    try {
      await navigator.clipboard.writeText(item.defanged);
      setCopiedId(item.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === item.id ? null : prev));
      }, 1400);
    } catch {
      // Fallback ignored if clipboard denied
    }
  };

  if (items.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16 text-center">
        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          {!hasRawInput
            ? 'No investigation text provided yet'
            : isFiltered
              ? 'No indicators match the active filters'
              : 'No indicators detected in this input'}
        </p>
        <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {!hasRawInput
            ? 'Paste raw firewall logs, suspicious email headers, or incident notes on the left to extract, deduplicate, and defang IP addresses, URLs, domains, and hashes.'
            : isFiltered
              ? 'Adjust your search query, type filter, private IP exclusion, or allowlist rules to view suppressed indicators.'
              : 'Check that the relevant extraction patterns are enabled in Regex Rules, or paste logs containing IPs, URLs, domains, emails, or MD5/SHA hashes.'}
        </p>
        <div className="mt-5 flex items-center gap-3">
          {!hasRawInput ? (
            <button
              type="button"
              onClick={onLoadDefaultSample}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-sky-600 text-white hover:bg-sky-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              Load Phishing Sample
            </button>
          ) : isFiltered ? (
            <button
              type="button"
              onClick={onClearFilters}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-sky-600 text-white hover:bg-slate-800 dark:hover:bg-sky-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              Reset View Filters
            </button>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto">
      <table className="w-full border-collapse text-left">
        <thead className="sticky top-0 z-10 bg-slate-50 dark:bg-[#111927] border-b border-slate-200 dark:border-slate-800/90">
          <tr className="text-xs font-medium text-slate-500 dark:text-slate-400">
            <th scope="col" className="w-10 py-2.5 pl-4 pr-2">
              <input
                type="checkbox"
                aria-label="Select all visible indicators"
                checked={allSelected}
                ref={(el) => {
                  if (el) el.indeterminate = someSelected;
                }}
                onChange={onToggleSelectAll}
                className="rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] text-sky-600 focus:ring-sky-500"
              />
            </th>
            <th scope="col" className="py-2.5 px-2 w-24">
              Type
            </th>
            <th scope="col" className="py-2.5 px-3">
              Defanged Indicator
            </th>
            <th scope="col" className="py-2.5 px-3 text-right w-14">
              Hits
            </th>
            <th scope="col" className="py-2.5 px-3 w-24 hidden sm:table-cell">
              Lines
            </th>
            <th scope="col" className="py-2.5 px-3 w-40 hidden 2xl:table-cell">
              Analyst Note
            </th>
            <th scope="col" className="py-2.5 pl-2 pr-4 text-right w-24">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/75 text-xs">
          {items.map((item) => {
            const isSelected = selectedIds.has(item.id);
            const isActiveDetail = activeDetailId === item.id;
            const isCopied = copiedId === item.id;
            const canAllowlist =
              item.type === 'domain' ||
              item.type === 'ipv4' ||
              item.type === 'ipv6' ||
              item.type === 'url' ||
              item.type === 'email';

            const lineSummary =
              item.lines.length > 3
                ? `L${item.lines.slice(0, 3).join(', ')} +${item.lines.length - 3}`
                : `L${item.lines.join(', ')}`;

            return (
              <tr
                key={item.id}
                onClick={() => onInspectIndicator(item)}
                className={`group cursor-pointer transition-colors ${
                  isActiveDetail
                    ? 'bg-sky-50/80 dark:bg-sky-500/12'
                    : isSelected
                      ? 'bg-white dark:bg-[#151E2E] hover:bg-slate-50/90 dark:hover:bg-[#1B263B]'
                      : 'bg-slate-50/50 dark:bg-[#111927]/70 opacity-55 hover:opacity-85'
                }`}
              >
                <td
                  className="py-2.5 pl-4 pr-2 align-middle"
                  onClick={(e) => e.stopPropagation()}
                >
                  <input
                    type="checkbox"
                    aria-label={`Include ${item.defanged} in exports`}
                    checked={isSelected}
                    onChange={() => onToggleSelect(item.id)}
                    className="rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] text-sky-600 focus:ring-sky-500"
                  />
                </td>

                <td className="py-2.5 px-2 align-middle whitespace-nowrap">
                  <span className={`font-semibold ${getTypeTextColor(item.type)}`}>
                    {item.typeLabel}
                  </span>
                  {item.isPrivateIp && (
                    <span className="ml-1.5 text-[11px] text-slate-400 dark:text-slate-500">
                      · priv
                    </span>
                  )}
                </td>

                <td className="py-2.5 px-3 align-middle max-w-[300px] sm:max-w-[400px]">
                  {/* Strictly inert button + <code> text — NEVER a clickable <a> link */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onInspectIndicator(item);
                    }}
                    className="text-left w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded"
                  >
                    <code
                      className="block font-mono text-[12.5px] text-slate-900 dark:text-slate-100 group-hover:text-sky-700 dark:group-hover:text-sky-300 break-all transition-colors"
                      title="Open indicator details"
                    >
                      {item.defanged}
                    </code>
                    {item.wasAlreadyDefanged && (
                      <span className="text-[11px] text-slate-400 dark:text-slate-500">
                        Normalized from defanged input
                      </span>
                    )}
                  </button>
                </td>

                <td className="py-2.5 px-3 align-middle text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                  {item.count}
                </td>

                <td className="py-2.5 px-3 align-middle hidden sm:table-cell whitespace-nowrap font-mono text-[11.5px] tabular-nums text-slate-500 dark:text-slate-400">
                  {lineSummary}
                </td>

                <td
                  className="py-2 px-3 align-middle hidden 2xl:table-cell"
                  onClick={(e) => e.stopPropagation()}
                >
                  <input
                    type="text"
                    value={notes[item.id] || ''}
                    onChange={(e) => onNoteChange(item.id, e.target.value)}
                    placeholder="Add note..."
                    aria-label={`Analyst note for ${item.defanged}`}
                    className="w-full px-2 py-1 text-xs bg-transparent border border-transparent hover:border-slate-200 dark:hover:border-slate-700 focus:border-sky-500 focus:bg-white dark:focus:bg-[#0B1120] rounded text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none transition-colors"
                  />
                </td>

                <td
                  className="py-2.5 pl-2 pr-4 align-middle text-right whitespace-nowrap"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="inline-flex items-center justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => onInspectIndicator(item)}
                      title="Inspect indicator details"
                      aria-label={`Inspect details for ${item.defanged}`}
                      className="p-1.5 rounded text-slate-500 hover:text-sky-700 dark:text-slate-400 dark:hover:text-sky-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                    >
                      <PanelRightOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => copySingle(item)}
                      title="Copy defanged indicator"
                      aria-label={`Copy ${item.defanged}`}
                      className="p-1.5 rounded text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                    >
                      {isCopied ? (
                        <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>

                    {canAllowlist && (
                      <button
                        type="button"
                        onClick={() => onQuickAllowlist(item)}
                        title="Add to allowlist"
                        aria-label={`Add ${item.defanged} to allowlist`}
                        className="p-1.5 rounded text-slate-400 hover:text-amber-700 dark:text-slate-500 dark:hover:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                      >
                        <ShieldOff className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
