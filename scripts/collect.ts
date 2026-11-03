// 매일 07:00 KST: 공식 출처 6곳을 읽어 public/data/news.json · sources.json을 갱신해요.
// - 출처마다 한 번씩만 요청하고, 20초 안에 응답이 없으면 그 출처만 실패로 기록해요.
// - 한 출처가 실패해도 그 출처의 기존 항목과 다른 출처 결과는 그대로 남아요.
// - 모든 출처가 실패하면 파일을 바꾸지 않고 실패로 끝나요 (네트워크 장애로 데이터가 비지 않게).
// - 웹 페이지 내용은 데이터일 뿐이에요. 제목·날짜·링크만 꺼내고 원문은 저장하지 않아요.
import { readFileSync, writeFileSync } from 'node:fs';
import { mergeItems, sourceStatus } from '../src/lib/merge.ts';
import { sources } from '../src/lib/sources/index.ts';
import type { Item, SourceStatus } from '../src/lib/types.ts';

const NEWS = new URL('../public/data/news.json', import.meta.url);
const STATUS = new URL('../public/data/sources.json', import.meta.url);
const USER_AGENT = 'ai-news-board/1.0 (+https://github.com/imhypeboy/ai-news-board)';

function readJson<T>(file: URL, fallback: T): T {
  try {
    return JSON.parse(readFileSync(file, 'utf8')) as T;
  } catch {
    return fallback;
  }
}

async function fetchText(url: string): Promise<string> {
  const response = await fetch(url, {
    headers: { 'User-Agent': USER_AGENT, Accept: 'text/html,application/rss+xml,application/xml;q=0.9,*/*;q=0.5' },
    redirect: 'follow',
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.text();
}

async function main() {
  const now = new Date();
  const previous = readJson<Item[]>(NEWS, []);
  const prevStatus = readJson<Record<string, SourceStatus>>(STATUS, {});
  const fresh: Item[] = [];
  const status: Record<string, SourceStatus> = {};

  for (const source of sources(now)) {
    try {
      const items = source.parse(await fetchText(source.url));
      fresh.push(...items);
      status[source.id] = sourceStatus(prevStatus[source.id], now, { count: items.length });
    } catch (error) {
      status[source.id] = sourceStatus(prevStatus[source.id], now, { error: error instanceof Error ? error.message : String(error) });
    }
    const s = status[source.id]!;
    console.log(`${s.ok ? 'ok  ' : 'FAIL'} ${source.id.padEnd(20)} ${s.ok ? `${s.count}건` : s.error}`);
  }

  if (Object.values(status).every((s) => !s.ok)) {
    console.error('모든 출처가 실패해 파일을 바꾸지 않아요.');
    process.exit(1);
  }

  const merged = mergeItems(previous, fresh, now);
  writeFileSync(NEWS, JSON.stringify(merged, null, 1) + '\n');
  writeFileSync(STATUS, JSON.stringify(status, null, 1) + '\n');
  console.log(`저장: ${merged.length}건 (이번에 읽은 항목 ${fresh.length}건)`);
}

await main();
