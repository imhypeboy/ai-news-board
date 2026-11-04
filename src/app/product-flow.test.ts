import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Board from './board';
import { changes, productTracks } from '../lib/changes.ts';
import type { Item } from '../lib/types.ts';

const argon: Item = {
  id: 'google-introducing-gemini-4-argon', company: 'google', kind: 'model', source: 'google-deepmind',
  title: 'Introducing Gemini 4 Argon', date: '2026-10-14', url: 'https://blog.google/', summary: null,
};
const carbon: Item = {...argon, id: 'google-introducing-gemini-4-carbon', title: 'Introducing Gemini 4 Carbon', date: '2026-11-03'};

describe('product changes', () => {
  it('shows named changes chronologically and can link to an earlier event outside the current filters', () => {
    expect(productTracks([carbon, argon])[0]?.events.map(event => event.item.id)).toEqual([argon.id, carbon.id]);
    expect(productTracks([carbon], changes, [carbon, argon])[0]?.events[0]?.previous?.item.id).toBe(argon.id);
  });

  it('does not link unrelated or future predecessors', () => {
    expect(productTracks([carbon], changes, [{...argon, company: 'openai'}])[0]?.events[0]?.previous).toBeUndefined();
    expect(productTracks([carbon], changes, [{...argon, date: '2026-11-04'}])[0]?.events[0]?.previous).toBeUndefined();
  });

  it('shows multiple product changes immediately in a horizontal rail', () => {
    const settings = {initialView: 'flow' as const, statuses: {}, sourceNames: {}, today: '2026-11-04', now: '2026-11-04T00:00:00Z'};
    const paired = renderToStaticMarkup(createElement(Board, {...settings, items: [carbon, argon]}));
    expect(paired).toContain('class="product-events product-rail"');
    expect(paired).toContain('변화 2건');
    expect(paired).not.toContain('product-disclosure');
    expect(paired).toContain('All rights reserved.');
    expect(paired).not.toContain('최근 14일 집계');
    expect(paired).not.toContain('자동 이동 일시정지');
    const single = renderToStaticMarkup(createElement(Board, {...settings, items: [carbon]}));
    expect(single).not.toContain('class="product-events product-rail"');
  });

  it('renders the availability distinction and all four fields on the flow deep link', () => {
    const html = renderToStaticMarkup(createElement(Board, {
      initialView: 'flow', items: [carbon], statuses: {}, sourceNames: {}, today: '2026-11-04', now: '2026-11-04T00:00:00Z',
    }));
    for (const label of ['제품 변화 흐름', 'Carbon 제한 공개', '달라진 점', '이용 대상', '사용 위치', '이용 조건', '읽음으로 표시']) {
      expect(html).toContain(label);
    }
    expect(html).toContain('href="' + changes[carbon.id]?.sourceUrl + '"');
  });
});
