export const MEMORY_TYPES = [
  'Fact', 'Opinion', 'Belief', 'Habit', 'Goal', 'Idea', 'Thought', 'Task',
  'Project', 'Conversation', 'Coding Session', 'Purchase', 'Music',
  'Important Event', 'Relationship', 'Preference', 'Skill', 'Question',
  'Reflection', 'Dream'
];

export const ROUTES = [
  'Dashboard', 'Memory', 'Timeline', 'Ideas', 'Thoughts', 'Tasks',
  'Personality', 'Insights', 'Chat', 'Settings'
];

export function uid() {
  return crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
}

export function now() {
  return new Date().toISOString();
}

export function formatDate(value) {
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date(value));
}

export function clampPercent(value) {
  return Math.max(0, Math.min(100, Number(value) || 0));
}

export function parseTags(value = '') {
  return value.split(',').map((tag) => tag.trim()).filter(Boolean);
}

export function escapeHtml(value = '') {
  return String(value).replace(/[&<>'"]/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  })[char]);
}

export function tokenize(value) {
  return String(value).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
}

export function memoryScore(memory) {
  return Math.round((memory.confidence * 0.45) + (memory.importance * 0.45) + (memory.versionHistory.length * 4));
}
