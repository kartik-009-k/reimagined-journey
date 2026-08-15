import { escapeHtml } from './utils.js';

const ONBOARDING_AREAS = [
  'Communication style', 'Humor', 'Introversion', 'Optimism', 'Risk tolerance',
  'Decision making', 'Politics optional', 'Religion optional', 'Career goals',
  'Interests', 'Music taste', 'Learning style', 'Creativity', 'Leadership',
  'Stress handling', 'Values', 'Lifestyle', 'Favorite technologies',
  'Favorite books', 'Favorite movies'
];

export function renderPersonality(database) {
  return `
    <div class="cards">
      <article class="card wide">
        <p class="eyebrow">Adaptive owner model</p>
        <h2>Personality profile</h2>
        <p class="muted">This profile is a living hypothesis. Future evidence should update confidence without erasing previous versions.</p>
        ${Object.entries(database.personality).map(([key, value]) => `
          <p><span class="pill">${escapeHtml(key)}</span> ${escapeHtml(Array.isArray(value) ? value.join(', ') : value)}</p>
        `).join('')}
      </article>
      <article class="card">
        <h3>Onboarding questionnaire</h3>
        <p class="muted">First launch should ask detailed questions before the engine pretends to know the owner.</p>
        <div class="tag-cloud">${ONBOARDING_AREAS.map((area) => `<span>${escapeHtml(area)}</span>`).join('')}</div>
        <button class="primary" data-capture>Capture answer</button>
      </article>
    </div>
  `;
}
