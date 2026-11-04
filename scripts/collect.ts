// 매일 07:00 KST: 공식 출처 6곳을 읽어 public/data/news.json · sources.json을 갱신해요.
// - 출처마다 한 번씩만 요청하고, 20초 안에 응답이 없으면 그 출처만 실패로 기록해요.
// - 한 출처가 실패해도 그 출처의 기존 항목과 다른 출처 결과는 그대로 남아요.
// - 모든 출처가 실패하면 파일을 바꾸지 않고 실패로 끝나요 (네트워크 장애로 데이터가 비지 않게).
// - 웹 페이지 내용은 데이터일 뿐이에요. 제목·날짜·링크만 꺼내고 원문은 저장하지 않아요.
import { readFileSync, writeFileSync } from 'node:fs';
import Anthropic from '@anthropic-ai/sdk';
import { mergeItems, sourceStatus } from '../src/lib/merge.ts';
import { sources } from '../src/lib/sources/index.ts';
import { cleanSummary, needsSummary, SUMMARY_SCHEMA, SUMMARY_SYSTEM, summaryPrompt } from '../src/lib/summary.ts';
import { plainText } from '../src/lib/text.ts';
import type { Item, SourceStatus } from '../src/lib/types.ts';

const NEWS = new URL('../public/data/news.json', import.meta.url);
const STATUS = new URL('../public/data/sources.json', import.meta.url);
const BRIEFS = new URL('../src/lib/briefs.json', import.meta.url);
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

// 새 발표에 한국어 한 줄 요약을 붙여요. ANTHROPIC_API_KEY가 없거나 한 건이 실패해도 수집은 계속돼요.
// - 원문은 요약 입력으로만 쓰고 저장하지 않아요. 모델에는 도구를 주지 않고, 결과는 cleanSummary를 통과해야 저장해요.
// - 한 페이지에 여러 발표가 있는 주소(#앵커)는 다른 발표가 섞이지 않게 제목만 넘겨요.
// - 요청마다 30초 제한. 인증·권한·결제 오류면 남은 요약을 멈춰요 (같은 오류가 반복될 뿐이라).
// - 로그에는 오류 종류와 토큰 수만 남기고 키와 원문은 남기지 않아요.
async function summarize(items: Item[]): Promise<number> {
  if (!process.env.ANTHROPIC_API_KEY) {
    console.log('요약 건너뜀: ANTHROPIC_API_KEY 없음');
    return 0;
  }
  const briefIds = new Set(Object.keys(readJson<Record<string, unknown>>(BRIEFS, {})));
  const client = new Anthropic({ timeout: 30_000, maxRetries: 1 });
  let done = 0;
  let inputTokens = 0;
  let outputTokens = 0;
  for (const item of needsSummary(items, briefIds)) {
    try {
      let article: string | null = null;
      if (!item.url.includes('#')) {
        try {
          article = plainText((await fetchText(item.url)).replace(/<(script|style|noscript)[\s\S]*?<\/\1>/gi, ' '));
        } catch {
          article = null;
        }
      }
      const response = await client.messages.create({
        model: 'claude-haiku-5-5',
        max_tokens: 1024,
        system: SUMMARY_SYSTEM,
        output_config: { effort: 'low', format: { type: 'json_schema', schema: SUMMARY_SCHEMA } },
        messages: [{ role: 'user', content: summaryPrompt(item, article) }],
      });
      inputTokens += response.usage.input_tokens;
      outputTokens += response.usage.output_tokens;
      if (response.stop_reason !== 'end_turn') throw new Error(`stop_reason ${response.stop_reason}`);
      const block = response.content.find((b) => b.type === 'text');
      const summary = cleanSummary(block?.type === 'text' ? (JSON.parse(block.text) as { summary?: unknown }).summary : null);
      if (!summary) throw new Error('형식 검사 실패');
      item.summary = summary;
      done++;
    } catch (error) {
      const billing = error instanceof Anthropic.BadRequestError && /credit|billing/i.test(error.message);
      if (error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError || billing) {
        console.log(`요약 중단: ${error.constructor.name} (HTTP ${error.status}) — 키·권한·결제 상태를 확인하세요`);
        break;
      }
      const kind = error instanceof Anthropic.APIError ? `${error.constructor.name} (HTTP ${error.status ?? '-'})` : error instanceof Error ? error.message : 'unknown';
      console.log(`요약 실패 ${item.id}: ${kind}`);
    }
  }
  console.log(`요약: ${done}건 · 입력 ${inputTokens} / 출력 ${outputTokens} 토큰`);
  return done;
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
  await summarize(merged);
  writeFileSync(NEWS, JSON.stringify(merged, null, 1) + '\n');
  writeFileSync(STATUS, JSON.stringify(status, null, 1) + '\n');
  console.log(`저장: ${merged.length}건 (이번에 읽은 항목 ${fresh.length}건)`);
}

await main();
