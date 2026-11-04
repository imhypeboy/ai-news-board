import briefsData from './briefs.json';
import { changes } from './changes.ts';
import { verifiedGuides } from './guides.ts';
import type { Item } from './types.ts';
const briefs:Record<string,{text:string}>=briefsData;
export const headline=(item:Item)=>verifiedGuides[item.url]?.titleKo??changes[item.id]?.changed??item.summary??briefs[item.id]?.text??item.title;
export const searchableText=(item:Item)=>[item.title,headline(item),verifiedGuides[item.url]?.summary,changes[item.id]?.product,changes[item.id]?.audience,changes[item.id]?.where,changes[item.id]?.condition].filter(Boolean).join(' ').toLocaleLowerCase();
