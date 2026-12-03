import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Filter,
  Loader2,
  RefreshCw,
  RotateCcw,
  Search,
  Terminal,
} from 'lucide-react';
import {
  createProblem,
  deleteProblem,
  fetchProblems,
  toggleProblemRevision,
} from './api.js';
import StatsBar from './components/StatsBar.jsx';
import AddProblemForm from './components/AddProblemForm.jsx';
import ProblemCard from './components/ProblemCard.jsx';

const DIFFICULTIES = ['All', 'Easy', 'Medium', 'Hard'];

export default function App() {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [busyIds, setBusyIds] = useState(() => new Set());

  const [onlyNeedsRevision, setOnlyNeedsRevision] = useState(false);
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const loadProblems = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchProblems();
      setProblems(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Unable to connect to SkillSprint API.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProblems();
  }, []);

  const handleAddProblem = async (payload) => {
    setIsSubmitting(true);
    try {
      const created = await createProblem(payload);
      setProblems((prev) => [created, ...prev]);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleRevision = async (id) => {
    setBusyIds((prev) => new Set(prev).add(id));
    setError('');
    try {
      const updated = await toggleProblemRevision(id);
      setProblems((prev) => prev.map((p) => (p.id === id ? updated : p)));
    } catch (err) {
      setError(err.message || 'Failed to update revision status.');
    } finally {
      setBusyIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  };

  const handleDelete = async (id) => {
    setBusyIds((prev) => new Set(prev).add(id));
    setError('');
    try {
      await deleteProblem(id);
      setProblems((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setError(err.message || 'Failed to delete problem.');
    } finally {
      setBusyIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  };

  const filteredProblems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return problems.filter((problem) => {
      if (onlyNeedsRevision && !problem.needsRevision) return false;
      if (difficultyFilter !== 'All' && problem.difficulty !== difficultyFilter) return false;
      if (query) {
        const haystack = `${problem.title} ${problem.topic} ${problem.notes || ''}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }, [problems, onlyNeedsRevision, difficultyFilter, searchQuery]);

  return (
    <div className="min-h-screen text-slate-100">
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
              <Terminal className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-slate-100">SkillSprint</h1>
                <span className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] text-emerald-400">
                  v1.0
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Coding Interview &amp; DSA Spaced-Repetition Tracker
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={loadProblems}
            disabled={loading}
            className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-slate-700 hover:text-white disabled:opacity-50 sm:self-auto"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Sync Storage
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <StatsBar problems={problems} />

        {error && (
          <div
            role="alert"
            className="flex items-center justify-between gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
          >
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={loadProblems}
              className="rounded-md border border-rose-500/30 px-2.5 py-1 font-mono text-xs hover:bg-rose-500/20"
            >
              Retry
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <AddProblemForm onAddProblem={handleAddProblem} isSubmitting={isSubmitting} />
          </div>

          <section className="space-y-4 lg:col-span-8" aria-label="Problem tracker list">
            <div className="rounded-xl border border-slate-800/90 bg-slate-900/75 p-4">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by title, topic, or notes..."
                    className="w-full rounded-lg border border-slate-700/80 bg-slate-950/90 py-2 pl-9 pr-3 text-sm text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setOnlyNeedsRevision((prev) => !prev)}
                  aria-pressed={onlyNeedsRevision}
                  className={`inline-flex items-center justify-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                    onlyNeedsRevision
                      ? 'border-amber-500/50 bg-amber-500/20 text-amber-200'
                      : 'border-slate-700 bg-slate-950/80 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Needs Revision Only
                </button>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 inline-flex items-center gap-1 text-xs text-slate-400">
                    <Filter className="h-3.5 w-3.5" />
                    Difficulty:
                  </span>
                  {DIFFICULTIES.map((diff) => {
                    const active = difficultyFilter === diff;
                    return (
                      <button
                        key={diff}
                        type="button"
                        onClick={() => setDifficultyFilter(diff)}
                        className={`rounded-md px-2.5 py-1 font-mono text-xs transition ${
                          active
                            ? 'bg-emerald-500/20 font-semibold text-emerald-300 ring-1 ring-emerald-500/40'
                            : 'bg-slate-950/60 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {diff}
                      </button>
                    );
                  })}
                </div>

                <span className="font-mono text-xs text-slate-500">
                  Showing {filteredProblems.length} of {problems.length}
                </span>
              </div>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-slate-800/80 bg-slate-900/50 py-14 text-slate-400">
                <Loader2 className="h-6 w-6 animate-spin text-emerald-400" />
                <p className="mt-2 font-mono text-xs">Loading problems from data.json...</p>
              </div>
            ) : filteredProblems.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-800 bg-slate-900/40 py-12 text-center">
                <p className="text-sm font-medium text-slate-300">No matching problems found</p>
                <p className="mt-1 text-xs text-slate-500">
                  {problems.length === 0
                    ? 'Add your first solved DSA problem using the form.'
                    : 'Try clearing the search query or difficulty / revision filters.'}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredProblems.map((problem) => (
                  <ProblemCard
                    key={problem.id}
                    problem={problem}
                    onToggleRevision={handleToggleRevision}
                    onDelete={handleDelete}
                    isBusy={busyIds.has(problem.id)}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
