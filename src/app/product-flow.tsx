import { AVAILABILITY_NAME, type ProductTrack } from '../lib/changes.ts';
import { COMPANY_NAME, type Item } from '../lib/types.ts';

type Props={tracks:ProductTrack[];wide:boolean;selectedId?:string;readIds:Set<string>;newIds:Set<string>;onSelect:(item:Item)=>void;renderInline:(item:Item)=>React.ReactNode;onPrevious:(item:Item)=>void};
export default function ProductFlow({tracks,wide,selectedId,readIds,newIds,onSelect,renderInline,onPrevious}:Props){
  return <div className="product-flow">{tracks.map(track=><section className="product-track" key={track.id} aria-label={`${COMPANY_NAME[track.company]} ${track.name}의 변화`}>
    <div className="product-track-head"><div><span>{COMPANY_NAME[track.company]}</span><h3>{track.name}</h3></div><small>{track.events.length}개 변화 · 발표순</small></div>
    <ol className="product-events">{track.events.map(({item,detail,previous})=><li key={item.id} id={`update-${item.id}`} className={`product-event ${selectedId===item.id?'event-selected':''}`}>
      <button className="flow-event" data-select-update onClick={()=>onSelect(item)} aria-pressed={wide?selectedId===item.id:undefined} aria-expanded={wide?undefined:selectedId===item.id} aria-haspopup={wide?undefined:"dialog"} aria-controls={wide?"update-preview":"mobile-update-sheet"}>
        <span className="event-date"><time dateTime={item.date}>{item.date.slice(5).replace('-','.')}</time>{readIds.has(item.id)?<small>읽음</small>:newIds.has(item.id)?<small className="new-mark">새 소식</small>:null}</span>
        <strong>{detail.label}</strong><span className={`availability status-${detail.status}`}>{AVAILABILITY_NAME[detail.status]}</span>
        <span className="event-summary">{detail.changed}</span>
      </button>
      {previous&&<button className="event-relation" onClick={()=>onPrevious(previous.item)}>이어진 변화 · {previous.detail.label}{previous.item.date===item.date&&<small>같은 날 발표</small>}</button>}
      {renderInline(item)}
    </li>)}</ol>
  </section>)}</div>;
}
