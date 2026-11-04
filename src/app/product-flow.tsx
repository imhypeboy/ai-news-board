import { useState, type ReactNode, type UIEvent } from 'react';
import { AVAILABILITY_NAME, type ProductTrack } from '../lib/changes.ts';
import { COMPANY_NAME, type Item } from '../lib/types.ts';

type Props = {
  tracks: ProductTrack[];
  wide: boolean;
  selectedId?: string;
  readIds: Set<string>;
  newIds: Set<string>;
  onSelect: (item: Item) => void;
  renderDetailJump: (item: Item) => ReactNode;
  onPrevious: (item: Item) => void;
};
type TrackProps = Omit<Props, 'tracks'> & {track: ProductTrack};

function Track({track, wide, selectedId, readIds, newIds, onSelect, renderDetailJump, onPrevious}: TrackProps) {
  const [position, setPosition] = useState(1);
  const latest = track.events[track.events.length - 1]!;
  const currentPosition = Math.min(position, track.events.length);
  const isGrouped = track.events.length > 1;
  const ids = new Set(track.events.map(event => event.item.id));
  const hasRail = isGrouped && track.events.some(event => event.previous && ids.has(event.previous.item.id));

  function updatePosition(event: UIEvent<HTMLOListElement>) {
    const rail = event.currentTarget;
    const start = rail.getBoundingClientRect().left;
    let closest = Infinity;
    let index = 1;
    Array.from(rail.children).forEach((card, i) => {
      const distance = Math.abs(card.getBoundingClientRect().left - start);
      if (distance < closest) {
        closest = distance;
        index = i + 1;
      }
    });
    if (rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2 && rail.scrollWidth > rail.clientWidth) index = rail.children.length;
    setPosition(index);
  }

  const events = <ol className={hasRail ? 'product-events product-rail' : 'product-events'}
    tabIndex={hasRail ? 0 : undefined} aria-label={hasRail ? track.name + ' 발표순 카드' : undefined}
    onScroll={hasRail ? updatePosition : undefined}>
    {track.events.map(({item, detail, previous}) => <li key={item.id} id={'update-' + item.id}
      className={'product-event' + (selectedId === item.id ? ' event-selected' : '')}>
      <button className="flow-event" data-select-update onClick={() => onSelect(item)}
        aria-pressed={wide ? selectedId === item.id : undefined} aria-haspopup={wide ? undefined : 'dialog'}
        aria-controls={wide ? 'update-preview' : 'mobile-update-sheet'}>
        <span className="event-date"><time dateTime={item.date}>{item.date.slice(5).replace('-', '.')}</time>
          {readIds.has(item.id) ? <small>읽음</small> : newIds.has(item.id) ? <small className="new-mark">새 소식</small> : null}
        </span>
        <strong>{detail.label}</strong>
        <span className={'availability status-' + detail.status}>{AVAILABILITY_NAME[detail.status]}</span>
        <span className="event-summary">{detail.changed}</span>
      </button>
      {previous && <button className="event-relation" onClick={() => onPrevious(previous.item)}>
        이전 발표 · {previous.detail.label}
      </button>}
      {renderDetailJump(item)}
    </li>)}
  </ol>;

  return <section className="product-track" aria-label={COMPANY_NAME[track.company] + ' ' + track.name + '의 변화'}>
    {isGrouped ? <details className="product-disclosure">
      <summary className="product-track-head">
        <span className="product-identity"><span>{COMPANY_NAME[track.company]}</span><strong>{track.name}</strong></span>
        <small>변화 {track.events.length}건</small>
        <span className="product-latest">최근 · {latest.detail.label}</span>
      </summary>
      {hasRail && <div className="product-rail-meta"><span>발표순 · 가로로 보기</span><span aria-label={track.events.length + '개 중 ' + currentPosition + '번째'}>{currentPosition} / {track.events.length}</span></div>}
      {events}
    </details> : <>
      <div className="product-track-head"><div><span>{COMPANY_NAME[track.company]}</span><h3>{track.name}</h3></div></div>
      {events}
    </>}
  </section>;
}

export default function ProductFlow({tracks, ...props}: Props) {
  return <div className="product-flow">{tracks.map(track => <Track key={track.id} track={track} {...props}/>)}</div>;
}
