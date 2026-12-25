import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { BUILTIN_RULES } from '../lib/iocEngine';
import type { BuiltinIocType, CustomRegexRule, IocType } from '../types/ioc';
import { getTypeTextColor } from './IocTable';

interface RulesViewProps {
  enabledTypes: Record<BuiltinIocType, boolean>;
  onToggleType: (type: BuiltinIocType) => void;
  typeCounts: Record<IocType, number>;
  customRules: CustomRegexRule[];
  customRuleErrors: Record<string, string>;
  onAddCustomRule: (rule: Omit<CustomRegexRule, 'id'>) => void;
  onToggleCustomRule: (id: string) => void;
  onDeleteCustomRule: (id: string) => void;
}

const RULE_TEMPLATES: Array<Omit<CustomRegexRule, 'id'>> = [
  {
    name: 'CVE ID',
    pattern: '\\bCVE-\\d{4}-\\d{4,7}\\b',
    flags: 'gi',
    enabled: true,
    defangMatches: false,
  },
  {
    name: 'Registry Key',
    pattern: '\\b(?:HKLM|HKCU|HKCR|HKEY_LOCAL_MACHINE|HKEY_CURRENT_USER)\\\\[^\\s"\'<>]+',
    flags: 'gi',
    enabled: true,
    defangMatches: false,
  },
  {
    name: 'AWS Access Key',
    pattern: '\\b(?:AKIA|ASIA)[0-9A-Z]{16}\\b',
    flags: 'g',
    enabled: true,
    defangMatches: false,
  },
];

export function RulesView({
  enabledTypes,
  onToggleType,
  typeCounts,
  customRules,
  customRuleErrors,
  onAddCustomRule,
  onToggleCustomRule,
  onDeleteCustomRule,
}: RulesViewProps) {
  const [name, setName] = useState('');
  const [pattern, setPattern] = useState('');
  const [flags, setFlags] = useState('gi');
  const [defangMatches, setDefangMatches] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const trimmedName = name.trim();
    const trimmedPattern = pattern.trim();

    if (!trimmedName) {
      setFormError('Enter a short label for this rule.');
      return;
    }
    if (!trimmedPattern) {
      setFormError('Enter a regular expression pattern.');
      return;
    }

    try {
      const safeFlags = flags.includes('g') ? flags : `${flags}g`;
      new RegExp(trimmedPattern, safeFlags);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Invalid regular expression syntax.');
      return;
    }

    onAddCustomRule({
      name: trimmedName,
      pattern: trimmedPattern,
      flags: flags.trim() || 'gi',
      enabled: true,
      defangMatches,
    });
    setName('');
    setPattern('');
  };

  return (
    <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 space-y-8">
      <div className="max-w-2xl">
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Regex Extraction Rules
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Inspect or toggle the built-in pattern matchers running against your workbench input, or register custom regular expressions for specialized artifacts.
        </p>
      </div>

      {/* Built-in extractors */}
      <section aria-labelledby="builtin-rules-heading" className="space-y-3">
        <div className="flex items-baseline justify-between gap-4">
          <h2
            id="builtin-rules-heading"
            className="text-sm font-semibold text-slate-900 dark:text-slate-100"
          >
            Built-in Extractors
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {Object.values(enabledTypes).filter(Boolean).length} of {BUILTIN_RULES.length} active
          </span>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#151E2E] divide-y divide-slate-200 dark:divide-slate-800/80 overflow-hidden">
          {BUILTIN_RULES.map((rule) => {
            const enabled = enabledTypes[rule.type];
            const hits = typeCounts[rule.type] || 0;

            return (
              <div
                key={rule.type}
                className={`px-5 py-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start transition-opacity ${
                  enabled ? '' : 'opacity-55'
                }`}
              >
                <div className="lg:col-span-3 flex items-start gap-3">
                  <input
                    id={`rule-${rule.type}`}
                    type="checkbox"
                    checked={enabled}
                    onChange={() => onToggleType(rule.type)}
                    className="mt-1 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] text-sky-600 focus:ring-sky-500"
                  />
                  <div>
                    <label
                      htmlFor={`rule-${rule.type}`}
                      className={`text-sm font-semibold cursor-pointer ${getTypeTextColor(rule.type)}`}
                    >
                      {rule.label}
                    </label>
                    <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {hits} unique {hits === 1 ? 'match' : 'matches'} in input
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-9 space-y-2">
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {rule.description}
                  </p>
                  <div className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#0B1120] border border-slate-200/80 dark:border-slate-800 overflow-x-auto">
                    <code className="font-mono text-[11.5px] text-slate-800 dark:text-slate-200 whitespace-nowrap">
                      /{rule.patternDisplay}/g
                    </code>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] font-mono text-slate-500 dark:text-slate-400">
                    <span>Example:</span>
                    <span className="text-slate-700 dark:text-slate-300 break-all">
                      {rule.exampleIn}
                    </span>
                    <span aria-hidden="true">→</span>
                    <span className="text-sky-700 dark:text-teal-300 break-all">
                      {rule.exampleOut}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Custom regex rules */}
      <section aria-labelledby="custom-rules-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <h2
              id="custom-rules-heading"
              className="text-sm font-semibold text-slate-900 dark:text-slate-100"
            >
              Custom Regex Rules
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Extract organization-specific identifiers such as CVEs, registry keys, or access tokens.
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="text-slate-500 dark:text-slate-400">Quick add:</span>
            {RULE_TEMPLATES.map((tpl, i) => (
              <div key={tpl.name} className="flex items-center gap-3">
                {i > 0 && (
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                    /
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => onAddCustomRule(tpl)}
                  className="font-medium text-sky-700 dark:text-sky-400 hover:text-teal-600 dark:hover:text-teal-300 hover:underline underline-offset-2 whitespace-nowrap"
                >
                  {tpl.name}
                </button>
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-5 bg-white dark:bg-[#151E2E] border border-slate-200 dark:border-slate-800/90 rounded-xl space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-3">
              <label
                htmlFor="custom-rule-name"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Label
              </label>
              <input
                id="custom-rule-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. CVE ID"
                className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500"
              />
            </div>

            <div className="md:col-span-7">
              <label
                htmlFor="custom-rule-pattern"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Regular Expression (JavaScript RegExp)
              </label>
              <input
                id="custom-rule-pattern"
                type="text"
                value={pattern}
                onChange={(e) => setPattern(e.target.value)}
                placeholder="e.g. \bCVE-\d{4}-\d{4,7}\b"
                className="w-full px-3 py-2 font-mono text-xs bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500"
              />
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="custom-rule-flags"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Flags
              </label>
              <input
                id="custom-rule-flags"
                type="text"
                value={flags}
                onChange={(e) => setFlags(e.target.value)}
                placeholder="gi"
                className="w-full px-3 py-2 font-mono text-xs bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500"
              />
            </div>
          </div>

          {formError && <p className="text-xs text-rose-700 dark:text-rose-400">{formError}</p>}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={defangMatches}
                onChange={(e) => setDefangMatches(e.target.checked)}
                className="rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] text-sky-600 focus:ring-sky-500"
              />
              <span>Apply defanging (dots, @, http) to matches from this rule</span>
            </label>

            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-sky-600 text-white hover:bg-sky-500 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add Custom Rule</span>
            </button>
          </div>
        </form>

        {customRules.length > 0 && (
          <div className="divide-y divide-slate-200 dark:divide-slate-800/80 border border-slate-200 dark:border-slate-800/90 rounded-xl bg-white dark:bg-[#151E2E] overflow-hidden">
            {customRules.map((rule) => (
              <div
                key={rule.id}
                className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <input
                    type="checkbox"
                    aria-label={`Toggle custom rule ${rule.name}`}
                    checked={rule.enabled}
                    onChange={() => onToggleCustomRule(rule.id)}
                    className="mt-1 rounded border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0B1120] text-sky-600 focus:ring-sky-500"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {rule.name}
                      </span>
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                        ·
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">
                        {rule.defangMatches ? 'Defang enabled' : 'Preserve raw match'}
                      </span>
                    </div>
                    <code className="block mt-1 font-mono text-xs text-slate-600 dark:text-slate-300 break-all">
                      /{rule.pattern}/{rule.flags}
                    </code>
                    {customRuleErrors[rule.id] && (
                      <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                        Error: {customRuleErrors[rule.id]}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onDeleteCustomRule(rule.id)}
                  aria-label={`Delete custom rule ${rule.name}`}
                  className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded transition-colors"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
