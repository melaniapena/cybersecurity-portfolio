import { useMemo, useState } from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { getCategoryForType } from '../lib/iocEngine';
import type {
  ExtractedIoc,
  ExtractionResult,
  IocCategoryFilter,
  IocType,
} from '../types/ioc';

interface AnalysisDashboardViewProps {
  extraction: ExtractionResult;
  excludePrivateIps: boolean;
  skipUrlDomains: boolean;
  applyAllowlist: boolean;
  onInspectIndicator: (item: ExtractedIoc) => void;
  onFilterCategoryInWorkbench: (category: IocCategoryFilter) => void;
  onOpenWorkbench: () => void;
  onOpenReportModal: () => void;
  onLoadDefaultSample: () => void;
}

interface DonutSlice {
  id: IocType;
  label: string;
  category: IocCategoryFilter;
  count: number;
  percentage: number;
  color: string;
  dashArray: string;
  dashOffset: number;
}

const TYPE_META: Array<{
  type: IocType;
  label: string;
  color: string;
  swatchClass: string;
}> = [
  { type: 'url', label: 'URL', color: '#F43F5E', swatchClass: 'bg-rose-500' },
  { type: 'ipv4', label: 'IPv4', color: '#F59E0B', swatchClass: 'bg-amber-500' },
  { type: 'ipv6', label: 'IPv6', color: '#F97316', swatchClass: 'bg-orange-500' },
  { type: 'domain', label: 'Domain', color: '#38BDF8', swatchClass: 'bg-sky-400' },
  { type: 'email', label: 'Email', color: '#14B8A6', swatchClass: 'bg-teal-500' },
  { type: 'sha256', label: 'SHA-256', color: '#64748B', swatchClass: 'bg-slate-500' },
  { type: 'sha1', label: 'SHA-1', color: '#94A3B8', swatchClass: 'bg-slate-400' },
  { type: 'md5', label: 'MD5', color: '#CBD5E1', swatchClass: 'bg-slate-300 dark:bg-slate-500' },
  { type: 'custom', label: 'Custom', color: '#818CF8', swatchClass: 'bg-indigo-400' },
];

const BAR_FILTERS: Array<{ id: IocCategoryFilter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'url', label: 'URLs' },
  { id: 'ip', label: 'IPs' },
  { id: 'domain', label: 'Domains' },
  { id: 'email', label: 'Emails' },
  { id: 'hash', label: 'Hashes' },
];

function getBarFillColor(type: IocType): string {
  const found = TYPE_META.find((m) => m.type === type);
  return found ? found.swatchClass : 'bg-sky-500';
}

export function AnalysisDashboardView({
  extraction,
  excludePrivateIps,
  skipUrlDomains,
  applyAllowlist,
  onInspectIndicator,
  onFilterCategoryInWorkbench,
  onOpenWorkbench,
  onOpenReportModal,
  onLoadDefaultSample,
}: AnalysisDashboardViewProps) {
  const [hoveredType, setHoveredType] = useState<IocType | null>(null);
  const [barCategory, setBarCategory] = useState<IocCategoryFilter>('all');

  const totalUnique = extraction.items.length;
  const radius = 68;
  const circumference = 2 * Math.PI * radius;

  const donutSlices: DonutSlice[] = useMemo(() => {
    if (totalUnique === 0) return [];
    let accumulatedFraction = 0;
    const slices: DonutSlice[] = [];

    for (const meta of TYPE_META) {
      const count = extraction.typeCounts[meta.type] || 0;
      if (count === 0) continue;
      const fraction = count / totalUnique;
      const arcLength = fraction * circumference;
      const gap = totalUnique > count ? Math.min(2.5, arcLength * 0.25) : 0;
      const visibleArc = Math.max(0.5, arcLength - gap);
      const dashOffset = -accumulatedFraction * circumference;
      accumulatedFraction += fraction;

      slices.push({
        id: meta.type,
        label: meta.label,
        category: getCategoryForType(meta.type),
        count,
        percentage: Math.round(fraction * 1000) / 10,
        color: meta.color,
        dashArray: `${visibleArc} ${circumference - visibleArc}`,
        dashOffset,
      });
    }

    return slices;
  }, [extraction.typeCounts, totalUnique, circumference]);

  const activeDonutSlice = hoveredType
    ? donutSlices.find((s) => s.id === hoveredType) || null
    : null;

  const topIndicators = useMemo(() => {
    const filtered =
      barCategory === 'all'
        ? extraction.items
        : extraction.items.filter((item) => getCategoryForType(item.type) === barCategory);

    return [...filtered]
      .sort((a, b) => {
        if (b.count !== a.count) return b.count - a.count;
        return a.canonical.localeCompare(b.canonical);
      })
      .slice(0, 10);
  }, [extraction.items, barCategory]);

  const maxOccurrences =
    topIndicators.length > 0 ? Math.max(...topIndicators.map((i) => i.count)) : 1;

  const dedupRate =
    extraction.totalRawHits > 0
      ? Math.round((extraction.duplicatesRemoved / extraction.totalRawHits) * 100)
      : 0;

  const suppressionRate =
    extraction.allExtractedCount > 0
      ? Math.round((extraction.filteredOutCount / extraction.allExtractedCount) * 100)
      : 0;

  if (extraction.charCount === 0) {
    return (
      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 text-center">
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Analysis Dashboard
        </h1>
        <p className="mt-2 max-w-md mx-auto text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          No investigation data is currently loaded. Paste raw logs, email headers, or notes in the Workbench to populate indicator distribution and frequency charts automatically.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={onLoadDefaultSample}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-sky-600 text-white hover:bg-sky-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            Load Phishing Sample
          </button>
          <button
            type="button"
            onClick={onOpenWorkbench}
            className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#151E2E] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            Open Workbench
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-[1360px] mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Page Title & Actions */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Analysis Dashboard
          </h1>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            <span>{extraction.lineCount.toLocaleString()} source lines analyzed</span>
            <span aria-hidden="true">·</span>
            <span>{extraction.totalRawHits.toLocaleString()} raw regex matches</span>
            <span aria-hidden="true">·</span>
            <span>Updates live as input or rules change</span>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenReportModal}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-teal-600 hover:bg-teal-500 text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Generate Investigation Report</span>
          </button>
          <button
            type="button"
            onClick={onOpenWorkbench}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 dark:text-sky-400 hover:underline underline-offset-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded"
          >
            <span>Return to Workbench</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Rounded Summary Cards */}
      <section aria-label="Extraction and suppression summary">
        <dl className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="p-4 sm:p-5 rounded-xl bg-white dark:bg-[#151E2E] border border-slate-200 dark:border-slate-800/90">
            <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Active Unique Indicators
            </dt>
            <dd className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-sky-300">
                {totalUnique.toLocaleString()}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                across {donutSlices.length} {donutSlices.length === 1 ? 'type' : 'types'}
              </span>
            </dd>
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-white dark:bg-[#151E2E] border border-slate-200 dark:border-slate-800/90">
            <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Duplicates Removed
            </dt>
            <dd className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-teal-300">
                {extraction.duplicatesRemoved.toLocaleString()}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {dedupRate}% of {extraction.totalRawHits.toLocaleString()} raw hits
              </span>
            </dd>
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-white dark:bg-[#151E2E] border border-slate-200 dark:border-slate-800/90">
            <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Suppressed by Filters &amp; Allowlist
            </dt>
            <dd className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-amber-300">
                {extraction.filteredOutCount.toLocaleString()}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {suppressionRate}% of {extraction.allExtractedCount.toLocaleString()} unique
              </span>
            </dd>
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-white dark:bg-[#151E2E] border border-slate-200 dark:border-slate-800/90">
            <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Suppression Breakdown
            </dt>
            <dd className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
              <div className="flex items-center justify-between gap-2">
                <span>Private IPs ({excludePrivateIps ? 'on' : 'off'})</span>
                <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                  {extraction.suppressedPrivateIps}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span>URL/email domains ({skipUrlDomains ? 'on' : 'off'})</span>
                <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                  {extraction.suppressedNestedDomains}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span>Allowlist rules ({applyAllowlist ? 'on' : 'off'})</span>
                <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                  {extraction.suppressedAllowlist}
                </span>
              </div>
            </dd>
          </div>
        </dl>
      </section>

      {/* Main Visualizations Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Donut Chart: Distribution of Extracted Indicator Types */}
        <div className="lg:col-span-5 bg-white dark:bg-[#151E2E] border border-slate-200 dark:border-slate-800/90 rounded-xl flex flex-col">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800/90">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
              Indicator Type Distribution
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Hover a segment to inspect share, or click a type to filter in the Workbench.
            </p>
          </div>

          {donutSlices.length === 0 ? (
            <div className="flex-1 flex items-center justify-center p-8 text-xs text-slate-500 dark:text-slate-400 text-center">
              All extracted indicators are currently suppressed by active filters or allowlist rules.
            </div>
          ) : (
            <div className="p-5 flex-1 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-center py-2">
                <div className="relative w-52 h-52">
                  <svg
                    viewBox="0 0 180 180"
                    className="w-full h-full -rotate-90"
                    role="img"
                    aria-label="Donut chart showing distribution of extracted indicator types"
                  >
                    <circle
                      cx="90"
                      cy="90"
                      r={radius}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="22"
                      className="text-slate-100 dark:text-slate-800"
                    />
                    {donutSlices.map((slice) => {
                      const isHovered = hoveredType === slice.id;
                      const isDimmed = hoveredType !== null && !isHovered;
                      return (
                        <circle
                          key={slice.id}
                          cx="90"
                          cy="90"
                          r={radius}
                          fill="none"
                          stroke={slice.color}
                          strokeWidth={isHovered ? 25 : 22}
                          strokeDasharray={slice.dashArray}
                          strokeDashoffset={slice.dashOffset}
                          onMouseEnter={() => setHoveredType(slice.id)}
                          onMouseLeave={() => setHoveredType(null)}
                          onClick={() => onFilterCategoryInWorkbench(slice.category)}
                          className="cursor-pointer transition-all duration-150"
                          style={{ opacity: isDimmed ? 0.35 : 1 }}
                        />
                      );
                    })}
                  </svg>

                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                    <span className="font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                      {activeDonutSlice ? activeDonutSlice.count : totalUnique}
                    </span>
                    <span className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                      {activeDonutSlice ? activeDonutSlice.label : 'Unique IoCs'}
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-slate-400 dark:text-slate-500">
                      {activeDonutSlice ? `${activeDonutSlice.percentage}%` : '100%'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Tabular Legend */}
              <div className="divide-y divide-slate-100 dark:divide-slate-800/80 border-t border-slate-200 dark:border-slate-800/90">
                {donutSlices.map((slice) => {
                  const isHovered = hoveredType === slice.id;
                  return (
                    <button
                      key={slice.id}
                      type="button"
                      onMouseEnter={() => setHoveredType(slice.id)}
                      onMouseLeave={() => setHoveredType(null)}
                      onClick={() => onFilterCategoryInWorkbench(slice.category)}
                      className={`w-full py-2 px-2 -mx-2 rounded-md flex items-center justify-between gap-3 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                        isHovered
                          ? 'bg-slate-100/90 dark:bg-slate-800/80'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span
                          aria-hidden="true"
                          className="w-2.5 h-2.5 rounded-xs shrink-0"
                          style={{ backgroundColor: slice.color }}
                        />
                        <span className="font-medium text-slate-800 dark:text-slate-200 truncate">
                          {slice.label}
                        </span>
                      </span>

                      <span className="flex items-center gap-4 font-mono tabular-nums shrink-0">
                        <span className="text-slate-900 dark:text-slate-100 font-medium">
                          {slice.count}
                        </span>
                        <span className="w-12 text-right text-slate-500 dark:text-slate-400">
                          {slice.percentage.toFixed(1)}%
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Bar Chart: Most Frequently Occurring Indicators */}
        <div className="lg:col-span-7 bg-white dark:bg-[#151E2E] border border-slate-200 dark:border-slate-800/90 rounded-xl flex flex-col">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800/90 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                Most Frequently Occurring Indicators
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Top {topIndicators.length} defanged indicators by raw occurrence count. Select any bar to inspect details.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter bar chart by indicator category"
              className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-[#0B1120] border border-slate-200/80 dark:border-slate-800 overflow-x-auto"
            >
              {BAR_FILTERS.map((f) => {
                const active = barCategory === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setBarCategory(f.id)}
                    className={`px-2 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white dark:bg-[#1E293B] text-slate-900 dark:text-sky-300 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          {topIndicators.length === 0 ? (
            <div className="flex-1 flex items-center justify-center p-8 text-xs text-slate-500 dark:text-slate-400 text-center">
              No extracted indicators in this category.
            </div>
          ) : (
            <div className="p-5 flex-1 flex flex-col justify-between gap-3">
              <div className="space-y-3.5">
                {topIndicators.map((item) => {
                  const widthPct = Math.max(4, Math.round((item.count / maxOccurrences) * 100));
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onInspectIndicator(item)}
                      className="group w-full text-left block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded"
                    >
                      <div className="flex items-baseline justify-between gap-3 mb-1">
                        <div className="min-w-0 flex items-baseline gap-2">
                          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 shrink-0 w-14">
                            {item.typeLabel}
                          </span>
                          <code
                            className="font-mono text-xs text-slate-900 dark:text-slate-100 group-hover:text-sky-700 dark:group-hover:text-sky-300 truncate transition-colors"
                            title={item.defanged}
                          >
                            {item.defanged}
                          </code>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 font-mono text-xs tabular-nums">
                          <span className="font-semibold text-slate-900 dark:text-slate-100">
                            {item.count}
                          </span>
                          <span className="text-[11px] text-slate-400 dark:text-slate-500">
                            {item.count === 1 ? 'hit' : 'hits'}
                          </span>
                        </div>
                      </div>

                      <div className="h-2 w-full rounded-xs bg-slate-100 dark:bg-[#0B1120] overflow-hidden">
                        <div
                          className={`h-full rounded-xs transition-all duration-200 ${getBarFillColor(
                            item.type
                          )} group-hover:opacity-85`}
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 mt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] font-mono tabular-nums text-slate-400 dark:text-slate-500">
                <span>0 hits</span>
                <span>{Math.ceil(maxOccurrences / 2)} hits</span>
                <span>{maxOccurrences} hits (max)</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Deduplication & Suppression Pipeline Card */}
      <section
        aria-labelledby="pipeline-breakdown-heading"
        className="bg-white dark:bg-[#151E2E] border border-slate-200 dark:border-slate-800/90 rounded-xl p-5 space-y-4"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="pipeline-breakdown-heading"
            className="text-sm font-semibold text-slate-900 dark:text-slate-50"
          >
            Deduplication &amp; Suppression Pipeline
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {extraction.totalRawHits.toLocaleString()} raw matches reduced to{' '}
            {totalUnique.toLocaleString()} actionable indicators
          </span>
        </div>

        {extraction.totalRawHits > 0 && (
          <div className="space-y-2.5">
            <div
              className="h-3 w-full rounded-xs bg-slate-100 dark:bg-[#0B1120] overflow-hidden flex"
              role="img"
              aria-label={`Pipeline breakdown: ${totalUnique} active, ${extraction.filteredOutCount} suppressed, ${extraction.duplicatesRemoved} duplicates removed`}
            >
              <div
                className="h-full bg-sky-500 transition-all duration-200"
                style={{ width: `${(totalUnique / extraction.totalRawHits) * 100}%` }}
                title={`Active unique indicators: ${totalUnique}`}
              />
              <div
                className="h-full bg-amber-500 transition-all duration-200"
                style={{
                  width: `${(extraction.filteredOutCount / extraction.totalRawHits) * 100}%`,
                }}
                title={`Suppressed by filters or allowlist: ${extraction.filteredOutCount}`}
              />
              <div
                className="h-full bg-teal-500/75 dark:bg-teal-500/60 transition-all duration-200"
                style={{
                  width: `${(extraction.duplicatesRemoved / extraction.totalRawHits) * 100}%`,
                }}
                title={`Duplicate hits collapsed: ${extraction.duplicatesRemoved}`}
              />
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className="w-2.5 h-2.5 rounded-xs bg-sky-500" />
                <span>Active unique:</span>
                <strong className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                  {totalUnique}
                </strong>
              </div>
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className="w-2.5 h-2.5 rounded-xs bg-amber-500" />
                <span>Suppressed (filters / allowlist):</span>
                <strong className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                  {extraction.filteredOutCount}
                </strong>
              </div>
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-xs bg-teal-500/75 dark:bg-teal-500/60"
                />
                <span>Duplicates collapsed:</span>
                <strong className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                  {extraction.duplicatesRemoved}
                </strong>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
