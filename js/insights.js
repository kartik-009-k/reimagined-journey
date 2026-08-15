export function generateInsights(db){const byType=Object.groupBy?Object.groupBy(db.memories,m=>m.type):db.memories.reduce((a,m)=>(a[m.type]??=[]).push(m)&&a,{});const avg=arr=>Math.round(arr.reduce((s,m)=>s+m.confidence,0)/(arr.length||1));return [
`Memory graph contains ${db.memories.length} preserved signals across ${Object.keys(byType).length} domains.`,
`Average confidence is ${avg(db.memories)}%, strongest around ${(db.memories.sort((a,b)=>b.confidence-a.confidence)[0]||{}).title||'new evidence'}.`,
`Ideas and thoughts represent ${(byType.Idea?.length||0)+(byType.Thought?.length||0)} creative inputs; promote promising ones into projects or goals.`,
`Belief evolution is tracked with immutable versions, so changed opinions create a causal trail instead of erasing history.`,
`High-importance memories are clustering around ${(db.memories[0]?.tags||['identity'])[0]}, suggesting an emerging priority.`]}
