export const uid=()=>crypto.randomUUID?crypto.randomUUID():`${Date.now()}-${Math.random()}`;
export const now=()=>new Date().toISOString();
export const fmt=d=>new Intl.DateTimeFormat(undefined,{month:'short',day:'numeric',year:'numeric'}).format(new Date(d));
export const clamp=(n,min=0,max=100)=>Math.max(min,Math.min(max,Number(n)||0));
export const memoryTypes=['Fact','Opinion','Belief','Habit','Goal','Idea','Thought','Task','Project','Conversation','Coding Session','Purchase','Music','Important Event','Relationship','Preference','Skill','Question','Reflection','Dream'];
export function scoreMemory(m){return Math.round((m.confidence*.45)+(m.importance*.45)+(m.versionHistory.length*2));}
export function tokenize(v){return String(v).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)}
