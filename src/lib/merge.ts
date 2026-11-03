import { daysAgo } from './date.ts';
import { COMPANIES, type Item, type SourceStatus } from './types.ts';

/** 화면과 저장에서 보관하는 기간·건수 */
export const KEEP_DAYS = 60;
export const MAX_ITEMS = 400;

/**
 * 새로 읽은 항목을 기존 목록에 합쳐요.
 * - 같은 id면 제목·날짜·종류·주소는 새 값으로, 요약은 기존 값을 지켜요 (요약은 비용이 들어 다시 만들지 않음)
 * - 이번에 실패한 출처의 기존 항목은 지우지 않아요
 * - KEEP_DAYS보다 오래된 항목은 빼고, 최신순으로 MAX_ITEMS까지만 남겨요
 */
export function mergeItems(existing: Item[], fresh: Item[], now: Date): Item[] {
  const byId = new Map(existing.map((item) => [item.id, item]));
  for (const item of fresh) {
    const old = byId.get(item.id);
    byId.set(item.id, { ...item, summary: old?.summary ?? item.summary });
  }
  const oldest = daysAgo(now, KEEP_DAYS);
  return [...byId.values()]
    .filter((item) => item.date >= oldest && item.date <= daysAgo(now, -2))
    .sort(compareItems)
    .slice(0, MAX_ITEMS);
}

/** 최신 날짜 먼저, 같은 날이면 회사 순서, 그다음 제목 */
export function compareItems(a: Item, b: Item): number {
  if (a.date !== b.date) return a.date < b.date ? 1 : -1;
  const ca = COMPANIES.indexOf(a.company);
  const cb = COMPANIES.indexOf(b.company);
  if (ca !== cb) return ca - cb;
  return a.title.localeCompare(b.title);
}

/**
 * 출처 하나의 이번 결과를 상태로. 응답은 왔는데 항목이 0건이면 페이지 구조가 바뀐 것으로 보고 실패로 둬요
 * (정상 0건과 고장을 구분하기 위해. 이 출처들은 늘 최근 글이 몇 건씩 있어요).
 */
export function sourceStatus(previous: SourceStatus | undefined, now: Date, result: { count: number } | { error: string }): SourceStatus {
  const at = now.toISOString();
  if ('error' in result) {
    return { ok: false, count: 0, lastSuccess: previous?.lastSuccess ?? null, lastRun: at, error: result.error };
  }
  if (result.count === 0) {
    return { ok: false, count: 0, lastSuccess: previous?.lastSuccess ?? null, lastRun: at, error: '항목 0건 (페이지 구조 변경 의심)' };
  }
  return { ok: true, count: result.count, lastSuccess: at, lastRun: at, error: null };
}
