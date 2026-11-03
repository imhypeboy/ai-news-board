import { parseRssDate } from '../date.ts';
import { classify } from '../kind.ts';
import { slugPart } from '../text.ts';
import type { Item } from '../types.ts';
import { parseRss } from './rss.ts';

/**
 * OpenAI 뉴스 RSS. 고객 사례 글이 많이 섞여 있어서 걸러요.
 * - 고객 사례 분류(Startup 등)는 제외
 * - 분류가 없는 글은 대부분 고객 사례라, 모델 출시·가격 발표로 보일 때만 남겨요
 */
const STORY_CATEGORIES = /^(startup|ai adoption|openai on openai|customer stories?|b2b story)$/i;

export function parseOpenAi(xml: string): Item[] {
  const items: Item[] = [];
  for (const entry of parseRss(xml)) {
    if (!entry.title || !entry.link.startsWith('https://openai.com/')) continue;
    if (entry.categories.some((c) => STORY_CATEGORIES.test(c))) continue;
    const date = parseRssDate(entry.pubDate);
    if (!date) continue;
    const hint = entry.categories[0] ?? null;
    const kind = classify(entry.title, hint);
    if (!hint && kind !== 'model' && kind !== 'pricing') continue;
    const path = new URL(entry.link).pathname.replace(/\/+$/, '').split('/').pop() ?? entry.title;
    items.push({ id: `openai-${slugPart(path)}`, company: 'openai', title: entry.title, url: entry.link, date, kind, source: 'openai-news', summary: null });
  }
  return items;
}
