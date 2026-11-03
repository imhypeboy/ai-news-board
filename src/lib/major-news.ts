import type { Item } from './types.ts';
export function selectMajorNews(items: Item[], today: string): Item[] {
  const since=new Date(`${today}T00:00:00Z`);since.setUTCDate(since.getUTCDate()-13);
  const cutoff=since.toISOString().slice(0,10);
  const eligible=items.filter(i=>i.date>=cutoff&&i.date<=today&&(i.kind==='model'||i.kind==='pricing'||/deprecation|end of life|discontinu|shutdown/i.test(i.title)));
  const sorted=[...eligible].sort((a,b)=>b.date.localeCompare(a.date)||a.id.localeCompare(b.id));
  const companies=new Set<string>();
  return sorted.filter(i=>{if(companies.has(i.company))return false;companies.add(i.company);return true;}).slice(0,3);
}
