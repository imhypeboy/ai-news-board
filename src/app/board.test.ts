import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Board from './board';
import type { Item } from '../lib/types.ts';

const item:Item={id:'openai-presentation-fixture',company:'openai',title:'Original announcement',summary:'새로운 음성 입력 기능을 공개했습니다.',url:'https://example.com/announcement',date:'2026-11-03',kind:'feature',source:'openai-news'};
function render(items:Item[]){return renderToStaticMarkup(createElement(Board,{items,statuses:{},sourceNames:{'openai-news':'공식 뉴스'},today:'2026-11-04',now:'2026-11-04T00:00:00Z',initialView:'updates'}));}

describe('기본 보기',()=>{
  it('홈은 변화 흐름이 먼저: 메뉴 순서와 기본 화면',()=>{
    const html=renderToStaticMarkup(createElement(Board,{items:[item],statuses:{},sourceNames:{},today:'2026-11-04',now:'2026-11-04T00:00:00Z'}));
    expect(html.indexOf('변화 흐름')).toBeLessThan(html.indexOf('>업데이트<'));
    expect(html).toContain('data-view="flow"');
  });
});

describe('board content presentation',()=>{
  it('preserves Korean primary content, original attribution and source links',()=>{
    const html=render([item]);
    // 긴 한국어 요약은 제목이 아니라 본문으로, 제목은 검증된 한국어 제목이 없으면 원문 제목
    expect(html).toContain('class="detail-title">'+item.title+'</h3>');
    expect(html).toContain('class="detail-summary">'+item.summary+'</p>');
    expect(html).not.toContain('class="original-title"');
    expect(html).toContain('href="'+item.url+'"');
    expect(html).not.toContain('설명은 아직');
  });
  it('groups the visible page by date and keeps daily totals independent of pagination',()=>{
    const list=Array.from({length:10},(_,i)=>({...item,id:`openai-presentation-${i}`,date:i<3?'2026-11-03':'2026-11-02'}));
    const html=render(list);
    expect(html.match(/class="date-divider"/g)).toHaveLength(2);
    expect(html.match(/<article /g)).toHaveLength(8);
    expect(html).toContain('3건</span>');
    expect(html).toContain('7건</span>');
    expect(html).not.toContain('id="update-openai-presentation-8"');
  });
  it('connects mobile update cards and filters to the matching controls', () => {
    const html = render([item]);
    expect(html).toContain('aria-haspopup="dialog" aria-controls="mobile-update-sheet"');
    expect(html).toContain('<dialog class="mobile-update-sheet" id="mobile-update-sheet"');
    expect(html).toContain('aria-expanded="false" aria-controls="board-filters"');
    expect(html).toContain('id="board-filters" data-open="false"');
  });
  it('uses one main navigation and puts the period and count on one line',()=>{
    const html=render([item]);
    expect(html.match(/aria-current="page"/g)).toHaveLength(1);
    expect(html).toContain('aria-current="page">업데이트</a>');
    expect(html).not.toContain('class="view-tabs"');
    expect(html).toContain('최근 7일 · 1건');
    expect(html).toContain('<h1 class="sr-only">최신 업데이트</h1>');
  });
  it('omits the detail panel when there are no results',()=>{
    const html=render([]);
    expect(html).toContain('조건에 맞는 업데이트가 없습니다.');
    expect(html).not.toContain('id="update-preview"');
  });
  it('escapes external title content and never invents usage steps',()=>{
    const html=render([{...item,title:'<script>external content</script>',summary:null}]);
    expect(html).not.toContain('<script>external content</script>');
    expect(html).toContain('&lt;script&gt;external content&lt;/script&gt;');
    expect(html).not.toContain('class="usage"');
  });
});
