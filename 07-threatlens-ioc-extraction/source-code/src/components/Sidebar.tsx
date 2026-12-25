import {
  BarChart3,
  FileCode2,
  FileText,
  FolderOpen,
  Moon,
  ShieldCheck,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import type { WorkspaceTab } from '../types/ioc';

interface SidebarProps {
  activeTab: WorkspaceTab;
  onTabChange: (tab: WorkspaceTab) => void;
  uniqueCount: number;
  allowlistCount: number;
  customRuleCount: number;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function ThreatLensLogo({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Shield outline */}
      <path
        d="M18 3L5.5 8.2V17.4C5.5 25.1 10.8 31.3 18 33.5C25.2 31.3 30.5 25.1 30.5 17.4V8.2L18 3Z"
        className="fill-sky-500/12 stroke-sky-500 dark:stroke-sky-400"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      {/* Concentric radar arcs */}
      <circle
        cx="18"
        cy="17.5"
        r="7.25"
        className="stroke-teal-600/65 dark:stroke-teal-400/70"
        strokeWidth="1.35"
        strokeDasharray="3.2 2.2"
      />
      <circle
        cx="18"
        cy="17.5"
        r="3.25"
        className="stroke-sky-600 dark:stroke-sky-300"
        strokeWidth="1.5"
      />
      {/* Radar sweep vector */}
      <path
        d="M18 17.5L23.2 12.3"
        className="stroke-teal-500 dark:stroke-teal-300"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="18" cy="17.5" r="1.4" className="fill-sky-600 dark:fill-sky-300" />
    </svg>
  );
}

const NAV_ITEMS: Array<{
  id: WorkspaceTab;
  label: string;
  icon: typeof Terminal;
}> = [
  { id: 'workbench', label: 'Workbench', icon: Terminal },
  { id: 'dashboard', label: 'Analysis Dashboard', icon: BarChart3 },
  { id: 'rules', label: 'Regex Rules', icon: FileCode2 },
  { id: 'allowlist', label: 'Allowlist', icon: ShieldCheck },
  { id: 'reports', label: 'Investigation Reports', icon: FileText },
  { id: 'samples', label: 'Samples', icon: FolderOpen },
];

export function Sidebar({
  activeTab,
  onTabChange,
  uniqueCount,
  allowlistCount,
  customRuleCount,
  darkMode,
  onToggleDarkMode,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const getCountHint = (id: WorkspaceTab): string | null => {
    if (id === 'workbench' && uniqueCount > 0) return String(uniqueCount);
    if (id === 'allowlist' && allowlistCount > 0) return String(allowlistCount);
    if (id === 'rules' && customRuleCount > 0) return `+${customRuleCount}`;
    return null;
  };

  const navContent = (
    <div className="flex flex-col h-full bg-white dark:bg-[#101827] border-r border-slate-200 dark:border-slate-800/90">
      {/* Brand Header */}
      <div className="px-4 py-4 border-b border-slate-200 dark:border-slate-800/90 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            onTabChange('workbench');
            onCloseMobile();
          }}
          className="flex items-center gap-3 text-left min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-md"
        >
          <ThreatLensLogo className="w-9 h-9 shrink-0" />
          <div className="min-w-0">
            <div className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-tight truncate">
              ThreatLens
            </div>
            <div className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400 leading-tight truncate">
              Cyber Threat Intelligence &amp; IoC Analysis
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden p-1.5 rounded-md text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Primary Sidebar Navigation */}
      <nav aria-label="Workspace navigation" className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const countHint = getCountHint(item.id);

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onTabChange(item.id);
                onCloseMobile();
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                isActive
                  ? 'bg-sky-50 text-sky-800 dark:bg-sky-500/12 dark:text-sky-300 border border-sky-200/80 dark:border-sky-500/25'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/80 dark:hover:bg-slate-800/60 border border-transparent'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive
                      ? 'text-sky-600 dark:text-sky-400'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                  aria-hidden="true"
                />
                <span className="truncate">{item.label}</span>
              </span>

              {countHint && (
                <span
                  className={`font-mono text-[11px] tabular-nums shrink-0 ${
                    isActive
                      ? 'text-sky-700 dark:text-sky-300'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {countHint}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Theme & Safety Note */}
      <div className="p-3 border-t border-slate-200 dark:border-slate-800/90 space-y-2.5">
        <button
          type="button"
          onClick={onToggleDarkMode}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100/80 dark:bg-[#151E2E] border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <span className="flex items-center gap-2">
            {darkMode ? (
              <Moon className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
            ) : (
              <Sun className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
            )}
            <span>{darkMode ? 'Dark SOC Theme' : 'Light Theme'}</span>
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            {darkMode ? 'Switch' : 'Switch'}
          </span>
        </button>

        <p className="px-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-500">
          Client-side regex processing. Extracted indicators render as inert text.
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {navContent}
      </aside>

      {/* Mobile slide-over sidebar */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-50 lg:hidden flex"
        >
          <div
            aria-hidden="true"
            onClick={onCloseMobile}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-[1px]"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
