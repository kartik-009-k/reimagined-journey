function average(items, selector) {
  if (!items.length) return 0;
  return Math.round(items.reduce((sum, item) => sum + selector(item), 0) / items.length);
}

function groupByType(memories) {
  return memories.reduce((groups, memory) => {
    groups[memory.type] = groups[memory.type] || [];
    groups[memory.type].push(memory);
    return groups;
  }, {});
}

export function generateInsights(database) {
  const groups = groupByType(database.memories);
  const creativeCount = (groups.Idea?.length || 0) + (groups.Thought?.length || 0) + (groups.Question?.length || 0);
  const highConfidence = [...database.memories].sort((a, b) => b.confidence - a.confidence)[0];
  const mostImportant = [...database.memories].sort((a, b) => b.importance - a.importance)[0];
  const changedBeliefs = database.memories.filter((memory) => memory.versionHistory.length > 0);

  return [
    {
      title: 'Memory graph density',
      detail: `The model currently preserves ${database.memories.length} signals across ${Object.keys(groups).length} domains.`,
      trend: '+18% readiness'
    },
    {
      title: 'Confidence calibration',
      detail: `Average confidence is ${average(database.memories, (memory) => memory.confidence)}%. Strongest evidence: ${highConfidence?.title || 'none yet'}.`,
      trend: 'stable'
    },
    {
      title: 'Creative surface area',
      detail: `${creativeCount} ideas, thoughts, questions, or dreams are available to become tasks, projects, research, or goals.`,
      trend: '+7 ideas/week'
    },
    {
      title: 'Belief evolution',
      detail: `${changedBeliefs.length} memories have preserved previous versions, making opinion shifts explainable instead of destructive.`,
      trend: 'versioned'
    },
    {
      title: 'Current gravitational center',
      detail: `The strongest priority is “${mostImportant?.title || 'unknown'},” suggesting where the system should ask follow-up questions next.`,
      trend: 'ask next'
    },
    {
      title: 'Advisor prompt',
      detail: 'When confidence is below 50%, advisor mode should challenge the belief and ask for contradictory evidence before reinforcing it.',
      trend: 'critical thinking'
    }
  ];
}
