import { expect, it } from 'vitest';
import { cardCopy } from './card-copy.ts';
import { detailTitle, headline, searchableText } from './presentation.ts';
import type { Item } from './types.ts';

const item: Item = {id: 'openai-introducing-gpt-6-3-astra', company: 'openai', title: 'Introducing GPT‑6.3 Astra', url: 'https://openai.com/', source: 'openai-news', date: '2026-12-12', kind: 'model', summary: null};

it('카드와 상세에 같은 한국어 제목을 쓰고 원문으로도 검색할 수 있습니다', () => {
  expect(cardCopy(item, headline(item))).toEqual({title: detailTitle(item), caption: item.title});
  expect(searchableText(item)).toContain('공개');
  expect(searchableText(item)).toContain('introducing');
});
it('번역이 없는 긴 발표는 분류와 원문을 보여줍니다', () => {
  const title = 'A new release with a long title from an official source';
  expect(cardCopy({...item, id: 'other', title}, title)).toEqual({title: '모델 출시', caption: title});
});
