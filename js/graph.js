import { escapeHtml } from './utils.js';

export function renderGraph(database) {
  const nodes = database.memories.slice(0, 12);

  return `
    <article class="card full">
      <p class="eyebrow">Relationship graph</p>
      <h2>Connected memories</h2>
      <p class="muted">Projects, GitHub activity, coding sessions, skills, and goals can be connected as navigable nodes.</p>
      <div class="graph">
        ${nodes.map((memory, index) => `
          <button class="node" style="left:${8 + (index * 17) % 78}%;top:${12 + (index * 29) % 70}%" data-id="${escapeHtml(memory.id)}">
            ${escapeHtml(memory.title)}
          </button>
        `).join('')}
      </div>
    </article>
  `;
}
