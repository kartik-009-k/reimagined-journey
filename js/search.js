import { tokenize } from './utils.js';

export function searchMemories(database, query) {
  const terms = tokenize(query);
  if (!terms.length) return database.memories;

  return database.memories
    .map((memory) => ({ memory, score: scoreMemory(memory, terms) }))
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((result) => result.memory);
}

function scoreMemory(memory, terms) {
  const haystack = tokenize([
    memory.title,
    memory.description,
    memory.type,
    memory.source,
    memory.status,
    ...memory.tags
  ].join(' '));

  return terms.reduce((score, term) => {
    const exactMatches = haystack.filter((token) => token === term).length * 3;
    const partialMatches = haystack.filter((token) => token.includes(term)).length;
    return score + exactMatches + partialMatches;
  }, 0);
}
