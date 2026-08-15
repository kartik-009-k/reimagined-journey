import { escapeHtml, formatDate } from './utils.js';

export function renderTimeline(database) {
  return `
    <article class="card full">
      <div class="section-head">
        <div>
          <p class="eyebrow">Master timeline</p>
          <h2>Everything in one chronological model</h2>
        </div>
        <span class="pill">${database.memories.length} events</span>
      </div>
      <div class="timeline">
        ${database.memories.map((memory) => `
          <div class="timeline-item">
            <strong>${escapeHtml(memory.title)}</strong>
            <p class="muted">${formatDate(memory.timelinePosition)} · ${escapeHtml(memory.type)} · ${escapeHtml(memory.status)}</p>
          </div>
        `).join('')}
      </div>
    </article>
  `;
}
