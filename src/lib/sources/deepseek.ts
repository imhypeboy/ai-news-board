import { classify } from '../kind.ts';
import { plainText, slugPart } from '../text.ts';
import type { Item } from '../types.ts';

/**
 * DeepSeek API 변경 기록. <h2 id="date-YYYY-MM-DD"> 아래에 항목마다 <h3 id="앵커">가 와요.
 * 각 h3는 바로 앞 h2의 날짜를 가져요.
 */
const BASE = 'https://api-docs.deepseek.com/updates';
const HEADING = /<h([23])\b[^>]*\bid="([a-z0-9-]+)"[^>]*>([\s\S]*?)<\/h\1>/gi;

export function parseDeepSeek(html: string): Item[] {
  const items = new Map<string, Item>();
  let date: string | null = null;
  for (const match of html.matchAll(HEADING)) {
    const [, level, id, inner] = match;
    if (level === '2') {
      const m = id!.match(/^date-(\d{4}-\d{2}-\d{2})$/);
      date = m ? m[1]! : null;
      continue;
    }
    const title = plainText(inner!);
    if (!date || !title || items.has(`${date}-${id}`)) continue;
    items.set(`${date}-${id}`, {
      id: `deepseek-${slugPart(`${date}-${id}`)}`,
      company: 'deepseek',
      title,
      url: `${BASE}#${id}`,
      date,
      kind: classify(title, 'api'),
      source: 'deepseek-updates',
      summary: null,
    });
  }
  return [...items.values()];
}
