import React from 'react';
import { CheckCircle2, Flame, Layers, RotateCcw } from 'lucide-react';

export default function StatsBar({ problems }) {
  const totalSolved = problems.length;
  const revisionQueue = problems.filter((p) => p.needsRevision).length;
  const easyCount = problems.filter((p) => p.difficulty === 'Easy').length;
  const mediumCount = problems.filter((p) => p.difficulty === 'Medium').length;
  const hardCount = problems.filter((p) => p.difficulty === 'Hard').length;

  const cards = [
    {
      label: 'Total Solved',
      value: totalSolved,
      sub: 'Logged problems',
      icon: CheckCircle2,
      accent: 'text-sky-400 border-sky-500/20 bg-sky-500/10',
    },
    {
      label: 'Revision Queue',
      value: revisionQueue,
      sub: 'Spaced repetition',
      icon: RotateCcw,
      accent: 'text-amber-400 border-amber-500/20 bg-amber-500/10',
    },
    {
      label: 'Easy',
      value: easyCount,
      sub: 'Fundamentals',
      icon: Layers,
      accent: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10',
    },
    {
      label: 'Medium / Hard',
      value: `${mediumCount} / ${hardCount}`,
      sub: `${mediumCount} Med · ${hardCount} Hard`,
      icon: Flame,
      accent: 'text-rose-400 border-rose-500/20 bg-rose-500/10',
    },
  ];

  return (
    <section aria-label="Problem statistics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-xl border border-slate-800/90 bg-slate-900/75 p-4 shadow-sm backdrop-blur-sm transition hover:border-slate-700"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                {card.label}
              </span>
              <span className={`rounded-lg border p-1.5 ${card.accent}`}>
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <p className="font-mono text-2xl font-bold text-slate-100">{card.value}</p>
              <span className="text-xs text-slate-500">{card.sub}</span>
            </div>
          </div>
        );
      })}
    </section>
  );
}
