import { Check, Copy, Menu } from 'lucide-react';
import type { OutputViewMode, WorkspaceTab } from '../types/ioc';
import { ThreatLensLogo } from './Sidebar';

interface TopBarProps {
  activeTab: WorkspaceTab;
  outputView: OutputViewMode;
  selectedCount: number;
  copiedPrimary: boolean;
  onPrimaryCopy: () => void;
  onOpenMobileMenu: () => void;
}

const TAB_TITLES: Record<WorkspaceTab, string> = {
  workbench: 'Workbench',
  dashboard: 'Analysis Dashboard',
  rules: 'Regex Rules',
  allowlist: 'Allowlist',
  reports: 'Investigation Reports',
  samples: 'Samples',
};

export function TopBar({
  activeTab,
  outputView,
  selectedCount,
  copiedPrimary,
  onPrimaryCopy,
  onOpenMobileMenu,
}: TopBarProps) {
  const primaryLabel =
    outputView === 'json'
      ? 'Copy JSON'
      : outputView === 'list'
        ? 'Copy List'
        : 'Copy Markdown';

  return (
    <header className="sticky top-0 z-30 h-14 bg-white/95 dark:bg-[#0B1120]/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800/90 px-4 sm:px-6 flex items-center justify-between gap-4">
      {/* Left Zone: Mobile menu button + Contextual Breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden p-1.5 -ml-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="lg:hidden flex items-center gap-2 shrink-0">
          <ThreatLensLogo className="w-6 h-6" />
          <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-50 whitespace-nowrap">
            ThreatLens
          </span>
        </div>

        <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-2 text-xs min-w-0">
          <span className="hidden lg:inline font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap">
            ThreatLens
          </span>
          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
            /
          </span>
          <span className="font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap truncate">
            {TAB_TITLES[activeTab]}
          </span>
        </nav>
      </div>

      {/* Right Zone: Primary Copy CTA */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          disabled={selectedCount === 0}
          onClick={onPrimaryCopy}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-sky-600 hover:bg-sky-500 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B1120]"
        >
          {copiedPrimary ? (
            <>
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{primaryLabel}</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
