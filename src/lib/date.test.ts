import { describe, expect, it } from 'vitest';
import { daysAgo, kstDate, parseMonthDay, parseMonthDayYear, parseRssDate } from './date.ts';

describe('kstDate', () => {
  it('UTC 15:00 전후로 KST 날짜가 바뀐다', () => {
    expect(kstDate(new Date('2026-11-02T14:59:59Z'))).toBe('2026-11-02');
    expect(kstDate(new Date('2026-11-02T15:00:00Z'))).toBe('2026-11-03');
  });
  it('daysAgo는 KST 기준', () => {
    expect(daysAgo(new Date('2026-11-03T00:00:00+09:00'), 1)).toBe('2026-11-02');
  });
});

describe('parseRssDate', () => {
  it('RSS 시각을 KST 날짜로', () => {
    expect(parseRssDate('Mon, 02 Nov 2026 17:45:00 +0000')).toBe('2026-11-03');
    expect(parseRssDate('Mon, 02 Nov 2026 09:00:00 GMT')).toBe('2026-11-02');
  });
  it('해석할 수 없으면 null', () => {
    expect(parseRssDate('yesterday')).toBeNull();
  });
});

describe('parseMonthDayYear', () => {
  it('짧은·긴 월 이름', () => {
    expect(parseMonthDayYear('Oct 28, 2026')).toBe('2026-10-28');
    expect(parseMonthDayYear('September 22, 2026')).toBe('2026-09-22');
  });
  it('없는 날짜는 null', () => {
    expect(parseMonthDayYear('Feb 30, 2026')).toBeNull();
    expect(parseMonthDayYear('Latest news')).toBeNull();
  });
});

describe('parseMonthDay (연도 없는 날짜)', () => {
  const now = new Date('2026-11-03T09:00:00+09:00');
  it('올해 날짜로 본다', () => {
    expect(parseMonthDay('October 27', now)).toBe('2026-10-27');
  });
  it('기준보다 2일 넘게 미래면 작년 글', () => {
    const january = new Date('2027-01-05T09:00:00+09:00');
    expect(parseMonthDay('December 30', january)).toBe('2026-12-30');
    expect(parseMonthDay('January 6', january)).toBe('2027-01-06');
  });
});
