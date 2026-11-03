import type { Company, Item } from '../types.ts';
import { parseAnthropic } from './anthropic.ts';
import { parseDeepSeek } from './deepseek.ts';
import { parseGoogle } from './google.ts';
import { parseOpenAi } from './openai.ts';
import { parseXai } from './xai.ts';

/** 공식 출처 목록. 모두 robots.txt가 허용하는 경로예요 (2026-11-03 확인). */
export interface Source {
  id: string;
  company: Company;
  name: string;
  url: string;
  parse: (body: string) => Item[];
}

export function sources(now: Date): Source[] {
  return [
    { id: 'openai-news', company: 'openai', name: 'OpenAI 뉴스', url: 'https://openai.com/news/rss.xml', parse: parseOpenAi },
    { id: 'anthropic-news', company: 'anthropic', name: 'Anthropic 뉴스', url: 'https://www.anthropic.com/news', parse: parseAnthropic },
    { id: 'google-gemini', company: 'google', name: 'Gemini 블로그', url: 'https://blog.google/products/gemini/rss/', parse: parseGoogle('google-gemini', 'product') },
    { id: 'google-deepmind', company: 'google', name: 'Google DeepMind 블로그', url: 'https://blog.google/technology/google-deepmind/rss/', parse: parseGoogle('google-deepmind', 'research') },
    { id: 'xai-release-notes', company: 'xai', name: 'xAI API 릴리스 노트', url: 'https://docs.x.ai/docs/release-notes', parse: parseXai(now) },
    { id: 'deepseek-updates', company: 'deepseek', name: 'DeepSeek API 변경 기록', url: 'https://api-docs.deepseek.com/updates', parse: parseDeepSeek },
  ];
}
