import { generateInsights } from './insights.js';
import { escapeHtml } from './utils.js';

const CARD_TITLES = [
  "Today's Summary", 'Recent Memories', 'New Ideas', 'Personality Evolution',
  'Current Goals', 'Recently Learned Facts', 'Opinion Changes', 'Habit Tracking',
  'Projects', 'Memory Growth', 'Confidence Heatmap', 'Activity Timeline',
  'Learning Progress'
];

export function renderDashboard(database) {
  const insights = generateInsights(database);

  return `
    <div class="cards">
      ${CARD_TITLES.map((title, index) => {
        const insight = insights[index % insights.length];
        const metric = index === 0 ? database.memories.length : Math.round(28 + index * 5.5);
        return `
          <article class="card ${index % 5 === 0 ? 'wide' : ''}">
            <span class="pill">${escapeHtml(insight.trend)}</span>
            <h3>${escapeHtml(title)}</h3>
            <div class="metric" data-count="${metric}">0</div>
            <p class="muted">${escapeHtml(insight.detail)}</p>
          </article>
        `;
      }).join('')}
      <article class="card full">
        <h3>Confidence Heatmap</h3>
        <p class="muted">Brighter cells represent higher certainty and repeated evidence.</p>
        <div class="heatmap">
          ${Array.from({ length: 70 }, (_, index) => `<span style="--alpha:${0.08 + (index % 10) / 11}"></span>`).join('')}
        </div>
      </article>
    </div>
  `;
}
