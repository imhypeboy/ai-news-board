import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Board from './board';
import { changes, productTracks } from '../lib/changes.ts';
import { relatedEvents } from './signal-flow';
import UpdateDetail from './update-detail';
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

  it('renders the three-column flow: topic, product card and related changes', () => {
    const settings = {initialView: 'flow' as const, statuses: {}, sourceNames: {}, today: '2026-11-04', now: '2026-11-04T00:00:00Z'};
    const paired = renderToStaticMarkup(createElement(Board, {...settings, items: [carbon, argon]}));
    expect(paired).toContain('class="sig-canvas"');
    expect(paired).toContain('공식 발표 2건');
    expect(paired).toContain('Carbon 제한 공개');
    expect(paired).toContain('Argon 모델 공개');
    expect(paired).toContain('어제');
    expect(paired).toContain('이전 발표');
    expect(paired).toContain('has-earlier');
    expect(paired).toContain('<h2 class="sig-title-short">제품별 변화</h2>');
    expect(paired).toContain('연관 변화 1건 보기');
    expect(paired).toContain('aria-controls="mobile-update-sheet"');
    expect(paired).not.toContain('id="update-preview"');
    expect(paired).toContain('All rights reserved.');
    const single = renderToStaticMarkup(createElement(Board, {...settings, items: [carbon]}));
    expect(single).toContain('연관 변화 없음');
  });

  it('lists earlier events first, then other products from the same company', () => {
    const app: Item = {...argon, id: 'google-edit-files-directly', date: '2026-11-01'};
    const tracks = productTracks([carbon, argon, app]);
    const models = tracks.find(track => track.id === 'gemini-models')!;
    expect(relatedEvents(models, tracks).map(event => [event.item.id, event.relation])).toEqual([[argon.id, 'earlier'], [app.id, 'company']]);
  });

  it('shows all four official fields, usage and the source link in the detail', () => {
    const html = renderToStaticMarkup(createElement(UpdateDetail, {item: carbon, today: '2026-11-04', panel: true, read: false, ready: true, onRead: () => {}}));
    for (const label of ['Carbon 제한 공개', '무엇이 달라졌을까?', '달라진 점', '이용 대상', '사용 위치', '이용 조건', '읽음으로 표시', '어제']) {
      expect(html).toContain(label);
    }
    expect(html).toContain('href="' + changes[carbon.id]?.sourceUrl + '"');
    expect(html).not.toContain('class="usage"');
  });
});
