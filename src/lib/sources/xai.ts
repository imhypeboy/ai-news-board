import { parseMonthDay } from '../date.ts';
import { classify } from '../kind.ts';
import { plainText, slugPart } from '../text.ts';
import type { Item } from '../types.ts';

/**
 * docs.x.ai 릴리스 노트. x.ai/news는 봇을 막고 있어 쓰지 않아요 (우회하지 않음).
 * 항목마다 "October 27" 날짜 칸 다음에 앵커가 달린 제목(h3)이 와요. 연도는 수집 시각으로 정해요.
 */
const BASE = 'https://docs.x.ai/docs/release-notes';
const ENTRY = />\s*((?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2})\s*<span[\s\S]{0,600}?<h3\b[^>]*>\s*<a\b[^>]*href="#([a-z0-9-]+)"[^>]*>([\s\S]*?)<\/a>/g;

export function parseXai(now: Date) {
  return (html: string): Item[] => {
    const items = new Map<string, Item>();
    for (const match of html.matchAll(ENTRY)) {
      const date = parseMonthDay(match[1]!, now);
      const anchor = match[2]!;
      const title = plainText(match[3]!);
      if (!date || !title || items.has(anchor)) continue;
      items.set(anchor, {
        id: `xai-${slugPart(anchor)}`,
        company: 'xai',
        title,
        url: `${BASE}#${anchor}`,
        date,
        kind: classify(title, 'api'),
        source: 'xai-release-notes',
        summary: null,
      });
    }
    return [...items.values()];
  };
}
