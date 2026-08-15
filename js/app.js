import { animateCounters } from './animations.js';
import { renderChat } from './chat.js';
import { renderDashboard } from './dashboard.js';
import { renderGraph } from './graph.js';
import { generateInsights } from './insights.js';
import { renderMemoryList } from './memory.js';
import { renderPersonality } from './personality.js';
import { searchMemories } from './search.js';
import { addMemory, exportSeparateJsonFiles, loadDatabase } from './storage.js';
import { renderTasks } from './tasks.js';
import { renderTimeline } from './timeline.js';
import { MEMORY_TYPES, ROUTES, escapeHtml } from './utils.js';

let database = loadDatabase();
let activeRoute = 'Dashboard';

const app = document.querySelector('#app');
const pageTitle = document.querySelector('#pageTitle');
const nav = document.querySelector('#mainNav');
const dialog = document.querySelector('#memoryDialog');
const form = document.querySelector('#memoryForm');
const searchInput = document.querySelector('#globalSearch');
const typeSelect = document.querySelector('[name="type"]');

const routeRenderers = {
  Dashboard: () => renderDashboard(database),
  Memory: () => renderMemoryList(database.memories),
  Timeline: () => renderTimeline(database),
  Ideas: () => renderMemoryList(database.memories.filter((memory) => ['Idea', 'Thought', 'Question', 'Dream'].includes(memory.type)), 'Ideas, thoughts, questions, and dreams'),
  Thoughts: () => renderMemoryList(database.memories.filter((memory) => memory.type === 'Thought'), 'Thought stream'),
  Tasks: () => renderTasks(database),
  Personality: () => renderPersonality(database),
  Insights: () => renderInsights(),
  Chat: () => renderChat(database),
  Settings: () => renderSettings()
};

function boot() {
  typeSelect.innerHTML = MEMORY_TYPES.map((type) => `<option>${type}</option>`).join('');
  renderNavigation();
  bindEvents();
  render('Dashboard');
}

function renderNavigation() {
  nav.innerHTML = ROUTES.map((route) => `<button type="button" data-route="${route}">${route}</button>`).join('');
}

function bindEvents() {
  nav.addEventListener('click', (event) => {
    const button = event.target.closest('[data-route]');
    if (button) render(button.dataset.route);
  });

  document.querySelector('#quickCapture').addEventListener('click', () => dialog.showModal());

  document.addEventListener('click', (event) => {
    if (event.target.matches('[data-capture]')) dialog.showModal();
  });

  form.addEventListener('submit', (event) => {
    if (event.submitter?.value === 'cancel') return;
    const formData = Object.fromEntries(new FormData(form));
    database = addMemory(database, formData);
    form.reset();
    render(activeRoute);
  });

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim();
    if (!query) {
      render(activeRoute);
      return;
    }

    pageTitle.textContent = 'Search';
    app.innerHTML = renderMemoryList(searchMemories(database, query), `Search results for “${query}”`);
  });

  document.addEventListener('keydown', (event) => {
    const isTyping = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName);

    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      dialog.showModal();
    }

    if (event.key === '/' && !isTyping) {
      event.preventDefault();
      searchInput.focus();
    }
  });
}

function render(route) {
  activeRoute = route;
  pageTitle.textContent = route;
  nav.querySelectorAll('button').forEach((button) => {
    button.classList.toggle('active', button.dataset.route === route);
  });
  app.innerHTML = routeRenderers[route]();
  animateCounters(app);
}

function renderInsights() {
  return `
    <div class="cards">
      ${generateInsights(database).map((insight) => `
        <article class="card">
          <span class="pill">${escapeHtml(insight.trend)}</span>
          <h3>${escapeHtml(insight.title)}</h3>
          <p>${escapeHtml(insight.detail)}</p>
        </article>
      `).join('')}
      ${renderGraph(database)}
    </div>
  `;
}

function renderSettings() {
  return `
    <article class="card full">
      <p class="eyebrow">Local-first architecture</p>
      <h2>Separate JSON export domains</h2>
      <p class="muted">This browser-only prototype stores data in localStorage and exposes a domain-separated JSON shape for future file adapters.</p>
      <pre>${escapeHtml(JSON.stringify(exportSeparateJsonFiles(database), null, 2))}</pre>
    </article>
  `;
}

boot();
