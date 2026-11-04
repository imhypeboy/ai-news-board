'use client';

import { Fragment, useEffect, useMemo, useState } from 'react';
import briefsData from '../lib/briefs.json';
import { selectMajorNews } from '../lib/major-news.ts';
import { collectionAlerts } from '../lib/collection-health.ts';
import { verifiedGuides } from '../lib/guides.ts';
import { COMPANIES, COMPANY_NAME, KINDS, KIND_NAME, type Company, type Item, type SourceStatus } from '../lib/types.ts';
import NewsTicker from './news-ticker';

const briefs: Record<string,{text:string}> = briefsData;
type Props = { items: Item[]; statuses: Record<string, SourceStatus>; sourceNames: Record<string, string>; today: string; now: string };
const shift = (date: string, days: number) => { const d = new Date(`${date}T00:00:00Z`); d.setUTCDate(d.getUTCDate()+days); return d.toISOString().slice(0,10); };
const formatDate = (date: string) => date.slice(5).replace('-', '.');
const headline = (item: Item) => verifiedGuides[item.url]?.titleKo ?? item.summary ?? briefs[item.id]?.text ?? item.title;

export default function Board({items,statuses,sourceNames,today,now}: Props) {
  const [wide,setWide] = useState(false);
  useEffect(() => {
    const media=window.matchMedia('(min-width: 960px)');
    const update=()=>setWide(media.matches);
    update();media.addEventListener('change',update);
    return ()=>media.removeEventListener('change',update);
  },[]);
  const [company,setCompany] = useState<Company|'all'>('all');
  const [kind,setKind] = useState('all');
  const [period,setPeriod] = useState('7');
  const [query,setQuery] = useState('');
  const [selected,setSelected] = useState<string|null>(null);
  const [dateFilter,setDateFilter] = useState<string|null>(null);
  const [limit,setLimit] = useState(8);
  const [jump,setJump] = useState<{id:string;keyboard:boolean}|null>(null);
  const [noticeDismissed,setNoticeDismissed] = useState(false);
  const alerts = collectionAlerts(statuses,sourceNames,now);
  const majorNews = selectMajorNews(items,today);
  const days = Array.from({length:14},(_,i)=>shift(today,i-13));
  const recent = items.filter(i=>i.date>=shift(today,-13)&&i.date<=today);
  const filtered = useMemo(()=>items.filter(i=>(company==='all'||i.company===company)&&(kind==='all'||i.kind===kind)&&(!dateFilter||i.date===dateFilter)&&(period==='all'||(i.date>=shift(today,1-Number(period))&&i.date<=today))&&`${i.title} ${headline(i)} ${verifiedGuides[i.url]?.summary??''}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())),[items,company,kind,dateFilter,period,query,today]);
  const visible = filtered.slice(0,limit);
  const dateCounts = useMemo(()=>filtered.reduce<Record<string,number>>((counts,item)=>{counts[item.date]=(counts[item.date]??0)+1;return counts;},{}),[filtered]);
  const active = filtered.find(item=>item.id===selected) ?? filtered[0];
  useEffect(()=>{document.getElementById('update-preview')?.scrollTo({top:0,behavior:'instant'});},[active?.id]);
  useEffect(() => {
    if (!jump) return;
    const row = document.getElementById(`update-${jump.id}`)?.querySelector<HTMLButtonElement>('.update-row');
    if (row) {
      row.focus({preventScroll:true});
      row.scrollIntoView({behavior:jump.keyboard || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',block:'nearest'});
    }
    setJump(null);
  }, [jump]);
  function clearSelection(){setLimit(8);setSelected(null);}
  function reset(){setCompany('all');setKind('all');setPeriod('7');setDateFilter(null);setQuery('');setSelected(null);setLimit(8);}
  function openItem(item:Item,keyboard=false){setCompany('all');setKind('all');setPeriod('all');setDateFilter(null);setQuery('');setLimit(Math.max(8,items.findIndex(i=>i.id===item.id)+1));setSelected(item.id);setJump({id:item.id,keyboard});}
  function selectDay(c:Company,date:string){clearSelection();setCompany(c);setKind('all');setQuery('');setDateFilter(date);setPeriod('14');document.getElementById('updates')?.scrollIntoView();}
  return <main className="site" id="top">
    <header className="header"><a className="logo" href="#top">AI <span>●</span> INDEX</a><nav aria-label="주요 메뉴"><a href="#updates">업데이트</a><a href="#flow">흐름</a></nav></header>
    <NewsTicker items={majorNews} label={headline} onSelect={openItem}/>
    <section className="updates section" id="updates">
      <div className="section-head"><h1>최신 업데이트</h1><time dateTime={today}>{today.replace(/-/g,'.')}</time></div>
      <div className="company-tabs" aria-label="기업 필터"><button aria-pressed={company==='all'} onClick={()=>{clearSelection();setCompany('all');setDateFilter(null);}}>전체</button>{COMPANIES.map(c=><button key={c} aria-pressed={company===c} onClick={()=>{clearSelection();setCompany(c);setDateFilter(null);}}>{COMPANY_NAME[c]}</button>)}</div>
      <div className="filters"><label><span className="sr-only">기간</span><select value={period} onChange={e=>{clearSelection();setPeriod(e.target.value);setDateFilter(null);}}><option value="7">최근 7일</option><option value="14">최근 14일</option><option value="30">최근 30일</option><option value="all">전체 기간</option></select></label><label><span className="sr-only">주제</span><select value={kind} onChange={e=>{clearSelection();setKind(e.target.value);}}><option value="all">모든 주제</option>{KINDS.map(k=><option key={k} value={k}>{KIND_NAME[k]}</option>)}</select></label><label className="search"><span className="sr-only">업데이트 검색</span><input type="search" value={query} onChange={e=>{clearSelection();setQuery(e.target.value);}} placeholder="업데이트 검색"/></label><button className="reset" onClick={reset}>초기화</button></div>
      <div className="result-count" aria-live="polite">{filtered.length}건{dateFilter&&<button onClick={()=>{clearSelection();setDateFilter(null);}}>{dateFilter} 해제 ×</button>}</div>
      <div className="updates-layout"><div className="updates-results"><div className="index-list">{visible.map((item,index)=><Fragment key={item.id}>
        {(index===0||visible[index-1]?.date!==item.date)&&<div className="date-divider"><h3><time dateTime={item.date} title={item.date}>{formatDate(item.date)}</time></h3><span>{dateCounts[item.date]}건</span></div>}
        <article id={`update-${item.id}`}
          onKeyDown={e=>{if(!wide&&e.key==='Escape'&&selected===item.id){setSelected(null);e.currentTarget.querySelector<HTMLButtonElement>('.update-row')?.focus({preventScroll:true});}}}
          className={`update-wrap ${!wide&&selected===item.id?'is-open':''} ${wide&&active?.id===item.id?'is-selected':''}`}>
          <button className="update-row" onClick={()=>setSelected(wide?item.id:selected===item.id?null:item.id)}
            aria-pressed={wide?active?.id===item.id:undefined} aria-expanded={wide?undefined:selected===item.id}
            aria-controls={wide?'update-preview':selected===item.id?`detail-${item.id}`:undefined}>
            <span className="row-meta"><span>{COMPANY_NAME[item.company]}</span></span>
            <span className="row-title">{headline(item)}</span>
            <span className="row-kind">{KIND_NAME[item.kind]}</span>
            <span className="row-toggle" aria-hidden="true">{wide?'':selected===item.id?'−':'+'}</span>
          </button>
          {wide&&active?.id===item.id&&<a className="detail-jump" href="#update-preview">상세로 이동</a>}
          {!wide&&selected===item.id&&<div id={`detail-${item.id}`}><Detail item={item} sourceName={sourceNames[item.source]}/></div>}
        </article>
      </Fragment>)}</div>
      {!filtered.length&&<div className="empty">조건에 맞는 업데이트가 없습니다.<button onClick={reset}>필터 초기화</button></div>}
      {filtered.length>limit&&<button className="load-more" onClick={()=>setLimit(n=>n+8)}>더 보기 <span>{Math.min(limit,filtered.length)} / {filtered.length}</span></button>}
      </div>{active&&<aside id="update-preview" className="update-preview" tabIndex={-1} aria-label="업데이트 상세" onKeyDown={e=>{if(e.key==='Escape'){document.getElementById(`update-${active.id}`)?.querySelector<HTMLButtonElement>('.update-row')?.focus({preventScroll:true});}}}>
        <div className="preview-label">업데이트 상세</div>
        <Detail item={active} sourceName={sourceNames[active.source]} panel/>
      </aside>}</div>
    </section>
    <section className="flow section" id="flow"><div className="section-head"><h2>기업별 흐름</h2><span>최근 14일</span></div><div className="timeline-scroll" tabIndex={0} aria-label="기업별 14일 발표 흐름"><div className="timeline"><div className="timeline-head">기업 / 날짜</div>{days.map(d=><div className={`timeline-date ${d===today?'is-today':''}`} key={d}>{formatDate(d)}</div>)}{COMPANIES.map(c=><div className="lane" key={c}><span className="lane-name">{COMPANY_NAME[c]}</span>{days.map(d=>{const entries=recent.filter(i=>i.company===c&&i.date===d);const count=entries.length;const topics=[...new Set(entries.map(i=>KIND_NAME[i.kind]))].join(' · ');return <button className={`cell ${count?'has-count':''}`} data-volume={count>3?'high':count>1?'mid':'low'} aria-pressed={count?company===c&&dateFilter===d:undefined} disabled={!count} onClick={()=>selectDay(c,d)} key={d} title={entries.slice(0,2).map(headline).join(' / ')+(count>2?` 외 ${count-2}건`:'')} aria-label={`${COMPANY_NAME[c]} ${d}, 발표 ${count}건${topics?', '+topics:''}`}>{count||'·'}</button>;})}</div>)}</div></div><div className="mobile-flow">{COMPANIES.map(c=>{const list=recent.filter(i=>i.company===c);return <details key={c}><summary>{COMPANY_NAME[c]}<span>{list.length}건</span></summary>{list.length?<ul>{list.map(i=><li key={i.id}><time>{formatDate(i.date)}</time><button onClick={e=>openItem(i,e.detail===0)}>{headline(i)}</button></li>)}</ul>:<p>최근 14일 발표 없음</p>}</details>;})}</div></section>
    <details className="statistics"><summary>최근 14일 집계</summary><div><p><strong>{recent.length}</strong>공식 발표</p><p><strong>{COMPANIES.filter(c=>recent.some(i=>i.company===c)).length} / 5</strong>발표한 기업</p></div></details>
    {alerts.length>0&&!noticeDismissed&&<aside className="collection-notice" aria-label="수집 알림"><details><summary><span className="notice-dot"/>수집 상태 확인 · {alerts.length}곳</summary><div className="notice-body"><p role="status">일부 자료가 최신이 아닐 수 있습니다.</p><ul>{alerts.map(a=><li key={a.id}><strong>{a.name}</strong><span>{a.message}</span></li>)}</ul></div></details><button onClick={()=>setNoticeDismissed(true)} aria-label="수집 알림 닫기">×</button></aside>}
    <footer><small>AI INDEX · {today.slice(0,4)}</small><a href="#top">맨 위로</a></footer>
  </main>;
}
function Detail({item,sourceName,panel=false}:{item:Item;sourceName?:string;panel?:boolean}) {
  const guide=verifiedGuides[item.url];
  const summary=guide?.summary??headline(item);
  const title=headline(item);
  return <div className="detail">
    {panel?<>
      <div className="detail-meta"><span>{COMPANY_NAME[item.company]} · {KIND_NAME[item.kind]}</span><time dateTime={item.date}>{item.date}</time></div>
      <h3 className="detail-title">{title}</h3>
      {title!==item.title&&<p className="original-title">{item.title}</p>}
    </>:<p className="original-title">{item.title}</p>}
    {summary!==item.title&&(!panel||summary!==title)&&<p>{summary}</p>}
    {guide&&<div className="usage"><h3>사용 방법</h3><ol>{guide.steps.map(step=><li key={step}>{step}</li>)}</ol><p>{guide.note}</p></div>}
    {item.source==='xai-release-notes'&&<small>연도 추정</small>}
    <a href={item.url} target="_blank" rel="noopener noreferrer">{sourceName??'공식 출처'} 원문<span className="sr-only"> (새 창)</span></a>
  </div>;
}
