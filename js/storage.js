import { MEMORY_TYPES, clampPercent, now, parseTags, uid } from './utils.js';

const STORAGE_KEY = 'personal-ai-memory-engine:v2';

function createMemory(overrides) {
  const timestamp = overrides.createdDate || now();

  return {
    id: overrides.id || uid(),
    title: overrides.title,
    description: overrides.description,
    type: overrides.type || MEMORY_TYPES[0],
    createdDate: timestamp,
    updatedDate: overrides.updatedDate || timestamp,
    confidence: clampPercent(overrides.confidence ?? 70),
    importance: clampPercent(overrides.importance ?? 50),
    tags: overrides.tags || [],
    source: overrides.source || 'manual capture',
    related: overrides.related || [],
    timelinePosition: overrides.timelinePosition || timestamp,
    status: overrides.status || 'active',
    versionHistory: overrides.versionHistory || []
  };
}

function createSeed() {
  return {
    memories: [
      createMemory({
        title: 'Build a personal AI memory engine',
        description: 'The owner wants a digital model that learns from facts, ideas, beliefs, habits, conversations, projects, and changes over time.',
        type: 'Goal',
        confidence: 96,
        importance: 95,
        tags: ['ai', 'identity', 'product'],
        source: 'initial brief'
      }),
      createMemory({
        title: 'Prefers tools that are not generic chatbots',
        description: 'The system should understand the owner over time instead of simply storing notes or generating generic assistant responses.',
        type: 'Preference',
        confidence: 91,
        importance: 88,
        tags: ['product', 'personalization'],
        source: 'initial brief'
      }),
      createMemory({
        title: 'Values premium minimal interfaces',
        description: 'The desired experience combines Apple, Linear, Notion, and Perplexity-like polish with a dark intelligence dashboard aesthetic.',
        type: 'Preference',
        confidence: 87,
        importance: 76,
        tags: ['design', 'ui'],
        source: 'initial brief'
      })
    ],
    tasks: [
      {
        id: uid(),
        title: 'Complete personality onboarding',
        priority: 'High',
        deadline: '',
        progress: 20,
        dependencies: [],
        relatedMemories: [],
        relatedIdeas: []
      }
    ],
    ideas: [],
    relationships: [],
    personality: {
      communicationStyle: 'Direct, thoughtful, high signal',
      humor: 'Dry and subtle',
      introversion: 55,
      optimism: 67,
      riskTolerance: 58,
      decisionMaking: 'Evidence-led, but comfortable with intuition for creative bets',
      careerGoals: ['Build useful AI-native software', 'Create systems that compound personal knowledge'],
      interests: ['AI', 'software', 'robotics', 'startups'],
      musicTaste: 'Unknown — needs onboarding evidence',
      learningStyle: 'Build first, refine through feedback',
      creativity: 74,
      leadership: 'Calm, precise, product-minded',
      stressHandling: 'Unknown — ask during onboarding',
      values: ['simplicity', 'accuracy', 'long-term memory'],
      lifestyle: 'Unknown — needs ongoing observation',
      favoriteTechnologies: ['Vanilla JavaScript', 'Local-first software'],
      favoriteBooks: [],
      favoriteMovies: []
    },
    history: []
  };
}

export function loadDatabase() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    const seed = createSeed();
    saveDatabase(seed);
    return seed;
  }

  return JSON.parse(saved);
}

export function saveDatabase(database) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(database, null, 2));
  return database;
}

export function addMemory(database, formData) {
  const memory = createMemory({
    title: formData.title,
    description: formData.description,
    type: formData.type,
    confidence: formData.confidence,
    importance: formData.importance,
    tags: parseTags(formData.tags),
    source: formData.source
  });

  database.memories.unshift(memory);
  database.history.unshift({
    id: uid(),
    memoryId: memory.id,
    action: 'created',
    date: now(),
    snapshot: structuredClone(memory)
  });

  return saveDatabase(database);
}

export function evolveMemory(database, memoryId, patch) {
  const memory = database.memories.find((candidate) => candidate.id === memoryId);
  if (!memory) return database;

  memory.versionHistory.push({
    date: now(),
    snapshot: structuredClone(memory),
    reason: patch.reason || 'New evidence changed this memory.'
  });

  Object.assign(memory, patch, { updatedDate: now() });
  database.history.unshift({
    id: uid(),
    memoryId,
    action: 'evolved',
    date: now(),
    snapshot: structuredClone(memory)
  });

  return saveDatabase(database);
}

export function exportSeparateJsonFiles(database) {
  return {
    'facts.json': database.memories.filter((memory) => memory.type === 'Fact'),
    'beliefs.json': database.memories.filter((memory) => ['Belief', 'Opinion'].includes(memory.type)),
    'goals.json': database.memories.filter((memory) => memory.type === 'Goal'),
    'ideas.json': database.memories.filter((memory) => ['Idea', 'Thought', 'Question', 'Dream'].includes(memory.type)),
    'tasks.json': database.tasks,
    'projects.json': database.memories.filter((memory) => memory.type === 'Project'),
    'timeline.json': database.memories.map((memory) => ({
      id: memory.id,
      title: memory.title,
      type: memory.type,
      date: memory.timelinePosition,
      confidence: memory.confidence
    })),
    'personality.json': database.personality,
    'relationships.json': database.relationships,
    'history.json': database.history
  };
}
