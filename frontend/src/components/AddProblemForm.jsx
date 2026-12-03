import React, { useState } from 'react';
import { PlusCircle, Sparkles } from 'lucide-react';

const INITIAL_FORM = {
  title: '',
  topic: '',
  difficulty: 'Medium',
  notes: '',
  needsRevision: true,
};

export default function AddProblemForm({ onAddProblem, isSubmitting }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [formError, setFormError] = useState('');

  const handleChange = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (formError) setFormError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setFormError('Please enter a problem title.');
      return;
    }
    if (!form.topic.trim()) {
      setFormError('Please enter a DSA topic or pattern.');
      return;
    }

    try {
      await onAddProblem({
        title: form.title.trim(),
        topic: form.topic.trim(),
        difficulty: form.difficulty,
        notes: form.notes.trim(),
        needsRevision: form.needsRevision,
      });
      setForm(INITIAL_FORM);
      setFormError('');
    } catch (err) {
      setFormError(err.message || 'Failed to add problem.');
    }
  };

  return (
    <aside className="rounded-xl border border-slate-800/90 bg-slate-900/80 p-5 shadow-lg">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-emerald-400" />
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
            Log Solved Problem
          </h2>
        </div>
        <span className="font-mono text-xs text-slate-500">POST /api/problems</span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="problem-title" className="mb-1.5 block text-xs font-medium text-slate-300">
            Problem Title <span className="text-rose-400">*</span>
          </label>
          <input
            id="problem-title"
            type="text"
            value={form.title}
            onChange={handleChange('title')}
            placeholder="e.g., Course Schedule II"
            className="w-full rounded-lg border border-slate-700/80 bg-slate-950/90 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <div>
            <label htmlFor="problem-topic" className="mb-1.5 block text-xs font-medium text-slate-300">
              Topic / Pattern <span className="text-rose-400">*</span>
            </label>
            <input
              id="problem-topic"
              type="text"
              value={form.topic}
              onChange={handleChange('topic')}
              placeholder="e.g., Graphs & Topological Sort"
              className="w-full rounded-lg border border-slate-700/80 bg-slate-950/90 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label htmlFor="problem-difficulty" className="mb-1.5 block text-xs font-medium text-slate-300">
              Difficulty
            </label>
            <select
              id="problem-difficulty"
              value={form.difficulty}
              onChange={handleChange('difficulty')}
              className="w-full rounded-lg border border-slate-700/80 bg-slate-950/90 px-3 py-2 text-sm text-slate-100 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="problem-notes" className="mb-1.5 block text-xs font-medium text-slate-300">
            Key Intuition & Complexity Notes
          </label>
          <textarea
            id="problem-notes"
            rows={3}
            value={form.notes}
            onChange={handleChange('notes')}
            placeholder="Approach, edge cases, Time/Space complexity..."
            className="w-full resize-y rounded-lg border border-slate-700/80 bg-slate-950/90 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        <label className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2.5 transition hover:border-slate-700">
          <div>
            <span className="block text-xs font-medium text-slate-200">Flag for Revision</span>
            <span className="block text-[11px] text-slate-500">Add to spaced-repetition queue</span>
          </div>
          <input
            type="checkbox"
            checked={form.needsRevision}
            onChange={handleChange('needsRevision')}
            className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-slate-950"
          />
        </label>

        {formError && (
          <p role="alert" className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
            {formError}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <PlusCircle className="h-4 w-4" />
          {isSubmitting ? 'Saving...' : 'Add Problem'}
        </button>
      </form>
    </aside>
  );
}
