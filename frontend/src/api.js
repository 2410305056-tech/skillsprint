const RAW_API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const API_BASE = RAW_API_URL.replace(/\/+$/, '');

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.error || `Request failed with status ${response.status}`);
  }
  return data;
}

export function fetchProblems() {
  return request('/api/problems');
}

export function createProblem(payload) {
  return request('/api/problems', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function toggleProblemRevision(id) {
  return request(`/api/problems/${encodeURIComponent(id)}/revision`, {
    method: 'PATCH',
  });
}

export function deleteProblem(id) {
  return request(`/api/problems/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}
