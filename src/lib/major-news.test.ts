import { expect, it } from 'vitest';
import { selectCarouselNews, selectMajorNews } from './major-news.ts';
import type { Item } from './types.ts';
const item=(id:string,date:string,kind:Item['kind']='model',company:Item['company']='openai',title='Release'):Item=>({id,date,kind,company,title,url:'https://openai.com/',source:'openai-news',summary:null});
it('excludes future, old and ordinary news',()=>expect(selectMajorNews([item('future','2026-11-05'),item('old','2026-10-20'),item('normal','2026-11-03','company')],'2026-11-04')).toEqual([]));
it('takes the latest eligible item per company',()=>expect(selectMajorNews([item('old','2026-10-28'),item('new','2026-11-03'),item('google','2026-11-02','pricing','google')],'2026-11-04').map(i=>i.id)).toEqual(['new','google']));
it('includes service retirement and limits to three companies',()=>expect(selectMajorNews([item('x','2026-11-01','feature','xai','Voice end of life'),item('a','2026-11-04'),item('b','2026-11-03','model','google'),item('c','2026-11-02','model','anthropic')],'2026-11-04').map(i=>i.id)).toEqual(['a','b','c']));
it('carousel puts major news first, one per company before filling',()=>expect(selectCarouselNews([
  item('f1','2026-11-04','feature'),item('f2','2026-11-03','feature'),item('m','2026-11-01','model','google'),
  item('a','2026-11-02','policy','anthropic'),item('old','2026-10-01','model','xai'),item('future','2026-11-05','model','deepseek'),
],'2026-11-04').map(i=>i.id)).toEqual(['m','f1','a','f2']));
it('carousel stops at the limit',()=>expect(selectCarouselNews([item('a','2026-11-04'),item('b','2026-11-03'),item('c','2026-11-02')],'2026-11-04',2).map(i=>i.id)).toEqual(['a','b']));
it('carousel shows a joint announcement once',()=>expect(selectCarouselNews([
  item('o','2026-12-05','policy','openai','Joint statement from OpenAI and Anthropic on recent advances in cryptography'),
  item('a','2026-12-05','policy','anthropic','Joint statement from Anthropic and OpenAI on recent advances in cryptography'),
  item('g','2026-12-04','feature','google','Something else'),
],'2026-12-06').map(i=>i.id)).toEqual(['a','g']));
