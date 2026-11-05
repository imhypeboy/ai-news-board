import { changes, AVAILABILITY_NAME, type ProductEvent } from '../lib/changes.ts';
import { verifiedGuides } from '../lib/guides.ts';
import { detailTitle, koreanSummary } from '../lib/presentation.ts';
import { COMPANY_NAME, KIND_NAME, type Item } from '../lib/types.ts';
import CompanyBadge from './company-badge';
import { relativeDay } from './relative-day';

type Props = {item: Item; today?: string; sourceName?: string; panel?: boolean; read: boolean; ready: boolean; onRead: () => void; previous?: ProductEvent['previous']; onPrevious?: (item: Item) => void; others?: ProductEvent[]};

export default function UpdateDetail({item, today, sourceName, panel = false, read, ready, onRead, previous, onPrevious, others = []}: Props) {
  const detail = changes[item.id];
  const guide = verifiedGuides[item.url];
  // 짧은 제목과 요약을 나눠요. 제목은 검증된 한국어 제목이나 원문 제목, 요약은 일반 본문으로.
  const title = detailTitle(item);
  const summary = detail ? null : koreanSummary(item);
  const chips = [KIND_NAME[item.kind], detail && AVAILABILITY_NAME[detail.status], detail?.where].filter(Boolean) as string[];
  const when = today ? `${item.date.replace(/-/g, '.')} · ${relativeDay(item.date, today)}` : item.date.replace(/-/g, '.');

  return <div className="detail">
    <div className="detail-meta"><CompanyBadge company={item.company} size="xs"/><span>{COMPANY_NAME[item.company]}</span><time dateTime={item.date}>{when}</time></div>
    {detail && <p className="detail-kicker">{detail.label}</p>}
    {panel && <h3 className="detail-title">{title}{detail && <span className={'detail-status status-' + detail.status}> {AVAILABILITY_NAME[detail.status]}</span>}</h3>}
    {title !== item.title && <p className="original-title" lang="en">{item.title}</p>}
    {summary && <p className="detail-summary">{summary}</p>}
    {guide && !detail && <p className="detail-summary">{guide.capability}</p>}

    {detail && <>
      <div className="detail-why"><h4>무엇이 달라졌을까?</h4><span>공식 발표 확인</span></div>
      <ul className="detail-points change-facts">
        <li><strong>달라진 점</strong>{detail.changed}</li>
        <li><strong>이용 대상</strong>{detail.audience}</li>
        <li><strong>사용 위치</strong>{detail.where}</li>
        <li><strong>이용 조건</strong>{detail.condition}</li>
        {guide && <li><strong>할 수 있는 일</strong>{guide.capability}</li>}
      </ul>
    </>}
    <ul className="detail-chips" aria-label="분류">{chips.map(chip => <li key={chip}>{chip}</li>)}</ul>

    {guide && <div className="usage"><h4>어떻게 쓰나요?</h4><ol>{guide.steps.map(step => <li key={step}>{step}</li>)}</ol><p>{guide.note}</p></div>}
    {previous && onPrevious && <button className="previous-change" onClick={() => onPrevious(previous.item)}>이전 변화 · {previous.detail.label}<time>{previous.item.date}</time></button>}

    {others.length > 0 && onPrevious && <div className="company-others">
      <h4>{COMPANY_NAME[item.company]}의 다른 제품 소식</h4>
      <ul>{others.map(other => <li key={other.item.id}><button onClick={() => onPrevious(other.item)}>
        <span>{other.detail.product} · {other.detail.label}</span><time dateTime={other.item.date}>{other.item.date.slice(5).replace('-', '.')}</time>
      </button></li>)}</ul>
    </div>}

    <div className="detail-source">
      <span><strong>{sourceName ?? '공식 출처'}</strong><small>{item.source === 'xai-release-notes' ? '발표 연도는 수집 시점 기준' : detail ? `공식 발표 기준 · ${detail.reviewedAt} 확인` : '공식 발표 원문'}</small></span>
      <a href={detail?.sourceUrl ?? item.url} target="_blank" rel="noopener noreferrer">원문 보기<span className="sr-only"> · {sourceName ?? '공식 출처'} (새 창)</span></a>
    </div>
    <button className="read-action" onClick={onRead} disabled={!ready} aria-pressed={read}>{read ? '읽지 않음으로 표시' : '읽음으로 표시'}</button>
  </div>;
}
