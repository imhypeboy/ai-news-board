import { expect, it } from 'vitest';
import { selectMajorNews } from './major-news.ts';
import type { Item } from './types.ts';
const item=(id:string,date:string,kind:Item['kind']='model',company:Item['company']='openai',title='Release'):Item=>({id,date,kind,company,title,url:'https://openai.com/',source:'openai-news',summary:null});
it('excludes future, old and ordinary news',()=>expect(selectMajorNews([item('future','2026-11-05'),item('old','2026-10-20'),item('normal','2026-11-03','company')],'2026-11-04')).toEqual([]));
it('takes the latest eligible item per company',()=>expect(selectMajorNews([item('old','2026-10-28'),item('new','2026-11-03'),item('google','2026-11-02','pricing','google')],'2026-11-04').map(i=>i.id)).toEqual(['new','google']));
it('includes service retirement and limits to three companies',()=>expect(selectMajorNews([item('x','2026-11-01','feature','xai','Voice end of life'),item('a','2026-11-04'),item('b','2026-11-03','model','google'),item('c','2026-11-02','model','anthropic')],'2026-11-04').map(i=>i.id)).toEqual(['a','b','c']));
