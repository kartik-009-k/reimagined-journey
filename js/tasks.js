import { escapeHtml } from './utils.js';

export function renderTasks(database) {
  return `
    <div class="cards">
      <article class="card full">
        <p class="eyebrow">Commitments connected to memory</p>
        <h2>Tasks</h2>
        <p class="muted">Tasks are not isolated todos. Each one can connect to goals, ideas, dependencies, and memories.</p>
      </article>
      ${database.tasks.map((task) => `
        <article class="card">
          <span class="pill">${escapeHtml(task.priority)} priority</span>
          <h3>${escapeHtml(task.title)}</h3>
          <div class="confidence-bar"><span style="width:${task.progress}%"></span></div>
          <p class="muted">${task.progress}% complete · ${task.dependencies.length} dependencies</p>
        </article>
      `).join('') || '<article class="card"><h3>No tasks yet</h3><p class="muted">Promote an idea or goal into a task.</p></article>'}
    </div>
  `;
}
