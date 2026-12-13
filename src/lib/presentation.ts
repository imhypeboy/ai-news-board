import { shortTitles } from './card-copy.ts';
import briefsData from './briefs.json';
import { changes } from './changes.ts';
import { verifiedGuides } from './guides.ts';
import type { Item } from './types.ts';
const briefs:Record<string,{text:string}>=briefsData;
export const headline=(item:Item)=>shortTitles[item.id]??verifiedGuides[item.url]?.titleKo??changes[item.id]?.changed??item.summary??briefs[item.id]?.text??item.title;
export const searchableText=(item:Item)=>[item.title,headline(item),verifiedGuides[item.url]?.summary,changes[item.id]?.product,changes[item.id]?.audience,changes[item.id]?.where,changes[item.id]?.condition].filter(Boolean).join(' ').toLocaleLowerCase();
/** 상세 본문용 한국어 요약. 수집 요약 → 편집 설명 순서이며, 없으면 null (제목을 대신 만들지 않아요). */
export const koreanSummary=(item:Item)=>verifiedGuides[item.url]?.summary??item.summary??briefs[item.id]?.text??null;
/** 상세 제목: 검증된 한국어 제목이 있으면 그것, 없으면 원문 제목. 긴 요약을 제목으로 쓰지 않아요. */
export const detailTitle=(item:Item)=>shortTitles[item.id]??changes[item.id]?.product??verifiedGuides[item.url]?.titleKo??item.title;
