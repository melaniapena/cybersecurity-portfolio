import { useEffect, useMemo, useState } from 'react';
import { FileText, Search, X } from 'lucide-react';
import { AllowlistView } from './components/AllowlistView';
import { AnalysisDashboardView } from './components/AnalysisDashboardView';
import { ExportPreview } from './components/ExportPreview';
import { IndicatorDetailsPanel } from './components/IndicatorDetailsPanel';
import { InvestigationReportBuilder } from './components/InvestigationReportModal';
import { IocTable } from './components/IocTable';
import { RawInputPane } from './components/RawInputPane';
import { RulesView } from './components/RulesView';
import { SamplesView } from './components/SamplesView';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { DEFAULT_ALLOWLIST, SAMPLE_DATASETS } from './data/samples';
import {
  extractIocs,
  generateJsonOutput,
  generateMarkdownOutput,
  generatePlainListOutput,
  getCategoryForType,
} from './lib/iocEngine';
import type {
  BuiltinIocType,
  CustomRegexRule,
  DefangStyle,
  ExtractedIoc,
  IocCategoryFilter,
  JsonExportOptions,
  MarkdownExportOptions,
  OutputViewMode,
  SampleDataset,
  WorkspaceTab,
} from './types/ioc';

const DEFAULT_ENABLED_TYPES: Record<BuiltinIocType, boolean> = {
  ipv4: true,
  ipv6: true,
  url: true,
  domain: true,
  email: true,
  sha256: true,
  sha1: true,
  md5: true,
};

const CATEGORY_TABS: Array<{ id: IocCategoryFilter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'url', label: 'URLs' },
  { id: 'ip', label: 'IPs' },
  { id: 'domain', label: 'Domains' },
  { id: 'email', label: 'Emails' },
  { id: 'hash', label: 'Hashes' },
  { id: 'custom', label: 'Custom' },
];

const OUTPUT_TABS: Array<{ id: OutputViewMode; label: string }> = [
  { id: 'table', label: 'Table' },
  { id: 'markdown', label: 'Markdown' },
  { id: 'json', label: 'JSON' },
  { id: 'list', label: 'Plain List' },
];

export default function App() {
  // Default to SOC dark mode while preserving full Light mode switch
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('workbench');
  const [outputView, setOutputView] = useState<OutputViewMode>('table');

  // Pre-load safe synthetic phishing sample so the SOC workbench is immediately populated
  const [rawText, setRawText] = useState<string>(SAMPLE_DATASETS[0].content);

  // Extraction & defanging configuration
  const [defangStyle, setDefangStyle] = useState<DefangStyle>('standard');
  const [excludePrivateIps, setExcludePrivateIps] = useState(true);
  const [skipUrlDomains, setSkipUrlDomains] = useState(true);
  const [applyAllowlist, setApplyAllowlist] = useState(true);
  const [enabledTypes, setEnabledTypes] =
    useState<Record<BuiltinIocType, boolean>>(DEFAULT_ENABLED_TYPES);
  const [customRules, setCustomRules] = useState<CustomRegexRule[]>([]);
  const [allowlist, setAllowlist] = useState<string[]>(DEFAULT_ALLOWLIST);

  // View filtering, selection, details drawer, and analyst notes
  const [categoryFilter, setCategoryFilter] = useState<IocCategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [excludedIds, setExcludedIds] = useState<Set<string>>(() => new Set());
  const [activeDetailId, setActiveDetailId] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});

  // Export options
  const [markdownOptions, setMarkdownOptions] = useState<MarkdownExportOptions>({
    includeType: true,
    includeCount: true,
    includeLines: true,
    includeNotes: true,
    includeHeaderSummary: true,
    defangOutput: true,
  });

  const [jsonOptions, setJsonOptions] = useState<JsonExportOptions>({
    structure: 'flat',
    pretty: true,
    includeMetadata: true,
    includeLines: true,
    includeNotes: true,
    defangOutput: true,
  });

  const [listDefangOutput, setListDefangOutput] = useState(true);
  const [copiedBanner, setCopiedBanner] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);

  // Sync Tailwind v4 dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  // Run regex extraction & defanging synchronously on change
  const extraction = useMemo(
    () =>
      extractIocs(rawText, {
        defangStyle,
        excludePrivateIps,
        skipUrlDomains,
        applyAllowlist,
        enabledTypes,
        customRules,
        allowlist,
      }),
    [
      rawText,
      defangStyle,
      excludePrivateIps,
      skipUrlDomains,
      applyAllowlist,
      enabledTypes,
      customRules,
      allowlist,
    ]
  );

  // Category counts across active extracted items
  const categoryCounts = useMemo(() => {
    const counts: Record<IocCategoryFilter, number> = {
      all: extraction.items.length,
      ip: 0,
      url: 0,
      domain: 0,
      email: 0,
      hash: 0,
      custom: 0,
    };
    for (const item of extraction.items) {
      counts[getCategoryForType(item.type)] += 1;
    }
    return counts;
  }, [extraction.items]);

  // Visible items after search and category tab
  const visibleItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return extraction.items.filter((item) => {
      if (categoryFilter !== 'all' && getCategoryForType(item.type) !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      const noteText = (notes[item.id] || '').toLowerCase();
      return (
        item.defanged.toLowerCase().includes(q) ||
        item.canonical.toLowerCase().includes(q) ||
        item.typeLabel.toLowerCase().includes(q) ||
        noteText.includes(q)
      );
    });
  }, [extraction.items, categoryFilter, searchQuery, notes]);

  // Selected items (all visible items selected by default unless unchecked)
  const selectedIds = useMemo(() => {
    const set = new Set<string>();
    for (const item of visibleItems) {
      if (!excludedIds.has(item.id)) {
        set.add(item.id);
      }
    }
    return set;
  }, [visibleItems, excludedIds]);

  const selectedItems = useMemo(
    () => visibleItems.filter((item) => selectedIds.has(item.id)),
    [visibleItems, selectedIds]
  );

  // Active item currently open in the Indicator Details panel
  const detailSourceItems = activeTab === 'dashboard' ? extraction.items : visibleItems;
  const activeDetailIndex = useMemo(
    () =>
      activeDetailId ? detailSourceItems.findIndex((item) => item.id === activeDetailId) : -1,
    [detailSourceItems, activeDetailId]
  );
  const activeDetailItem = activeDetailIndex >= 0 ? detailSourceItems[activeDetailIndex] : null;

  const handleNavigateDetail = (direction: 'prev' | 'next') => {
    if (detailSourceItems.length === 0 || activeDetailIndex < 0) return;
    const nextIndex =
      direction === 'next'
        ? (activeDetailIndex + 1) % detailSourceItems.length
        : (activeDetailIndex - 1 + detailSourceItems.length) % detailSourceItems.length;
    setActiveDetailId(detailSourceItems[nextIndex].id);
  };

  // Generated export strings
  const markdownOutput = useMemo(
    () => generateMarkdownOutput(selectedItems, notes, markdownOptions, defangStyle),
    [selectedItems, notes, markdownOptions, defangStyle]
  );

  const jsonOutput = useMemo(
    () => generateJsonOutput(selectedItems, notes, jsonOptions, defangStyle),
    [selectedItems, notes, jsonOptions, defangStyle]
  );

  const listOutput = useMemo(
    () => generatePlainListOutput(selectedItems, listDefangOutput),
    [selectedItems, listDefangOutput]
  );

  const activeExportText =
    outputView === 'json'
      ? jsonOutput
      : outputView === 'list'
        ? listOutput
        : markdownOutput;

  const copyText = async (text: string) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedBanner(true);
      window.setTimeout(() => setCopiedBanner(false), 1600);
    } catch {
      // Clipboard API unavailable
    }
  };

  const downloadExport = () => {
    if (selectedItems.length === 0) return;
    const ext = outputView === 'json' ? 'json' : outputView === 'list' ? 'txt' : 'md';
    const mime =
      outputView === 'json'
        ? 'application/json;charset=utf-8'
        : outputView === 'list'
          ? 'text/plain;charset=utf-8'
          : 'text/markdown;charset=utf-8';
    const blob = new Blob([activeExportText], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `threatlens-iocs-${new Date().toISOString().slice(0, 10)}.${ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleToggleSelect = (id: string) => {
    setExcludedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleToggleSelectAll = () => {
    const allSelected = visibleItems.every((item) => !excludedIds.has(item.id));
    setExcludedIds((prev) => {
      const next = new Set(prev);
      if (allSelected) {
        visibleItems.forEach((item) => next.add(item.id));
      } else {
        visibleItems.forEach((item) => next.delete(item.id));
      }
      return next;
    });
  };

  const handleQuickAllowlist = (item: ExtractedIoc) => {
    let target = item.canonical;
    if (item.type === 'url') {
      try {
        target = new URL(item.canonical).hostname.toLowerCase();
      } catch {
        target = item.canonical;
      }
    } else if (item.type === 'email') {
      const at = item.canonical.indexOf('@');
      if (at !== -1) target = item.canonical.slice(at + 1);
    }
    setAllowlist((prev) => (prev.includes(target) ? prev : [...prev, target]));
    setApplyAllowlist(true);
  };

  const handleLoadSample = (sample: SampleDataset) => {
    setRawText(sample.content);
    setExcludedIds(new Set());
    setCategoryFilter('all');
    setSearchQuery('');
    setActiveTab('workbench');
  };

  const hashCount =
    extraction.typeCounts.md5 + extraction.typeCounts.sha1 + extraction.typeCounts.sha256;
  const ipCount = extraction.typeCounts.ipv4 + extraction.typeCounts.ipv6;

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-[#0B1120] text-slate-900 dark:text-slate-100">
      {/* Persistent SOC Navigation Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        uniqueCount={extraction.items.length}
        allowlistCount={allowlist.length}
        customRuleCount={customRules.length}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((v) => !v)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Right Workspace Shell */}
      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar
          activeTab={activeTab}
          outputView={outputView}
          selectedCount={selectedItems.length}
          copiedPrimary={copiedBanner}
          onPrimaryCopy={() => copyText(activeExportText)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        {activeTab === 'workbench' && (
          <main className="flex-1 px-4 sm:px-6 py-5 space-y-5 max-w-[1600px] w-full mx-auto">
            {/* Rounded SOC Summary Cards */}
            <dl className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3">
              <div className="px-4 py-3 rounded-xl bg-white dark:bg-[#151E2E] border border-slate-200 dark:border-slate-800/90">
                <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Unique IoCs
                </dt>
                <dd className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-900 dark:text-sky-300">
                  {extraction.items.length}
                </dd>
              </div>
              <div className="px-4 py-3 rounded-xl bg-white dark:bg-[#151E2E] border border-slate-200 dark:border-slate-800/90">
                <dt className="text-[11px] font-medium text-rose-700 dark:text-rose-400">
                  URLs
                </dt>
                <dd className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                  {extraction.typeCounts.url}
                </dd>
              </div>
              <div className="px-4 py-3 rounded-xl bg-white dark:bg-[#151E2E] border border-slate-200 dark:border-slate-800/90">
                <dt className="text-[11px] font-medium text-amber-700 dark:text-amber-400">
                  IP Addresses
                </dt>
                <dd className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                  {ipCount}
                </dd>
              </div>
              <div className="px-4 py-3 rounded-xl bg-white dark:bg-[#151E2E] border border-slate-200 dark:border-slate-800/90">
                <dt className="text-[11px] font-medium text-sky-700 dark:text-sky-400">
                  Domains
                </dt>
                <dd className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                  {extraction.typeCounts.domain}
                </dd>
              </div>
              <div className="px-4 py-3 rounded-xl bg-white dark:bg-[#151E2E] border border-slate-200 dark:border-slate-800/90">
                <dt className="text-[11px] font-medium text-slate-600 dark:text-slate-300">
                  File Hashes
                </dt>
                <dd className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                  {hashCount}
                </dd>
              </div>
              <div className="px-4 py-3 rounded-xl bg-white dark:bg-[#151E2E] border border-slate-200 dark:border-slate-800/90">
                <dt className="text-[11px] font-medium text-teal-700 dark:text-teal-400">
                  Deduplicated
                </dt>
                <dd className="mt-1 font-mono text-lg font-semibold tabular-nums text-slate-900 dark:text-teal-300">
                  {extraction.duplicatesRemoved}
                </dd>
              </div>
            </dl>

            {/* Split Workbench Panels */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Left Pane: Raw Artifact Input */}
              <div className="lg:col-span-5 flex flex-col">
                <RawInputPane
                  rawText={rawText}
                  onChange={(val) => {
                    setRawText(val);
                    setExcludedIds(new Set());
                  }}
                  lineCount={extraction.lineCount}
                  charCount={extraction.charCount}
                  totalRawHits={extraction.totalRawHits}
                  defangStyle={defangStyle}
                  onDefangStyleChange={setDefangStyle}
                  excludePrivateIps={excludePrivateIps}
                  onTogglePrivateIps={() => setExcludePrivateIps((v) => !v)}
                  skipUrlDomains={skipUrlDomains}
                  onToggleSkipUrlDomains={() => setSkipUrlDomains((v) => !v)}
                  applyAllowlist={applyAllowlist}
                  onToggleApplyAllowlist={() => setApplyAllowlist((v) => !v)}
                  allowlistCount={allowlist.length}
                />
              </div>

              {/* Right Pane: Extracted & Defanged Output */}
              <section
                aria-label="Extracted and defanged indicators"
                className="lg:col-span-7 flex flex-col bg-white dark:bg-[#151E2E] border border-slate-200 dark:border-slate-800/90 rounded-xl overflow-hidden min-h-[520px] lg:h-[calc(100vh-11.5rem)]"
              >
                {/* Output View Switcher, Search & Report CTA */}
                <div className="px-4 sm:px-5 py-3 border-b border-slate-200 dark:border-slate-800/90 flex flex-wrap items-center justify-between gap-3">
                  <div
                    role="tablist"
                    aria-label="Output format"
                    className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-[#0B1120] border border-slate-200/70 dark:border-slate-800"
                  >
                    {OUTPUT_TABS.map((tab) => {
                      const active = outputView === tab.id;
                      return (
                        <button
                          key={tab.id}
                          role="tab"
                          aria-selected={active}
                          type="button"
                          onClick={() => setOutputView(tab.id)}
                          className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                            active
                              ? 'bg-white dark:bg-[#1E293B] text-slate-900 dark:text-sky-300 shadow-xs'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2.5 flex-1 justify-end min-w-[220px]">
                    <div className="relative flex-1 max-w-xs">
                      <Search
                        className="pointer-events-none w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Filter indicators or notes..."
                        aria-label="Filter indicators or notes"
                        className="w-full pl-8 pr-7 py-1.5 text-xs bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          aria-label="Clear search"
                          onClick={() => setSearchQuery('')}
                          className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                        >
                          <X className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      disabled={extraction.items.length === 0}
                      onClick={() => setReportModalOpen(true)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-teal-600/30 dark:border-teal-500/30 bg-teal-50/80 dark:bg-teal-500/12 text-teal-800 dark:text-teal-300 hover:bg-teal-100/80 dark:hover:bg-teal-500/20 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                    >
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Generate Investigation Report</span>
                    </button>
                  </div>
                </div>

                {/* Category Filter Bar + Selection Summary */}
                <div className="px-4 sm:px-5 py-2 border-b border-slate-200 dark:border-slate-800/90 bg-slate-50/50 dark:bg-[#111927] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-1 overflow-x-auto">
                    {CATEGORY_TABS.filter(
                      (t) => t.id !== 'custom' || categoryCounts.custom > 0 || customRules.length > 0
                    ).map((tab) => {
                      const count = categoryCounts[tab.id];
                      const active = categoryFilter === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setCategoryFilter(tab.id)}
                          className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                            active
                              ? 'bg-sky-600 text-white'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200/60 dark:hover:bg-slate-800'
                          }`}
                        >
                          {tab.label}{' '}
                          <span className={active ? 'opacity-85' : 'text-slate-400 dark:text-slate-500'}>
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                    <span>
                      {selectedItems.length} of {visibleItems.length} selected
                    </span>
                    {extraction.filteredOutCount > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{extraction.filteredOutCount} suppressed</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Active Output Panel */}
                {outputView === 'table' ? (
                  <IocTable
                    items={visibleItems}
                    selectedIds={selectedIds}
                    onToggleSelect={handleToggleSelect}
                    onToggleSelectAll={handleToggleSelectAll}
                    activeDetailId={activeDetailItem?.id ?? null}
                    onInspectIndicator={(item) => setActiveDetailId(item.id)}
                    notes={notes}
                    onNoteChange={(id, note) => setNotes((prev) => ({ ...prev, [id]: note }))}
                    onQuickAllowlist={handleQuickAllowlist}
                    hasRawInput={rawText.trim().length > 0}
                    onLoadDefaultSample={() => handleLoadSample(SAMPLE_DATASETS[0])}
                    onClearFilters={() => {
                      setSearchQuery('');
                      setCategoryFilter('all');
                      setExcludePrivateIps(false);
                      setSkipUrlDomains(false);
                      setApplyAllowlist(false);
                    }}
                    isFiltered={
                      Boolean(searchQuery.trim()) ||
                      categoryFilter !== 'all' ||
                      extraction.filteredOutCount > 0
                    }
                  />
                ) : (
                  <ExportPreview
                    mode={outputView}
                    content={activeExportText}
                    selectedCount={selectedItems.length}
                    defangStyle={defangStyle}
                    markdownOptions={markdownOptions}
                    onMarkdownOptionsChange={setMarkdownOptions}
                    jsonOptions={jsonOptions}
                    onJsonOptionsChange={setJsonOptions}
                    listDefangOutput={listDefangOutput}
                    onListDefangChange={setListDefangOutput}
                    copied={copiedBanner}
                    onCopy={() => copyText(activeExportText)}
                    onDownload={downloadExport}
                  />
                )}
              </section>
            </div>
          </main>
        )}

        {activeTab === 'dashboard' && (
          <AnalysisDashboardView
            extraction={extraction}
            excludePrivateIps={excludePrivateIps}
            skipUrlDomains={skipUrlDomains}
            applyAllowlist={applyAllowlist}
            onInspectIndicator={(item) => setActiveDetailId(item.id)}
            onFilterCategoryInWorkbench={(category) => {
              setCategoryFilter(category);
              setOutputView('table');
              setActiveTab('workbench');
            }}
            onOpenWorkbench={() => setActiveTab('workbench')}
            onOpenReportModal={() => setReportModalOpen(true)}
            onLoadDefaultSample={() => handleLoadSample(SAMPLE_DATASETS[0])}
          />
        )}

        {activeTab === 'rules' && (
          <RulesView
            enabledTypes={enabledTypes}
            onToggleType={(type) =>
              setEnabledTypes((prev) => ({ ...prev, [type]: !prev[type] }))
            }
            typeCounts={extraction.typeCounts}
            customRules={customRules}
            customRuleErrors={extraction.customRuleErrors}
            onAddCustomRule={(rule) =>
              setCustomRules((prev) => [
                ...prev,
                { ...rule, id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` },
              ])
            }
            onToggleCustomRule={(id) =>
              setCustomRules((prev) =>
                prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
              )
            }
            onDeleteCustomRule={(id) =>
              setCustomRules((prev) => prev.filter((r) => r.id !== id))
            }
          />
        )}

        {activeTab === 'allowlist' && (
          <AllowlistView
            allowlist={allowlist}
            applyAllowlist={applyAllowlist}
            onToggleApplyAllowlist={() => setApplyAllowlist((v) => !v)}
            onAddEntries={(entries) =>
              setAllowlist((prev) => {
                const merged = new Set(prev);
                entries.forEach((e) => merged.add(e));
                return Array.from(merged);
              })
            }
            onRemoveEntry={(entry) =>
              setAllowlist((prev) => prev.filter((item) => item !== entry))
            }
            onClearAllowlist={() => setAllowlist([])}
          />
        )}

        {activeTab === 'reports' && (
          <InvestigationReportBuilder
            mode="page"
            selectedItems={selectedItems}
            allActiveItems={extraction.items}
            indicatorNotes={notes}
            extraction={extraction}
            defangStyle={defangStyle}
            excludePrivateIps={excludePrivateIps}
            skipUrlDomains={skipUrlDomains}
            applyAllowlist={applyAllowlist}
          />
        )}

        {activeTab === 'samples' && <SamplesView onLoadSample={handleLoadSample} />}
      </div>

      {/* Indicator Details Slide-Over */}
      {(activeTab === 'workbench' || activeTab === 'dashboard') && activeDetailItem && (
        <IndicatorDetailsPanel
          item={activeDetailItem}
          rawText={rawText}
          defangStyle={defangStyle}
          note={notes[activeDetailItem.id] || ''}
          onNoteChange={(note) =>
            setNotes((prev) => ({ ...prev, [activeDetailItem.id]: note }))
          }
          isSelectedForExport={selectedIds.has(activeDetailItem.id)}
          onToggleSelectForExport={() => handleToggleSelect(activeDetailItem.id)}
          onQuickAllowlist={handleQuickAllowlist}
          onClose={() => setActiveDetailId(null)}
          currentIndex={activeDetailIndex}
          totalCount={detailSourceItems.length}
          onNavigate={handleNavigateDetail}
        />
      )}

      {/* Quick Report Modal */}
      {reportModalOpen && (
        <InvestigationReportBuilder
          mode="modal"
          selectedItems={selectedItems}
          allActiveItems={extraction.items}
          indicatorNotes={notes}
          extraction={extraction}
          defangStyle={defangStyle}
          excludePrivateIps={excludePrivateIps}
          skipUrlDomains={skipUrlDomains}
          applyAllowlist={applyAllowlist}
          onClose={() => setReportModalOpen(false)}
        />
      )}
    </div>
  );
}
