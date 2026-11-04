import { changes, AVAILABILITY_NAME, type ProductEvent } from '../lib/changes.ts';
import { verifiedGuides } from '../lib/guides.ts';
import { headline } from '../lib/presentation.ts';
import { COMPANY_NAME, KIND_NAME, type Item } from '../lib/types.ts';

type Props={item:Item;sourceName?:string;panel?:boolean;read:boolean;ready:boolean;onRead:()=>void;previous?:ProductEvent['previous'];onPrevious?:(item:Item)=>void};
export default function UpdateDetail({item,sourceName,panel=false,read,ready,onRead,previous,onPrevious}:Props){
  const detail=changes[item.id];const guide=verifiedGuides[item.url];
  const title=detail?`${detail.product} · ${detail.label}`:headline(item);
  return <div className="detail">
    <div className="detail-meta"><span>{COMPANY_NAME[item.company]} · {KIND_NAME[item.kind]}</span><time dateTime={item.date}>{item.date}</time></div>
    {panel&&<h3 className="detail-title">{title}</h3>}
    {detail?<>
      <span className={`availability status-${detail.status}`}>{AVAILABILITY_NAME[detail.status]}</span>
      <dl className="change-facts">
        <div><dt>달라진 점</dt><dd>{detail.changed}</dd></div>
        <div><dt>이용 대상</dt><dd>{detail.audience}</dd></div>
        <div><dt>사용 위치</dt><dd>{detail.where}</dd></div>
        <div><dt>이용 조건</dt><dd>{detail.condition}</dd></div>
      </dl>
    </>:<>{(guide?.summary ?? title)!==item.title&&(!panel||guide&&guide.summary!==title)&&<p>{guide?.summary??title}</p>}</>}
    {(!panel||title!==item.title)&&<p className="original-title">{item.title}</p>}
    {guide&&<div className="usage"><h3>사용 방법</h3><ol>{guide.steps.map(step=><li key={step}>{step}</li>)}</ol><p>{guide.note}</p></div>}
    {previous&&onPrevious&&<button className="previous-change" onClick={()=>onPrevious(previous.item)}>이전 변화 · {previous.detail.label}<time>{previous.item.date}</time></button>}
    {item.source==='xai-release-notes'&&<small>발표 연도는 수집 시점 기준</small>}
    {detail&&<small className="reviewed-at">공식 발표 기준 · {detail.reviewedAt} 확인</small>}
    <a href={detail?.sourceUrl??item.url} target="_blank" rel="noopener noreferrer">{sourceName??'공식 출처'} 원문<span className="sr-only"> (새 창)</span></a>
    <button className="read-action" onClick={onRead} disabled={!ready} aria-pressed={read}>{read?'읽지 않음으로 표시':'읽음으로 표시'}</button>
  </div>;
}
