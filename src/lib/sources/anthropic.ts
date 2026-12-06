import { parseMonthDayYear } from '../date.ts';
import { classify } from '../kind.ts';
import { plainText, slugPart } from '../text.ts';
import type { Item } from '../types.ts';

/**
 * anthropic.com/news (RSS 없음). 카드마다 제목 링크 → 분류 링크 → <time>이 차례로 있어요.
 * 분류 목록 링크(/news/announcements 등)는 제목(h3)이 없어서 자연히 빠져요.
 * 큰 모델 발표는 /news/ 밖의 별도 페이지(/claude-opus-5-5 등)로 연결돼서 두 경로를 모두 받아요.
 * 2026-11 Fable 5.2부터 일부 카드가 전체 주소(https://www.anthropic.com/...)로 연결돼서 둘 다 받아요.
 * 2026-12 상단 카드(<article>)는 분류·날짜가 제목 링크 '앞' <header>에 있어서, 링크를 감싼 article 안의 날짜를 먼저 써요.
 */
const CARD = /<a\b[^>]*href="(?:https:\/\/www\.anthropic\.com)?\/((?:news\/)?[a-z0-9-]+)"[^>]*>(?:(?!<\/a>)[\s\S])*?<h3\b[^>]*>([\s\S]*?)<\/h3>/gi;

export function parseAnthropic(html: string): Item[] {
  const items = new Map<string, Item>();
  for (const match of html.matchAll(CARD)) {
    const path = match[1]!;
    const slug = path.replace(/^news\//, '');
    const title = plainText(match[2]!);
    if (!title || items.has(slug)) continue;
    // 카드 범위: 링크를 감싼 <article>이 있으면 그 안 전체, 없으면 제목 뒤 1500자 (다음 카드로 넘어가지 않게)
    const end = match.index! + match[0].length;
    const open = html.lastIndexOf('<article', match.index!);
    const close = html.indexOf('</article>', end);
    const inArticle = open >= 0 && close >= 0 && html.lastIndexOf('</article>', match.index!) < open;
    const after = inArticle ? html.slice(open, close) : html.slice(end, end + 1500);
    const time = after.match(/<time\b[^>]*>([\s\S]*?)<\/time>/i);
    const date = time ? parseMonthDayYear(plainText(time[1]!)) : null;
    if (!date) continue;
    const category = after.match(/href="\/news\/[a-z-]+"[^>]*>([^<]{2,30})<\/a>/i);
    items.set(slug, {
      id: `anthropic-${slugPart(slug)}`,
      company: 'anthropic',
      title,
      url: `https://www.anthropic.com/${path}`,
      date,
      kind: classify(title, category ? plainText(category[1]!) : null),
      source: 'anthropic-news',
      summary: null,
    });
  }
  return [...items.values()];
}
