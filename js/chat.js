import { escapeHtml } from './utils.js';

const MODES = ['Assistant', 'Memory Search', 'Respond As Me', 'Advisor', 'Reflect'];

export function renderChat(database) {
  const anchor = database.memories[0];

  return `
    <article class="card full chat">
      <div class="section-head">
        <div>
          <p class="eyebrow">Not another chatbot</p>
          <h2>Memory-aware conversation</h2>
        </div>
        <span class="pill">${MODES.length} modes</span>
      </div>
      <div class="messages">
        <div class="bubble">I reference preserved memories, confidence, and version history before answering.</div>
        <div class="bubble me">Respond as me: why does this product matter?</div>
        <div class="bubble">You would probably say: “A memory engine matters because it models how I change, not just what I typed once.” This connects to ${escapeHtml(anchor?.title || 'your initial goal')}.</div>
        <div class="bubble advisor">Advisor mode: if a belief has weak evidence, I should challenge it and ask what would change your mind.</div>
      </div>
      <div class="composer">
        <select aria-label="Chat mode">${MODES.map((mode) => `<option>${mode}</option>`).join('')}</select>
        <input placeholder="Ask with memory awareness..." />
      </div>
    </article>
  `;
}
