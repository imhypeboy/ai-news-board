import { useEffect, useRef, useState, type UIEvent } from 'react';
import { AVAILABILITY_NAME, type ProductEvent, type ProductTrack } from '../lib/changes.ts';
import { COMPANY_NAME, KIND_NAME, type Company, type Item } from '../lib/types.ts';
import CompanyBadge from './company-badge';
import { relativeDay } from './relative-day';

type Props = {
  tracks: ProductTrack[];
  today: string;
  company: Company | 'all';
  companies: readonly Company[];
  onCompany: (company: Company | 'all') => void;
  readIds: Set<string>;
  newIds: Set<string>;
  onSelect: (item: Item, origin?: HTMLElement) => void;
};

const COLUMN_NAMES = ['변화 주제', '핵심 변화', '연관 변화'] as const;
const VISIBLE_RELATED = 2;

export type Related = ProductEvent & {relation: 'earlier' | 'company'};
const RELATION_NAME = {earlier: '이전 발표', company: '같은 회사'} as const;

/** 한 줄의 연관 변화: 같은 제품의 이전 발표(최신순) → 같은 회사의 다른 제품 최신 발표.
 * 같은 회사라는 이유만으로 인과관계처럼 보이지 않게 관계 종류를 함께 돌려줘요. */
export function relatedEvents(track: ProductTrack, tracks: ProductTrack[]): Related[] {
  const earlier = track.events.slice(0, -1).reverse().map(event => ({...event, relation: 'earlier' as const}));
  const siblings = tracks.filter(other => other.id !== track.id && other.company === track.company)
    .map(other => ({...other.events[other.events.length - 1]!, relation: 'company' as const}));
  return [...earlier, ...siblings];
}

function Row({track, tracks, today, readIds, newIds, onSelect, onShowRelated}: {track: ProductTrack; onShowRelated: () => void} & Omit<Props, 'company' | 'companies' | 'onCompany'>) {
  const [expanded, setExpanded] = useState(false);
  const latest = track.events[track.events.length - 1]!;
  const {item, detail} = latest;
  const chips = [...new Set(track.events.slice().reverse().map(event => event.detail.label))].slice(0, 3);
  const related = relatedEvents(track, tracks);
  const shown = expanded ? related : related.slice(0, VISIBLE_RELATED);
  const link = related.some(event => event.relation === 'earlier') ? ' has-earlier' : related.length ? ' has-company' : '';
  const mark = readIds.has(item.id) ? <small className="sig-read">읽음</small> : newIds.has(item.id) ? <small className="sig-new">새 소식</small> : null;

  return <>
    <div className="sig-cell sig-cause">
      <p className="sig-product">{track.name}</p>
      <h3>{KIND_NAME[item.kind]}</h3>
      <ul className="sig-chips" aria-label="주요 변화">{chips.map(chip => <li key={chip}>{chip}</li>)}</ul>
      <p className="sig-sources"><CompanyBadge company={track.company} size="xs"/>공식 발표 {track.events.length}건</p>
    </div>
    <div className={'sig-cell sig-card-cell' + link} id={'update-' + item.id}>
      <button className="sig-card" data-select-update onClick={event => onSelect(item, event.currentTarget)} aria-haspopup="dialog" aria-controls="mobile-update-sheet">
        <CompanyBadge company={track.company} size="sm"/>
        <span className="sig-card-body">
          <strong className="sig-name">{track.name}</strong>
          <span className="sig-line">{detail.label}</span>
          <span className="sig-meta"><span className={'sig-status status-' + detail.status}>{AVAILABILITY_NAME[detail.status]}</span>
            <time dateTime={item.date}>{relativeDay(item.date, today)}</time>{mark}</span>
        </span>
      </button>
      {/* 좁은 화면에서는 연관 열이 화면 밖이라, 카드 아래에서 그 행의 연관 변화로 이동할 수 있게 해요 */}
      {related.length > 0 && <button className="sig-related-hint" onClick={onShowRelated}>연관 변화 {related.length}건 보기</button>}
    </div>
    <div className="sig-cell sig-related">
      <p className="sig-product">{track.name}</p>
      {related.length ? <ul>
        {shown.map((event, index) => <li key={event.item.id}>
          {shown[index - 1]?.relation !== event.relation && <span className="sig-relation">{RELATION_NAME[event.relation]}</span>}
          <button onClick={click => onSelect(event.item, click.currentTarget)} aria-haspopup="dialog" aria-controls="mobile-update-sheet">
            <CompanyBadge company={event.item.company} size="sm"/>
            <span><strong>{event.detail.product === track.name ? event.detail.label : event.detail.product}</strong>
              <small className={'status-' + event.detail.status}>{AVAILABILITY_NAME[event.detail.status]} · {relativeDay(event.item.date, today)}</small></span>
          </button>
        </li>)}
        {related.length > VISIBLE_RELATED && <li><button className="sig-more" aria-expanded={expanded} onClick={() => setExpanded(open => !open)}>
          {expanded ? '접기' : `${related.length - VISIBLE_RELATED}개 더보기`}</button></li>}
      </ul> : <p className="sig-empty">연관 변화 없음</p>}
    </div>
  </>;
}

export default function SignalFlow({tracks, today, company, companies, onCompany, ...rest}: Props) {
  const [column, setColumn] = useState(1);
  const columnRef = useRef(1);
  columnRef.current = column;
  const canvas = useRef<HTMLDivElement>(null);

  function onScroll(event: UIEvent<HTMLDivElement>) {
    syncColumn(event.currentTarget);
  }
  // 열 이름 표시는 언제나 실제로 보이는 열에서 계산해요 (글꼴 교체·회전·뒤로가기 후에도 어긋나지 않게).
  function syncColumn(el: HTMLDivElement) {
    const markers = Array.from(el.querySelectorAll<HTMLElement>('.sig-marker'));
    const start = el.getBoundingClientRect().left;
    let best = 0;
    markers.forEach((marker, index) => {
      if (Math.abs(marker.getBoundingClientRect().left - start) < Math.abs(markers[best]!.getBoundingClientRect().left - start)) best = index;
    });
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 && el.scrollWidth > el.clientWidth) best = markers.length - 1;
    setColumn(best);
  }
  function goTo(index: number, instant = false) {
    const el = canvas.current;
    const marker = el?.querySelectorAll<HTMLElement>('.sig-marker')[index];
    if (!el || !marker || el.scrollWidth <= el.clientWidth) return;
    const left = marker.getBoundingClientRect().left - el.getBoundingClientRect().left + el.scrollLeft - parseFloat(getComputedStyle(el).paddingLeft);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({left, behavior: instant || reduce ? 'instant' : 'smooth'});
  }
  // 좁은 화면에서는 캡처처럼 핵심 변화 카드 열에서 시작하고, 왼쪽으로 밀면 변화 주제가 보여요.
  useEffect(() => {
    goTo(1, true);
    const el = canvas.current;
    if (el) syncColumn(el);
  }, [tracks.length > 0]);
  useEffect(() => {
    const keep = () => {
      const el = canvas.current;
      if (!el) return;
      goTo(columnRef.current, true);
      syncColumn(el);
    };
    document.fonts?.ready.then(keep);
    window.addEventListener('resize', keep);
    return () => window.removeEventListener('resize', keep);
  }, []);

  return <div className="signal-flow">
    <div className="sig-head">
      <h2 className="sig-title-short">제품별 변화</h2>
    </div>
    <div className="sig-scopes" role="group" aria-label="기업 선택">
      <button aria-pressed={company === 'all'} onClick={() => onCompany('all')}>전체</button>
      {companies.map(c => <button key={c} aria-pressed={company === c} onClick={() => onCompany(c)}>{COMPANY_NAME[c]}</button>)}
    </div>
    <div className="sig-steps" role="group" aria-label="열 이동">
      {COLUMN_NAMES.map((name, index) => <button key={name} aria-pressed={column === index} onClick={() => goTo(index)}>{name}</button>)}
    </div>
    {tracks.length > 0 && <div className="sig-canvas" ref={canvas} onScroll={onScroll} tabIndex={0} aria-label="변화 흐름. 옆으로 밀어 주제, 핵심 변화, 연관 변화를 볼 수 있어요">
      <div className="sig-grid">
        {COLUMN_NAMES.map(name => <span key={name} className="sig-marker" aria-hidden="true"/>)}
        {COLUMN_NAMES.map(name => <span key={name} className="sig-col-label">{name}</span>)}
        {tracks.map(track => <Row key={track.id} track={track} tracks={tracks} today={today} onShowRelated={() => goTo(2)} {...rest}/>)}
      </div>
    </div>}
  </div>;
}
