import { AVAILABILITY_NAME, type ProductTrack } from '../lib/changes.ts';
import { COMPANY_NAME, type Company, type Item } from '../lib/types.ts';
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

const shortDate = (date: string) => date.slice(5).replace('-', '.');

/** 제품 한 줄: 제품명·기업을 머리로, 같은 제품의 발표를 과거 → 최신 순으로 세로로 이어요.
 * 연결선은 같은 제품의 발표 사이에만 그려요. 발표가 1건이면 선 없이 카드 하나만 둬요. */
function Track({track, today, readIds, newIds, onSelect}: {track: ProductTrack} & Pick<Props, 'today' | 'readIds' | 'newIds' | 'onSelect'>) {
  const history = track.events.length > 1;
  return <li className="pf-track">
    <div className="pf-head">
      <CompanyBadge company={track.company} size="sm"/>
      <div><h3>{track.name}</h3><p>{COMPANY_NAME[track.company]} · 공식 발표 {track.events.length}건</p></div>
    </div>
    <ol className={'pf-events' + (history ? ' is-history' : '')}>
      {track.events.map(({item, detail}, index) => {
        const latest = index === track.events.length - 1;
        const mark = readIds.has(item.id) ? <small className="sig-read">읽음</small> : newIds.has(item.id) ? <small className="sig-new">새 소식</small> : null;
        return <li key={item.id} className={'pf-event' + (latest ? ' is-latest' : '')} id={'update-' + item.id}>
          <button className="pf-card" data-select-update onClick={event => onSelect(item, event.currentTarget)} aria-haspopup="dialog" aria-controls="mobile-update-sheet">
            <span className="pf-top">
              <span className={'sig-status status-' + detail.status}>{AVAILABILITY_NAME[detail.status]}</span>
              <time dateTime={item.date}>{shortDate(item.date)} · {relativeDay(item.date, today)}</time>
              {history && latest && <span className="pf-latest">최신</span>}{mark}
            </span>
            <strong className="pf-label">{detail.label}</strong>
            <span className="pf-changed">{detail.changed}</span>
            <span className="pf-facts">
              <span><b>대상</b>{detail.audience}</span>
              <span><b>조건</b>{detail.condition}</span>
            </span>
          </button>
        </li>;
      })}
    </ol>
  </li>;
}

export default function SignalFlow({tracks, today, company, companies, onCompany, ...rest}: Props) {
  return <div className="signal-flow">
    <div className="sig-head">
      <h2 className="sig-title-short">제품별 변화</h2>
    </div>
    <div className="sig-scopes" role="group" aria-label="기업 선택">
      <button aria-pressed={company === 'all'} onClick={() => onCompany('all')}>전체</button>
      {companies.map(c => <button key={c} aria-pressed={company === c} onClick={() => onCompany(c)}>{COMPANY_NAME[c]}</button>)}
    </div>
    {tracks.length > 0 && <ol className="pf-list">
      {tracks.map(track => <Track key={track.id} track={track} today={today} {...rest}/>)}
    </ol>}
  </div>;
}
