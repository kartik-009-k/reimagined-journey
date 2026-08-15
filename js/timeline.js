import {fmt} from './utils.js';
export const timeline=db=>`<div class="card full"><h3>Master timeline</h3><div class="timeline">${db.memories.map(m=>`<div class="item dot"><strong>${m.title}</strong><p class="muted">${fmt(m.timelinePosition)} · ${m.type} · ${m.status}</p></div>`).join('')}</div></div>`;
