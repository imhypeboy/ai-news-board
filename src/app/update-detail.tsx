import { changes, AVAILABILITY_NAME, type ProductEvent } from '../lib/changes.ts';
import { verifiedGuides } from '../lib/guides.ts';
import { headline } from '../lib/presentation.ts';
import { COMPANY_NAME, KIND_NAME, type Item } from '../lib/types.ts';
import CompanyBadge from './company-badge';
import { relativeDay } from './relative-day';

type Props = {item: Item; today?: string; sourceName?: string; panel?: boolean; read: boolean; ready: boolean; onRead: () => void; previous?: ProductEvent['previous']; onPrevious?: (item: Item) => void};

export default function UpdateDetail({item, today, sourceName, panel = false, read, ready, onRead, previous, onPrevious}: Props) {
  const detail = changes[item.id];
  const guide = verifiedGuides[item.url];
  const title = detail ? detail.product : headline(item);
  const points = detail ? [] : guide ? [guide.summary, guide.capability].filter(text => text !== title) : panel ? [] : [title];
  const chips = [KIND_NAME[item.kind], detail && AVAILABILITY_NAME[detail.status], detail?.where].filter(Boolean) as string[];
  const when = today ? `${item.date.replace(/-/g, '.')} · ${relativeDay(item.date, today)}` : item.date.replace(/-/g, '.');

  return <div className="detail">
    {detail && <p className="detail-kicker">{detail.label}</p>}
    {panel && <h3 className="detail-title">{title}{detail && <span className={'detail-status status-' + detail.status}> {AVAILABILITY_NAME[detail.status]}</span>}</h3>}
    <div className="detail-meta"><CompanyBadge company={item.company} size="xs"/><span>{COMPANY_NAME[item.company]} · {sourceName ?? '공식 출처'}</span><time dateTime={item.date}>{when}</time></div>

    {(detail || points.length > 0) && <div className="detail-why"><h4>{detail ? '무엇이 달라졌을까?' : '어떤 발표일까?'}</h4><span>{detail || guide ? '공식 발표 확인' : '발표 제목 기준'}</span></div>}
    {detail ? <ul className="detail-points change-facts">
      <li><strong>달라진 점</strong>{detail.changed}</li>
      <li><strong>이용 대상</strong>{detail.audience}</li>
      <li><strong>사용 위치</strong>{detail.where}</li>
      <li><strong>이용 조건</strong>{detail.condition}</li>
      {guide && <li><strong>할 수 있는 일</strong>{guide.capability}</li>}
    </ul> : points.length > 0 && <ul className="detail-points">{points.map(point => <li key={point}>{point}</li>)}</ul>}
    {(!panel || title !== item.title) && <p className="original-title">{item.title}</p>}
    <ul className="detail-chips" aria-label="분류">{chips.map(chip => <li key={chip}>{chip}</li>)}</ul>

    {guide && <div className="usage"><h4>어떻게 쓰나요?</h4><ol>{guide.steps.map(step => <li key={step}>{step}</li>)}</ol><p>{guide.note}</p></div>}
    {previous && onPrevious && <button className="previous-change" onClick={() => onPrevious(previous.item)}>이전 변화 · {previous.detail.label}<time>{previous.item.date}</time></button>}

    <div className="detail-source">
      <CompanyBadge company={item.company} size="sm"/>
      <span><strong>{detail?.product ?? COMPANY_NAME[item.company]}</strong><small>{item.source === 'xai-release-notes' ? '발표 연도는 수집 시점 기준' : detail ? `공식 발표 기준 · ${detail.reviewedAt} 확인` : KIND_NAME[item.kind]}</small></span>
      <a href={detail?.sourceUrl ?? item.url} target="_blank" rel="noopener noreferrer">원문 보기<span className="sr-only"> · {sourceName ?? '공식 출처'} (새 창)</span></a>
    </div>
    <button className="read-action" onClick={onRead} disabled={!ready} aria-pressed={read}>{read ? '읽지 않음으로 표시' : '읽음으로 표시'}</button>
  </div>;
}
