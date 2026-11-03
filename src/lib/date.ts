const KST_OFFSET = 9 * 3600e3;

/** 시각을 KST 날짜(YYYY-MM-DD)로. 실행 환경 시간대와 상관없이 같은 결과예요. */
export function kstDate(date: Date): string {
  return new Date(date.getTime() + KST_OFFSET).toISOString().slice(0, 10);
}

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

/** "Oct 28, 2026", "October 28, 2026" → 2026-10-28. 해석할 수 없으면 null. */
export function parseMonthDayYear(text: string): string | null {
  const m = text.trim().match(/^([A-Za-z]+)\.?\s+(\d{1,2}),\s*(\d{4})$/);
  if (!m) return null;
  const month = monthIndex(m[1]!);
  if (month < 0) return null;
  return isoDate(Number(m[3]), month, Number(m[2]));
}

/**
 * 연도가 없는 "October 27"에 연도를 붙여요. 기준은 수집 시각(KST)의 연도이고,
 * 그 날짜가 기준보다 2일 넘게 미래면 작년 글로 봐요 (1월 초에 12월 글을 읽을 때).
 */
export function parseMonthDay(text: string, now: Date): string | null {
  const m = text.trim().match(/^([A-Za-z]+)\.?\s+(\d{1,2})$/);
  if (!m) return null;
  const month = monthIndex(m[1]!);
  if (month < 0) return null;
  const today = kstDate(now);
  const year = Number(today.slice(0, 4));
  const candidate = isoDate(year, month, Number(m[2]));
  if (!candidate) return null;
  const limit = kstDate(new Date(now.getTime() + 2 * 86400e3));
  return candidate > limit ? isoDate(year - 1, month, Number(m[2])) : candidate;
}

/** RSS pubDate("Mon, 02 Nov 2026 17:45:00 +0000") → KST 날짜. */
export function parseRssDate(text: string): string | null {
  const time = Date.parse(text.trim());
  return Number.isNaN(time) ? null : kstDate(new Date(time));
}

/** 기준일에서 days일 전 KST 날짜. */
export function daysAgo(now: Date, days: number): string {
  return kstDate(new Date(now.getTime() - days * 86400e3));
}

function monthIndex(name: string): number {
  const lower = name.toLowerCase();
  return MONTHS.findIndex((m) => m === lower || (lower.length >= 3 && m.startsWith(lower)));
}

function isoDate(year: number, month: number, day: number): string | null {
  const d = new Date(Date.UTC(year, month, day));
  if (d.getUTCMonth() !== month || d.getUTCDate() !== day) return null;
  return d.toISOString().slice(0, 10);
}
