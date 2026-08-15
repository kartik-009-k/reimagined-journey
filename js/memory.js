import { escapeHtml, formatDate, memoryScore } from './utils.js';

export function renderMemoryList(memories, heading = 'Memory vault') {
  return `
    <div class="cards">
      <article class="card full hero-card">
        <p class="eyebrow">Immutable evidence layer</p>
        <h2>${escapeHtml(heading)}</h2>
        <p class="muted">Every memory keeps identity, confidence, importance, source, relationships, status, timeline position, and version history.</p>
      </article>
      ${memories.map(renderMemoryCard).join('') || renderEmptyState()}
    </div>
  `;
}

function renderMemoryCard(memory) {
  return `
    <article class="card memory-card" data-memory-id="${escapeHtml(memory.id)}">
      <div class="card-row">
        <span class="pill">${escapeHtml(memory.type)}</span>
        <span class="pill">score ${memoryScore(memory)}</span>
      </div>
      <h3>${escapeHtml(memory.title)}</h3>
      <p class="muted">${escapeHtml(memory.description)}</p>
      <div class="confidence-bar" aria-label="${memory.confidence}% confidence">
        <span style="width:${memory.confidence}%"></span>
      </div>
      <p>
        <span class="pill">${memory.confidence}% confidence</span>
        <span class="pill">${memory.importance}% importance</span>
        <span class="pill">${memory.versionHistory.length} versions</span>
      </p>
      <small class="muted">${formatDate(memory.createdDate)} · ${escapeHtml(memory.source)}</small>
    </article>
  `;
}

function renderEmptyState() {
  return `
    <article class="card">
      <h3>No matching memories</h3>
      <p class="muted">Capture evidence with ⌘K or broaden your search.</p>
    </article>
  `;
}
