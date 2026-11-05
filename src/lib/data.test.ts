// 저장된 데이터 파일 자체를 검사해요. 매일 수집 작업은 이 검사를 통과해야 커밋해요.
import { changes } from './changes.ts';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { MAX_ITEMS } from './merge.ts';
import { sources } from './sources/index.ts';
import { COMPANIES, KINDS, type Item, type SourceStatus } from './types.ts';

const news = JSON.parse(readFileSync(new URL('../../public/data/news.json', import.meta.url), 'utf8')) as Item[];
const status = JSON.parse(readFileSync(new URL('../../public/data/sources.json', import.meta.url), 'utf8')) as Record<string, SourceStatus>;
const FIELDS = ['id', 'company', 'title', 'url', 'date', 'kind', 'source', 'summary'].sort();
const SOURCE_IDS = new Set(sources(new Date()).map((s) => s.id));

describe('news.json', () => {
  it('배열이고 상한 이하', () => {
    expect(Array.isArray(news)).toBe(true);
    expect(news.length).toBeGreaterThan(0);
    expect(news.length).toBeLessThanOrEqual(MAX_ITEMS);
  });
  it('id 중복 없음, 형식', () => {
    expect(new Set(news.map((i) => i.id)).size).toBe(news.length);
    for (const i of news) expect(i.id).toMatch(/^[a-z]+-[a-z0-9-]{1,90}$/);
  });
  it('정해진 필드만, 정해진 값만', () => {
    for (const i of news) {
      expect(Object.keys(i).sort()).toEqual(FIELDS);
      expect(COMPANIES).toContain(i.company);
      expect(KINDS).toContain(i.kind);
      expect(SOURCE_IDS.has(i.source)).toBe(true);
      expect(i.id.startsWith(`${i.company}-`)).toBe(true);
    }
  });
  it('주소는 https, 날짜는 YYYY-MM-DD', () => {
    for (const i of news) {
      expect(i.url).toMatch(/^https:\/\/[^\s"<>]+$/);
      expect(i.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
  it('제목·요약: 길이 상한, HTML 태그·깨진 문자 없음', () => {
    for (const i of news) {
      for (const text of [i.title, i.summary ?? '']) {
        expect(text.length).toBeLessThanOrEqual(300);
        expect(text).not.toMatch(/<[a-z/!]/i);
        expect(text).not.toMatch(/�|\\u[0-9a-f]{4}/i);
      }
      expect(i.title.trim()).not.toBe('');
    }
  });
  it('최신순 정렬', () => {
    for (let n = 1; n < news.length; n++) expect(news[n - 1]!.date >= news[n]!.date).toBe(true);
  });
});

describe('sources.json', () => {
  it('출처마다 상태가 있다', () => {
    for (const id of SOURCE_IDS) expect(status[id]).toBeDefined();
  });
  it('상태 형식', () => {
    for (const s of Object.values(status)) {
      expect(typeof s.ok).toBe('boolean');
      expect(s.lastRun).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    }
  });
});

describe('changes.ts 연결', () => {
  // 오래된 발표는 60일 보관 규칙으로 news.json에서 빠지므로, 존재 여부는 강제하지 않아요 (매일 수집 커밋을 막지 않게).
  it('이전 발표는 같은 제품의 등록된 변화이고, 날짜가 늦지 않다', () => {
    const dates = new Map(news.map(item => [item.id, item.date]));
    for (const [id, detail] of Object.entries(changes)) {
      if (!detail.previousId) continue;
      const prior = changes[detail.previousId];
      expect(prior, `${id} → ${detail.previousId}`).toBeDefined();
      expect(prior!.productId).toBe(detail.productId);
      const [a, b] = [dates.get(detail.previousId), dates.get(id)];
      if (a && b) expect(a <= b).toBe(true);
    }
  });
});
