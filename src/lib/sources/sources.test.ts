import { describe, expect, it } from 'vitest';
import { parseAnthropic } from './anthropic.ts';
import { parseDeepSeek } from './deepseek.ts';
import { parseGoogle } from './google.ts';
import { parseOpenAi } from './openai.ts';
import { parseXai } from './xai.ts';

// 실제 페이지 구조를 흉내 낸 짧은 예시 (2026-11-03 기준 마크업)
const rssItem = (title: string, link: string, date: string, categories: string[] = []) =>
  `<item><title><![CDATA[${title}]]></title><link>${link}</link><pubDate>${date}</pubDate>${categories
    .map((c) => `<category><![CDATA[${c}]]></category>`)
    .join('')}</item>`;

describe('OpenAI RSS', () => {
  const xml = `<rss><channel><title>OpenAI News</title>${[
    rssItem('Introducing GPT-6.1 Terra', 'https://openai.com/index/gpt-6-1-terra/', 'Mon, 26 Oct 2026 17:00:00 GMT', ['Product']),
    rssItem('Qodo builds context into AI code review', 'https://openai.com/index/qodo/', 'Mon, 02 Nov 2026 10:00:00 GMT', ['Startup']),
    rssItem('Heimstaden is changing real estate with AI', 'https://openai.com/index/heimstaden/', 'Tue, 03 Nov 2026 01:00:00 GMT'),
    rssItem('LifeVal', 'https://openai.com/index/lifeval/', 'Mon, 02 Nov 2026 16:00:00 GMT', ['Research']),
  ].join('')}</channel></rss>`;
  const items = parseOpenAi(xml);

  it('고객 사례(Startup·분류 없음)는 뺀다', () => {
    expect(items.map((i) => i.title)).toEqual(['Introducing GPT-6.1 Terra', 'LifeVal']);
  });
  it('id·날짜(KST)·종류', () => {
    expect(items[0]).toMatchObject({ id: 'openai-gpt-6-1-terra', date: '2026-10-27', kind: 'model', company: 'openai' });
    expect(items[1]).toMatchObject({ date: '2026-11-03', kind: 'research' });
  });
});

describe('Google RSS', () => {
  const xml = `<rss><channel>${[
    rssItem('Gemini 4 Carbon: our next frontier model', 'https://blog.google/products/gemini/gemini-4-carbon/?utm=x', 'Thu, 29 Oct 2026 16:00:00 +0000'),
    rssItem('The latest AI news we announced in October 2026', 'https://blog.google/technology/ai/october-2026/', 'Mon, 02 Nov 2026 17:45:00 +0000'),
    rssItem('Not a Google link', 'https://example.com/x', 'Mon, 02 Nov 2026 17:45:00 +0000'),
  ].join('')}</channel></rss>`;
  const items = parseGoogle('google-gemini', 'product')(xml);

  it('월간 정리 글과 다른 사이트 주소는 뺀다', () => {
    expect(items).toHaveLength(1);
  });
  it('추적 파라미터를 지운 주소', () => {
    expect(items[0]).toMatchObject({ url: 'https://blog.google/products/gemini/gemini-4-carbon/', kind: 'model', id: 'google-gemini-4-carbon' });
  });
});

describe('Anthropic 뉴스 페이지', () => {
  const card = (href: string, title: string, category: string, time: string) =>
    `<div><a href="${href}"><span><span><h3 class="x">${title}</h3></span></span></a></div><div><a tabindex="-1" href="${href}"><p>요약 문장</p></a></div><div><a href="/news/${category.toLowerCase()}">${category}</a></div><div><time>${time}</time></div>`;
  const html = [
    '<div>Latest news</div><span>November 3, 2026</span>',
    '<a href="/news/announcements">Announcements</a>',
    card('/news/s1-sec', 'Anthropic files S-1 with the SEC', 'Announcements', 'Oct 27, 2026'),
    card('/claude-opus-5-5', 'Introducing Claude Opus 5.5', 'Announcements', 'Sep 22, 2026'),
    card('/news/s1-sec', 'Anthropic files S-1 with the SEC', 'Announcements', 'Oct 27, 2026'),
    card('https://www.anthropic.com/claude-fable-and-mythos-5-2', 'Introducing Claude Fable 5.2 and Claude Mythos 5.2', 'Announcements', 'Nov 9, 2026'),
  ].join('');
  const items = parseAnthropic(html);

  it('카드마다 한 건, 같은 글은 한 번만', () => {
    expect(items.map((i) => i.title)).toEqual(['Anthropic files S-1 with the SEC', 'Introducing Claude Opus 5.5', 'Introducing Claude Fable 5.2 and Claude Mythos 5.2']);
  });
  it('전체 주소로 연결된 카드도 받는다', () => {
    expect(items[2]).toMatchObject({ url: 'https://www.anthropic.com/claude-fable-and-mythos-5-2', id: 'anthropic-claude-fable-and-mythos-5-2', date: '2026-11-09', kind: 'model' });
  });
  it('/news/ 밖의 대형 발표 페이지도 받는다', () => {
    expect(items[1]).toMatchObject({ url: 'https://www.anthropic.com/claude-opus-5-5', id: 'anthropic-claude-opus-5-5', date: '2026-09-22', kind: 'model' });
  });
  it('S-1은 회사 소식', () => {
    expect(items[0]).toMatchObject({ url: 'https://www.anthropic.com/news/s1-sec', kind: 'company' });
  });

  // 2026-12 상단 카드: 분류·날짜가 제목 링크 앞 <header>에 있음
  const featured = (href: string, title: string, time: string) =>
    `<article><header><p><a href="/news/announcements">Announcements</a></p><time>${time}</time></header><a href="${href}"><h3>${title}</h3><p>요약</p></a></article>`;
  const top = parseAnthropic(
    `<div>${featured('/news/joint-statement-cryptography', 'Joint statement on cryptography', 'Dec 5, 2026')}</div><div>${featured('/claude-haiku-5-5', 'Introducing Claude Haiku 5.5', 'Oct 7, 2026')}${featured('/claude-opus-5-5', 'Introducing Claude Opus 5.5', 'Sep 22, 2026')}</div>`,
  );
  it('상단 카드는 다음 카드가 아닌 자기 날짜를 쓴다', () => {
    expect(top.map((i) => [i.id, i.date])).toEqual([
      ['anthropic-joint-statement-cryptography', '2026-12-05'],
      ['anthropic-claude-haiku-5-5', '2026-10-07'],
      ['anthropic-claude-opus-5-5', '2026-09-22'],
    ]);
  });
});

describe('xAI 릴리스 노트', () => {
  const entry = (date: string, anchor: string, title: string) =>
    `<div><div><div class="d">${date}<span class="s"></span></div></div><div><span><h3 class="h"><a href="#${anchor}">${title}</a></h3></span><p>내용</p></div></div>`;
  const html = `<h2>October</h2>${entry('October 27', 'custom-moderation-controls', 'Custom moderation controls')}${entry('October 14', 'grok-voice-30-is-available', 'Grok Voice 3.0 is available')}`;
  const items = parseXai(new Date('2026-11-03T09:00:00+09:00'))(html);

  it('날짜·앵커 주소·종류', () => {
    expect(items).toEqual([
      expect.objectContaining({ id: 'xai-custom-moderation-controls', date: '2026-10-27', url: 'https://docs.x.ai/docs/release-notes#custom-moderation-controls', kind: 'feature' }),
      expect.objectContaining({ date: '2026-10-14', kind: 'model' }),
    ]);
  });
});

describe('DeepSeek 변경 기록', () => {
  const html = [
    '<h2 class="a" id="date-2026-10-17">Date: 2026-10-17<a href="#date-2026-10-17">​</a></h2>',
    '<h3 class="a" id="opening-up-the-in-house-search-api">Opening up the in-house search API<a href="#x">​</a></h3><p>…</p>',
    '<h3 class="a" id="deepseek-v41-flash-1017-update">DeepSeek-V4.1-Flash-1017 Update<a href="#x">​</a></h3>',
    '<h2 class="a" id="date-2026-09-10">Date: 2026-09-10</h2>',
    '<h3 class="a" id="deepseek-v41-flash-release">DeepSeek-V4.1-Flash Release</h3>',
  ].join('');
  const items = parseDeepSeek(html);

  it('각 항목은 바로 앞 날짜를 가진다', () => {
    expect(items.map((i) => [i.date, i.title])).toEqual([
      ['2026-10-17', 'Opening up the in-house search API'],
      ['2026-10-17', 'DeepSeek-V4.1-Flash-1017 Update'],
      ['2026-09-10', 'DeepSeek-V4.1-Flash Release'],
    ]);
  });
  it('폭 없는 공백이 제목에 남지 않는다', () => {
    expect(items.every((i) => !/​/.test(i.title))).toBe(true);
  });
});
