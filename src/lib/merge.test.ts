import { describe, expect, it } from 'vitest';
import { mergeItems, sourceStatus } from './merge.ts';
import type { Item } from './types.ts';

const now = new Date('2026-11-03T09:00:00+09:00');
const item = (id: string, date: string, extra: Partial<Item> = {}): Item => ({
  id,
  company: 'openai',
  title: id,
  url: `https://openai.com/index/${id}/`,
  date,
  kind: 'feature',
  source: 'openai-news',
  summary: null,
  ...extra,
});

describe('mergeItems', () => {
  it('같은 id면 새 값으로 바꾸되 요약은 지킨다', () => {
    const merged = mergeItems([item('a', '2026-11-01', { summary: '요약', title: '옛 제목' })], [item('a', '2026-11-01', { title: '새 제목' })], now);
    expect(merged).toEqual([expect.objectContaining({ title: '새 제목', summary: '요약' })]);
  });
  it('이번에 안 읽힌 기존 항목은 남긴다 (출처 실패 대비)', () => {
    expect(mergeItems([item('old', '2026-10-20')], [item('new', '2026-11-02')], now).map((i) => i.id)).toEqual(['new', 'old']);
  });
  it('60일보다 오래된 항목과 먼 미래 날짜는 뺀다', () => {
    const merged = mergeItems([], [item('too-old', '2026-09-03'), item('kept', '2026-09-04'), item('future', '2026-11-10')], now);
    expect(merged.map((i) => i.id)).toEqual(['kept']);
  });
  it('최신순, 같은 날은 회사 순서', () => {
    const merged = mergeItems([], [item('g', '2026-11-01', { company: 'google' }), item('o', '2026-11-01'), item('n', '2026-11-02', { company: 'deepseek' })], now);
    expect(merged.map((i) => i.id)).toEqual(['n', 'o', 'g']);
  });
});

describe('sourceStatus', () => {
  it('성공', () => {
    expect(sourceStatus(undefined, now, { count: 5 })).toMatchObject({ ok: true, count: 5, error: null, lastSuccess: now.toISOString() });
  });
  it('응답은 왔는데 0건이면 구조 변경으로 보고 실패, 마지막 성공 시각은 유지', () => {
    const prev = { ok: true, count: 3, lastSuccess: '2026-11-02T00:00:00.000Z', lastRun: '2026-11-02T00:00:00.000Z', error: null };
    expect(sourceStatus(prev, now, { count: 0 })).toMatchObject({ ok: false, lastSuccess: prev.lastSuccess });
  });
  it('오류', () => {
    expect(sourceStatus(undefined, now, { error: 'HTTP 403' })).toMatchObject({ ok: false, error: 'HTTP 403', lastSuccess: null });
  });
});
