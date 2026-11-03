import { decodeEntities, plainText, unwrapCdata } from '../text.ts';

export interface RssEntry {
  title: string;
  link: string;
  pubDate: string;
  categories: string[];
}

/** RSS 2.0의 <item>만 읽는 작은 파서. 필요한 네 필드만 꺼내요. */
export function parseRss(xml: string): RssEntry[] {
  const entries: RssEntry[] = [];
  for (const match of xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)) {
    const body = match[1]!;
    const field = (tag: string) => {
      const m = body.match(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`, 'i'));
      return m ? unwrapCdata(m[1]!).trim() : '';
    };
    const categories = [...body.matchAll(/<category\b[^>]*>([\s\S]*?)<\/category>/gi)].map((c) => plainText(unwrapCdata(c[1]!)));
    entries.push({
      title: plainText(field('title')),
      link: decodeEntities(field('link')),
      pubDate: field('pubDate'),
      categories: categories.filter(Boolean),
    });
  }
  return entries;
}
