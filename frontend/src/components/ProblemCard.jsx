import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  RotateCcw,
  Trash2,
} from 'lucide-react';

const DIFFICULTY_STYLES = {
  Easy: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  Medium: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
  Hard: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
};

export default function ProblemCard({
  problem,
  onToggleRevision,
  onDelete,
  isBusy,
}) {
  const [notesExpanded, setNotesExpanded] = useState(true);
  const diffStyle = DIFFICULTY_STYLES[problem.difficulty] || DIFFICULTY_STYLES.Medium;

  return (
    <article
      className={`group rounded-xl border p-4 transition ${
        problem.needsRevision
          ? 'border-amber-500/30 bg-slate-900/90 hover:border-amber-500/50'
          : 'border-slate-800/90 bg-slate-900/60 hover:border-slate-700'
      }`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base font-semibold text-slate-100">{problem.title}</h3>
            <span className={`rounded-full border px-2.5 py-0.5 font-mono text-xs font-medium ${diffStyle}`}>
              {problem.difficulty}
            </span>
            {problem.needsRevision && (
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-300">
                <RotateCcw className="h-3 w-3" />
                Needs Revision
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Code2 className="h-3.5 w-3.5 text-slate-500" />
            <span className="font-mono text-slate-300">{problem.topic}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start">
          <button
            type="button"
            disabled={isBusy}
            onClick={() => onToggleRevision(problem.id)}
            title={problem.needsRevision ? 'Mark as mastered' : 'Flag for spaced-repetition revision'}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${
              problem.needsRevision
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
                : 'border-amber-500/30 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20'
            }`}
          >
            {problem.needsRevision ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                Mark Reviewed
              </>
            ) : (
              <>
                <RotateCcw className="h-3.5 w-3.5" />
                Revise Again
              </>
            )}
          </button>

          <button
            type="button"
            disabled={isBusy}
            onClick={() => onDelete(problem.id)}
            aria-label={`Delete ${problem.title}`}
            title="Delete problem"
            className="inline-flex items-center justify-center rounded-lg border border-slate-700/80 bg-slate-950/70 p-1.5 text-slate-400 transition hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {problem.notes && (
        <div className="mt-3 border-t border-slate-800/80 pt-2.5">
          <button
            type="button"
            onClick={() => setNotesExpanded((prev) => !prev)}
            className="flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-slate-400 transition hover:text-slate-200"
          >
            {notesExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            {notesExpanded ? 'Hide Notes' : 'Show Notes'}
          </button>
          {notesExpanded && (
            <p className="mt-2 whitespace-pre-wrap rounded-lg border border-slate-800/80 bg-slate-950/75 px-3 py-2 font-mono text-xs leading-relaxed text-slate-300">
              {problem.notes}
            </p>
          )}
        </div>
      )}
    </article>
  );
}
