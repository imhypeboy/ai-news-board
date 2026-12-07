import type { Item } from './types.ts';
export function selectMajorNews(items: Item[], today: string): Item[] {
  const since=new Date(`${today}T00:00:00Z`);since.setUTCDate(since.getUTCDate()-13);
  const cutoff=since.toISOString().slice(0,10);
  const eligible=items.filter(i=>i.date>=cutoff&&i.date<=today&&(i.kind==='model'||i.kind==='pricing'||/deprecation|end of life|discontinu|shutdown/i.test(i.title)));
  const sorted=[...eligible].sort((a,b)=>b.date.localeCompare(a.date)||a.id.localeCompare(b.id));
  const companies=new Set<string>();
  return sorted.filter(i=>{if(companies.has(i.company))return false;companies.add(i.company);return true;}).slice(0,3);
}

const words=(title:string)=>new Set(title.toLowerCase().match(/[a-z0-9가-힣]+/g)??[]);
/** 두 회사가 함께 낸 같은 발표(공동 성명 등): 날짜가 하루 이내이고 제목 낱말이 80% 이상 겹침 */
export function sameAnnouncement(a:Item,b:Item):boolean{
  if(a.company===b.company)return false;
  const days=Math.abs(Date.parse(a.date)-Date.parse(b.date))/86400000;
  if(days>1)return false;
  const x=words(a.title),y=words(b.title);
  if(Math.min(x.size,y.size)<4)return false; // 짧은 제목은 우연히 같을 수 있음
  const shared=[...x].filter(w=>y.has(w)).length;
  return shared/Math.max(1,new Set([...x,...y]).size)>=.8;
}
const isMajor=(i:Item)=>i.kind==='model'||i.kind==='pricing'||/deprecation|end of life|discontinu|shutdown/i.test(i.title);
/**
 * 첫 화면 캐러셀에 넣을 최근 공식 발표 (최근 14일, 최대 limit건).
 * 순서: 모델·가격·서비스 종료(selectMajorNews와 같은 기준) → 그 밖의 발표. 같은 묶음 안에서는 최신순.
 * 한 회사가 앞자리를 다 차지하지 않도록, 회사마다 한 건씩 먼저 고르고 남은 자리를 같은 순서로 채움. 두 회사가 함께 낸 같은 발표는 한 장만.
 */
export function selectCarouselNews(items: Item[], today: string, limit=5): Item[] {
  const since=new Date(`${today}T00:00:00Z`);since.setUTCDate(since.getUTCDate()-13);
  const cutoff=since.toISOString().slice(0,10);
  const ranked=items.filter(i=>i.date>=cutoff&&i.date<=today)
    .sort((a,b)=>Number(isMajor(b))-Number(isMajor(a))||b.date.localeCompare(a.date)||a.id.localeCompare(b.id))
    .filter((i,n,all)=>!all.slice(0,n).some(prev=>sameAnnouncement(prev,i)));
  const companies=new Set<string>();
  const first=ranked.filter(i=>{if(companies.has(i.company))return false;companies.add(i.company);return true;});
  const rest=ranked.filter(i=>!first.includes(i));
  return [...first,...rest].slice(0,limit);
}
