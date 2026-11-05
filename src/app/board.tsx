'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { AVAILABILITY_NAME, changes, productTracks } from '../lib/changes.ts';
import { collectionAlerts } from '../lib/collection-health.ts';
import { selectMajorNews } from '../lib/major-news.ts';
import { headline, searchableText } from '../lib/presentation.ts';
import { COMPANIES, COMPANY_NAME, KINDS, KIND_NAME, type Company, type Item, type SourceStatus } from '../lib/types.ts';
import NewsTicker from './news-ticker';
import SignalFlow from './signal-flow';
import UpdateDetail from './update-detail';
import { useReadingState } from './use-reading-state';

type View = 'updates' | 'flow';
type ReadingMode = 'all' | 'new' | 'unread';
type Props = { items: Item[]; statuses: Record<string, SourceStatus>; sourceNames: Record<string, string>; today: string; now: string; initialView?: View };

function shift(date: string, days: number) {
  const day = new Date(date + 'T00:00:00Z');
  day.setUTCDate(day.getUTCDate() + days);
  return day.toISOString().slice(0, 10);
}
const formatDate = (date: string) => date.slice(5).replace('-', '.');
const PERIOD_NAME: Record<string, string> = {'7': '최근 7일', '14': '최근 14일', '30': '최근 30일', all: '전체 기간'};
const defaultPeriod = (view: View) => view === 'flow' ? '30' : '7';
const trigger = (id: string) => document.getElementById('update-' + id)?.querySelector<HTMLButtonElement>('[data-select-update]');

export default function Board({items, statuses, sourceNames, today, now, initialView = 'updates'}: Props) {
  const [wide, setWide] = useState(false);
  const [view, setView] = useState(initialView);
  const [period, setPeriod] = useState(defaultPeriod(initialView));
  const [company, setCompany] = useState<Company | 'all'>('all');
  const [kind, setKind] = useState('all');
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<ReadingMode>('all');
  const [selected, setSelected] = useState<string | null>(null);
  const [limit, setLimit] = useState(8);
  const [jump, setJump] = useState<{id: string; keyboard: boolean} | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const sheet = useRef<HTMLDialogElement>(null);
  // 상세를 연 버튼. 시트를 닫으면 이 버튼으로 초점을 돌려줘요 (연관 변화·이전 변화에서 연 경우 포함).
  const opener = useRef<HTMLElement | null>(null);
  const [noticeDismissed, setNoticeDismissed] = useState(false);
  const reading = useReadingState(items.map(item => item.id));

  useEffect(() => {
    const media = window.matchMedia('(min-width: 960px)');
    const update = () => setWide(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    // 주소(해시 또는 ?view=)가 보기의 기준이에요. 뒤로가기·앞으로가기도 이 함수로 맞춰요.
    const syncView = () => {
      const hash = window.location.hash;
      const param = new URLSearchParams(window.location.search).get('view');
      const next: View = hash === '#flow' || (hash !== '#updates' && param === 'flow') ? 'flow' : 'updates';
      setView(next);
      setPeriod(defaultPeriod(next));
      setSelected(null);
      setLimit(8);
    };
    syncView();
    window.addEventListener('hashchange', syncView);
    window.addEventListener('popstate', syncView);
    return () => {
      window.removeEventListener('hashchange', syncView);
      window.removeEventListener('popstate', syncView);
    };
  }, []);


  const collectionRuns = Object.keys(sourceNames).map(id => statuses[id]).filter((status): status is SourceStatus => Boolean(status) && Number.isFinite(Date.parse(status!.lastRun)));
  const latestRun = collectionRuns.map(status => status.lastRun).sort((a, b) => Date.parse(b) - Date.parse(a))[0];
  const collectedSources = collectionRuns.filter(status => status.ok && status.lastRun === latestRun).length;
  const collectionParts = latestRun ? Object.fromEntries(new Intl.DateTimeFormat('ko-KR', {
    timeZone: 'Asia/Seoul', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hour12: true,
  }).formatToParts(new Date(latestRun)).map(part => [part.type, part.value])) : null;

  const alerts = collectionAlerts(statuses, sourceNames, now);
  const cutoff = period === 'all' ? '' : shift(today, 1 - Number(period));
  const term = query.trim().toLocaleLowerCase();
  const scoped = items.filter(item =>
    (view === 'updates' || changes[item.id]) &&
    (company === 'all' || item.company === company) &&
    (kind === 'all' || item.kind === kind) &&
    item.date <= today &&
    (!term || searchableText(item).toLocaleLowerCase().includes(term))
  );
  const isNew = (item: Item) => reading.newIds.has(item.id) && !reading.readIds.has(item.id);
  const newCount = scoped.filter(isNew).length;
  const filtered = scoped.filter(item => mode === 'new' ? isNew(item) : item.date >= cutoff && (mode === 'all' || !reading.readIds.has(item.id)));
  const visible = filtered.slice(0, limit);
  const dateCounts: Record<string, number> = {};
  for (const item of filtered) dateCounts[item.date] = (dateCounts[item.date] ?? 0) + 1;
  const tracks = view === 'flow' ? productTracks(filtered, changes, items) : [];
  const firstTrack = tracks[0];
  const latestEvent = firstTrack?.events[firstTrack.events.length - 1];
  const active = filtered.find(item => item.id === selected) ?? latestEvent?.item ?? visible[0];

  useEffect(() => {
    document.getElementById('update-preview')?.scrollTo({top: 0});
  }, [active?.id]);
  useEffect(() => {
    if (!jump) return;
    const row = trigger(jump.id);
    const disclosure = row?.closest<HTMLDetailsElement>('details');
    if (disclosure) disclosure.open = true;
    row?.focus({preventScroll: true});
    row?.scrollIntoView({behavior: jump.keyboard || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'nearest', inline: 'start'});
    setJump(null);
  }, [jump]);

  const mobileItem = wide && view === 'updates' ? undefined : filtered.find(item => item.id === selected);
  useEffect(() => {
    const dialog = sheet.current;
    if (!dialog) return;
    if (mobileItem && !dialog.open) {
      dialog.showModal();
      dialog.querySelector('button')?.focus({preventScroll: true});
    }
    if (!mobileItem && dialog.open) dialog.close();
    if (mobileItem) dialog.scrollTop = 0;
  }, [mobileItem]);

  function clearSelection() {
    setSelected(null);
    setLimit(8);
  }
  function reset(next = view) {
    setCompany('all');
    setKind('all');
    setPeriod(defaultPeriod(next));
    setQuery('');
    setMode('all');
    clearSelection();
  }
  function setAddress(next: View, push = false) {
    const url = new URL(window.location.href);
    if (next === 'flow') url.searchParams.set('view', 'flow');
    else url.searchParams.delete('view');
    url.hash = next;
    if (url.href === window.location.href) return;
    if (push) window.history.pushState(null, '', url);
    else window.history.replaceState(null, '', url);
  }
  function switchView(next: View, push = false) {
    if (view !== next) {
      setView(next);
      reset(next);
    }
    setAddress(next, push);
  }
  function openItem(item: Item, keyboard = false, next: View = 'updates') {
    sheet.current?.close();
    switchView(next);
    reset(next);
    setPeriod('all');
    setLimit(Math.max(8, items.findIndex(entry => entry.id === item.id) + 1));
    setSelected(item.id);
    setJump({id: item.id, keyboard});
  }
  function select(item: Item, origin?: HTMLElement) {
    opener.current = origin ?? null;
    setSelected(!wide && view === 'updates' && selected === item.id ? null : item.id);
  }
  function closeSheet() {
    sheet.current?.close();
    setSelected(null);
    const back = opener.current?.isConnected ? opener.current : mobileItem && trigger(mobileItem.id);
    back?.focus({preventScroll: true});
  }
  function detail(item: Item, panel = false) {
    const previous = productTracks([item], changes, items)[0]?.events[0]?.previous;
    return <UpdateDetail item={item} today={today} panel={panel} sourceName={sourceNames[item.source]} previous={previous}
      onPrevious={entry => openItem(entry, true, 'flow')} ready={reading.ready} read={reading.readIds.has(item.id)}
      onRead={() => {
        reading.toggle(item.id);
        if (mode !== 'all') {
          if (!wide) closeSheet();
          document.getElementById('reading-' + mode)?.focus();
        }
      }}/>;
  }
  function detailJump(item: Item) {
    return wide && active?.id === item.id && <a className="detail-jump" href="#update-preview">상세로 이동</a>;
  }

  return <main className="site" id="top">
    <header className="header">
      <a className="logo" href="#top">AI <span>●</span> INDEX</a>
      <nav aria-label="주요 메뉴">{(['updates', 'flow'] as const).map(next =>
        <a key={next} href={next === 'flow' ? '?view=flow#flow' : '?view=updates#updates'} aria-current={view === next ? 'page' : undefined} onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          switchView(next, true);
          document.getElementById('updates')?.scrollIntoView();
        }}>{next === 'flow' ? '변화 흐름' : '업데이트'}</a>
      )}</nav>
    </header>
    <NewsTicker items={selectMajorNews(items, today)} label={headline} onSelect={openItem}/>
    <section className="updates section" id="updates" data-view={view}>
      <span id="flow" className="view-anchor" aria-hidden="true"/>
      {/* 보기 전환은 헤더 메뉴 하나만 써요. 제목은 화면 읽기용으로만 두고 메뉴 이름을 크게 반복하지 않아요. */}
      <h1 className="sr-only">{view === 'flow' ? '제품 변화 흐름' : '최신 업데이트'}</h1>
      {collectionParts && <p className="collection-summary" style={{fontSize: '14px', lineHeight: 1.6, margin: '0 0 16px', opacity: 0.8}}>
        <time dateTime={latestRun}>{collectionParts.month}월 {collectionParts.day}일 {collectionParts.dayPeriod} {Number(collectionParts.hour)}시 {Number(collectionParts.minute)}분</time>에 공식 출처 {collectedSources}곳을 수집했고 GitHub에 저장했습니다. (한국 시간)
      </p>}
      <div className="reading-toolbar">
        <div className="result-count" aria-live="polite">{mode === 'new' ? '새 소식' : PERIOD_NAME[period] ?? '전체 기간'} · {view === 'flow' ? '변화 ' : ''}{filtered.length}건</div>
        <div className="reading-tabs" role="group" aria-label="읽기 필터">
          {(['all', 'new', 'unread'] as const).map(next => <button key={next} id={'reading-' + next} disabled={next !== 'all' && !reading.ready}
            aria-pressed={mode === next} onClick={() => {clearSelection(); setMode(next);}}>
            {next === 'all' ? '전체' : next === 'new' ? '새 소식' : '안 읽음'}
            {next === 'new' && reading.ready && reading.previousVisit && newCount > 0 && <span>{newCount}</span>}
          </button>)}
        </div>
        <button className="mobile-filter-toggle" aria-expanded={filtersOpen} aria-controls="board-filters"
          onClick={() => setFiltersOpen(open => !open)}>필터{(company !== 'all' || kind !== 'all' || period !== defaultPeriod(view) || query.trim()) && <span aria-label="적용 중"> ·</span>}</button>
      </div>
      <div className="mobile-filter-panel" id="board-filters" data-open={filtersOpen}>
        {view === 'updates' && <div className="company-tabs" role="group" aria-label="기업 필터">
          <button aria-pressed={company === 'all'} onClick={() => {clearSelection(); setCompany('all');}}>전체 기업</button>
          {COMPANIES.map(c => <button key={c} aria-pressed={company === c} onClick={() => {clearSelection(); setCompany(c);}}>{COMPANY_NAME[c]}</button>)}
        </div>}
        <div className="filters">
          <label><span className="sr-only">기간</span><select value={mode === 'new' ? 'all' : period} disabled={mode === 'new'} onChange={e => {clearSelection(); setPeriod(e.target.value);}}>
            <option value="7">최근 7일</option><option value="14">최근 14일</option><option value="30">최근 30일</option><option value="all">전체 기간</option>
          </select></label>
          <label><span className="sr-only">주제</span><select value={kind} onChange={e => {clearSelection(); setKind(e.target.value);}}>
            <option value="all">모든 주제</option>{KINDS.map(k => <option key={k} value={k}>{KIND_NAME[k]}</option>)}
          </select></label>
          <label className="search"><span className="sr-only">업데이트 검색</span><input type="search" value={query} onChange={e => {clearSelection(); setQuery(e.target.value);}} placeholder={view === 'updates' ? '검색' : '업데이트 검색'}/></label>
          <button className="reset" onClick={() => reset()}>초기화</button>
        </div>
      </div>
      {reading.ready && !reading.persistent && <p className="reading-notice" role="status">읽음 상태를 이 기기에 저장할 수 없습니다.</p>}
      <div className="updates-layout">
        <div className="updates-results">
          {view === 'flow' ? <SignalFlow tracks={tracks} today={today} company={company}
            companies={COMPANIES.filter(c => items.some(entry => entry.company === c && changes[entry.id]))}
            onCompany={next => {clearSelection(); setCompany(next);}} readIds={reading.readIds} newIds={reading.newIds} onSelect={select}
            /> : <div className="index-list">
            {visible.map((item, index) => <Fragment key={item.id}>
              {(index === 0 || visible[index - 1]?.date !== item.date) && <div className="date-divider"><h3><time dateTime={item.date} title={item.date}>{formatDate(item.date)}</time></h3><span>{dateCounts[item.date]}건</span></div>}
              <article id={'update-' + item.id} className={'update-wrap ' + (!wide && selected === item.id ? 'is-open' : '') + (wide && active?.id === item.id ? ' is-selected' : '')}>
                <button className="update-row" data-select-update onClick={event => select(item, event.currentTarget)}
                  aria-pressed={wide ? active?.id === item.id : undefined} aria-expanded={wide ? undefined : selected === item.id}
                  aria-haspopup={wide ? undefined : 'dialog'} aria-controls={wide ? 'update-preview' : 'mobile-update-sheet'}>
                  <span className="row-meta"><span>{COMPANY_NAME[item.company]}<span className="row-meta-kind"> · {KIND_NAME[item.kind]}</span></span>{reading.readIds.has(item.id) ? <small>읽음</small> : isNew(item) ? <small className="new-mark">새 소식</small> : null}</span>
                  <span className="row-title">{headline(item)}</span><span className="row-kind">{KIND_NAME[item.kind]}</span>
                  {changes[item.id]?.status === 'limited' && <span className="mobile-availability">{AVAILABILITY_NAME.limited}</span>}
                  <span className="row-toggle" aria-hidden="true">{wide ? '' : selected === item.id ? '−' : '+'}</span>
                </button>
                {detailJump(item)}
              </article>
            </Fragment>)}
          </div>}
          {!filtered.length && <div className="empty">
            {mode === 'new' ? (reading.previousVisit ? '조건에 맞는 새 소식이 없습니다.' : '다음 방문부터 새 소식을 확인할 수 있습니다.') :
              view === 'flow' ? '조건에 맞는 제품 변화가 없습니다.' : '조건에 맞는 업데이트가 없습니다.'}
            <button onClick={() => reset()}>필터 초기화</button>
          </div>}
          {view === 'updates' && filtered.length > limit && <button className="load-more" onClick={() => setLimit(n => n + 8)}>더 보기 <span>{limit} / {filtered.length}</span></button>}
        </div>
        {active && view === 'updates' && <aside id="update-preview" className="update-preview" tabIndex={-1} aria-label="업데이트 상세" onKeyDown={e => {
          if (e.key === 'Escape') {
            const row = trigger(active.id);
            const disclosure = row?.closest('details');
            (disclosure && !disclosure.open ? disclosure.querySelector('summary') : row)?.focus({preventScroll: true});
          }
        }}>
          <div className="preview-label">업데이트 상세</div>
          {detail(active, true)}
        </aside>}
      </div>
    </section>
    <dialog className="mobile-update-sheet" id="mobile-update-sheet" ref={sheet} aria-labelledby="sheet-label"
      onCancel={event => {event.preventDefault(); closeSheet();}}
      onClick={event => {if (event.target === event.currentTarget) closeSheet();}}>
      <div className="sheet-content">
        <div className="sheet-header"><span className="sheet-handle" aria-hidden="true"/><span id="sheet-label" className="sr-only">업데이트 상세</span><button type="button" className="sheet-close" onClick={closeSheet} aria-label="닫기">×</button></div>
        {mobileItem && detail(mobileItem, true)}
      </div>
    </dialog>
    {alerts.length > 0 && !noticeDismissed && <aside className="collection-notice" aria-label="수집 알림">
      <details><summary><span className="notice-dot"/>수집 상태 확인 · {alerts.length}곳</summary><div className="notice-body"><p role="status">일부 자료가 최신이 아닐 수 있습니다.</p><ul>{alerts.map(a => <li key={a.id}><strong>{a.name}</strong><span>{a.message}</span></li>)}</ul></div></details>
      <button onClick={() => setNoticeDismissed(true)} aria-label="수집 알림 닫기">×</button>
    </aside>}
    <footer><small>© {today.slice(0, 4)} 강종호 · AI INDEX. All rights reserved. 사이트 디자인 및 자체 콘텐츠 무단 복제 금지.</small></footer>
  </main>;
}
