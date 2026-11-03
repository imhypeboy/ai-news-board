import { parseRssDate } from '../date.ts';
import { classify } from '../kind.ts';
import { slugPart } from '../text.ts';
import type { Item } from '../types.ts';
import { parseRss } from './rss.ts';

/**
 * Google 블로그의 Gemini·DeepMind RSS. 두 피드에 같은 글이 실릴 수 있어 id(주소 끝)로 합쳐져요.
 * 월간 정리 글("The latest AI news we announced in …")은 다른 발표를 다시 모은 것이라 빼요.
 */
const ROUNDUP = /^the latest ai news we announced/i;

export function parseGoogle(source: string, hint: string) {
  return (xml: string): Item[] => {
    const items: Item[] = [];
    for (const entry of parseRss(xml)) {
      if (!entry.title || ROUNDUP.test(entry.title)) continue;
      if (!entry.link.startsWith('https://blog.google/')) continue;
      const date = parseRssDate(entry.pubDate);
      if (!date) continue;
      const path = new URL(entry.link).pathname.replace(/\/+$/, '').split('/').pop() ?? entry.title;
      items.push({
        id: `google-${slugPart(path)}`,
        company: 'google',
        title: entry.title,
        url: entry.link.split('?')[0]!,
        date,
        kind: classify(entry.title, hint === 'research' ? 'Research' : null),
        source,
        summary: null,
      });
    }
    return items;
  };
}
