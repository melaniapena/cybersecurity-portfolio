import { ArrowUpRight } from 'lucide-react';
import { SAMPLE_DATASETS } from '../data/samples';
import type { SampleDataset } from '../types/ioc';

interface SamplesViewProps {
  onLoadSample: (sample: SampleDataset) => void;
}

export function SamplesView({ onLoadSample }: SamplesViewProps) {
  return (
    <main className="max-w-[1140px] mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div className="max-w-2xl">
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Synthetic DFIR Samples
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Test extraction, deduplication, private IP filtering, and defanging with realistic investigation inputs. Every sample uses RFC-5737 documentation IP blocks and RFC-2606 .example domains.
        </p>
      </div>

      <div className="space-y-5">
        {SAMPLE_DATASETS.map((sample) => (
          <article
            key={sample.id}
            className="bg-white dark:bg-[#151E2E] border border-slate-200 dark:border-slate-800/90 rounded-xl overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800/90 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                  {sample.title}
                </h2>
                <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="text-sky-700 dark:text-sky-400 font-medium">
                    {sample.sourceType}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{sample.summary}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onLoadSample(sample)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-sky-600 hover:bg-sky-500 text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <span>Load in Workbench</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <pre className="p-5 font-mono text-[12px] leading-relaxed text-slate-700 dark:text-slate-300 bg-slate-50/70 dark:bg-[#0B1120] overflow-x-auto max-h-60">
              <code>{sample.content}</code>
            </pre>
          </article>
        ))}
      </div>
    </main>
  );
}
