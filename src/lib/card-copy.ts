import { KIND_NAME, type Item } from './types.ts';

// 공식 제목에서 확인되는 내용만 짧게 옮깁니다.
export const shortTitles: Record<string, string> = {
  'openai-introducing-gpt-6-3-astra': 'GPT‑6.3 Astra 공개',
  'google-nano-banana-3-gemini-app': 'Nano Banana 3 공개',
  'anthropic-risk-report-updates': 'AI 정렬과 연구개발 위험 평가 갱신',
  'google-gemini-4-live-gemini-4-live-translate': 'Gemini 4 Live와 Live Translate 공개',
  'google-nano-banana-trends-2026': '2026년 Nano Banana 트렌드 14가지',
};

export function cardCopy(item: Item, label: string) {
  const title = shortTitles[item.id] ?? (label !== item.title && label.length <= 42 ? label : KIND_NAME[item.kind]);
  return { title, caption: title === label ? item.title : label };
}
