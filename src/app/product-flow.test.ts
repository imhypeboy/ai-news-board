import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Board from './board';
import { changes, productTracks } from '../lib/changes.ts';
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

  it('renders one product row with its announcements oldest first and the latest marked', () => {
    const settings = {initialView: 'flow' as const, statuses: {}, sourceNames: {}, today: '2026-11-04', now: '2026-11-04T00:00:00Z'};
    const paired = renderToStaticMarkup(createElement(Board, {...settings, items: [carbon, argon]}));
    expect(paired).toContain('class="pf-list"');
    expect(paired).toContain('공식 발표 2건');
    expect(paired).toContain('pf-events is-history');
    expect(paired.indexOf('Argon 모델 공개')).toBeLessThan(paired.indexOf('Carbon 제한 공개'));
    expect(paired).toContain('>최신<');
    expect(paired).toContain('11.03 · 어제');
    expect(paired).toContain(changes[carbon.id]!.changed);
    expect(paired).toContain('<b>대상</b>');
    expect(paired).toContain('<b>조건</b>');
    expect(paired).toContain('<h2 class="sig-title-short">제품별 변화</h2>');
    expect(paired).toContain('aria-controls="mobile-update-sheet"');
    expect(paired).not.toContain('같은 회사');
    expect(paired).not.toContain('sig-canvas');
    expect(paired).toContain('All rights reserved.');
    const single = renderToStaticMarkup(createElement(Board, {...settings, items: [carbon]}));
    expect(single).not.toContain('is-history');
    expect(single).not.toContain('>최신<');
  });

  it('lists other products of the same company only as references in the detail', () => {
    const app: Item = {...argon, id: 'google-edit-files-directly', date: '2026-11-01'};
    const others = productTracks([app]).map(track => track.events[0]!);
    const html = renderToStaticMarkup(createElement(UpdateDetail, {item: carbon, today: '2026-11-04', panel: true, read: false, ready: true, onRead: () => {}, onPrevious: () => {}, others}));
    expect(html).toContain('Google의 다른 제품 소식');
    expect(html).toContain('Gemini 앱 · 파일 직접 편집');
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
