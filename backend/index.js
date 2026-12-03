const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 5000;
const DATA_FILE = path.join(__dirname, 'data.json');
const VALID_DIFFICULTIES = new Set(['Easy', 'Medium', 'Hard']);

app.use(cors());
app.use(express.json());

/**
 * Read problems array from local data.json.
 * Initializes an empty array file if missing.
 */
function readProblems() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2), 'utf8');
    return [];
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  const parsed = JSON.parse(raw || '[]');
  return Array.isArray(parsed) ? parsed : [];
}

/**
 * Persist problems array to local data.json.
 */
function writeProblems(problems) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(problems, null, 2) + '\n', 'utf8');
}

/**
 * Health check endpoint.
 */
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

/**
 * Retrieve all tracked DSA problems.
 */
app.get('/api/problems', (_req, res) => {
  try {
    const problems = readProblems();
    res.json(problems);
  } catch (err) {
    console.error('Failed to read problems:', err);
    res.status(500).json({ error: 'Failed to load problems from storage.' });
  }
});

/**
 * Add a new DSA problem with input validation.
 */
app.post('/api/problems', (req, res) => {
  try {
    const { title, topic, difficulty, notes, needsRevision } = req.body || {};

    if (typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({ error: 'Title is required and must be a non-empty string.' });
    }
    if (typeof topic !== 'string' || !topic.trim()) {
      return res.status(400).json({ error: 'Topic is required and must be a non-empty string.' });
    }
    if (typeof difficulty !== 'string' || !VALID_DIFFICULTIES.has(difficulty)) {
      return res.status(400).json({ error: 'Difficulty must be one of: Easy, Medium, Hard.' });
    }
    if (notes !== undefined && typeof notes !== 'string') {
      return res.status(400).json({ error: 'Notes must be a string.' });
    }
    if (needsRevision !== undefined && typeof needsRevision !== 'boolean') {
      return res.status(400).json({ error: 'needsRevision must be a boolean.' });
    }

    const newProblem = {
      id: `prob-${crypto.randomUUID()}`,
      title: title.trim(),
      topic: topic.trim(),
      difficulty,
      notes: (notes || '').trim(),
      needsRevision: Boolean(needsRevision),
      createdAt: new Date().toISOString(),
    };

    const problems = readProblems();
    problems.unshift(newProblem);
    writeProblems(problems);

    res.status(201).json(newProblem);
  } catch (err) {
    console.error('Failed to create problem:', err);
    res.status(500).json({ error: 'Failed to save problem to storage.' });
  }
});

/**
 * Toggle the needsRevision flag for a problem by ID.
 */
app.patch('/api/problems/:id/revision', (req, res) => {
  try {
    const { id } = req.params;
    const problems = readProblems();
    const index = problems.findIndex((p) => p.id === id);

    if (index === -1) {
      return res.status(404).json({ error: 'Problem not found.' });
    }

    const updated = {
      ...problems[index],
      needsRevision: !problems[index].needsRevision,
    };
    problems[index] = updated;
    writeProblems(problems);

    res.json(updated);
  } catch (err) {
    console.error('Failed to toggle revision status:', err);
    res.status(500).json({ error: 'Failed to update problem in storage.' });
  }
});

/**
 * Delete a problem by ID.
 */
app.delete('/api/problems/:id', (req, res) => {
  try {
    const { id } = req.params;
    const problems = readProblems();
    const index = problems.findIndex((p) => p.id === id);

    if (index === -1) {
      return res.status(404).json({ error: 'Problem not found.' });
    }

    const [removed] = problems.splice(index, 1);
    writeProblems(problems);

    res.json({ deleted: true, id: removed.id });
  } catch (err) {
    console.error('Failed to delete problem:', err);
    res.status(500).json({ error: 'Failed to delete problem from storage.' });
  }
});

app.listen(PORT, () => {
  console.log(`SkillSprint API listening on port ${PORT}`);
});
