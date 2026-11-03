import news from '../../public/data/news.json';
import status from '../../public/data/sources.json';
import { sources } from '../lib/sources/index.ts';
import { COMPANY_NAME, KIND_NAME, type Item, type SourceStatus } from '../lib/types.ts';

// 1단계 확인용 화면: 최근 발표 목록과 출처별 수집 상태.
// 회사별 레인 타임라인은 2단계에서 이 자리를 대신해요.
const items = news as Item[];
const statuses = status as Record<string, SourceStatus>;

export default function Page() {
  const byDate = new Map<string, Item[]>();
  for (const item of items.slice(0, 80)) byDate.set(item.date, [...(byDate.get(item.date) ?? []), item]);

  return (
    <main className="wrap">
      <header className="head">
        <p className="eyebrow">AI 소식 한눈에 · 1단계 미리보기</p>
        <h1>최근 60일, 공식 발표 {items.length}건</h1>
        <p className="sub">OpenAI · Anthropic · Google · xAI · DeepSeek의 공식 블로그와 개발 문서에서 매일 07:00에 모아요.</p>
      </header>

      <section aria-labelledby="sources-title" className="sources">
        <h2 id="sources-title">출처 상태</h2>
        <ul>
          {sources(new Date()).map((source) => {
            const s = statuses[source.id];
            return (
              <li key={source.id} className={s?.ok ? 'ok' : 'fail'}>
                <span>{source.name}</span>
                <span>{s?.ok ? `${s.count}건 읽음` : `실패: ${s?.error ?? '기록 없음'}`}</span>
              </li>
            );
          })}
        </ul>
      </section>

      {[...byDate].map(([date, list]) => (
        <section key={date} className="day" aria-label={date}>
          <h2 className="date">{date}</h2>
          <ul>
            {list.map((item) => (
              <li key={item.id} className={`item kind-${item.kind}`}>
                <span className="company">{COMPANY_NAME[item.company]}</span>
                <span className="kind">{KIND_NAME[item.kind]}</span>
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
