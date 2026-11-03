/** 다루는 회사. 순서가 화면의 레인 순서예요. */
export const COMPANIES = ['openai', 'anthropic', 'google', 'xai', 'deepseek'] as const;
export type Company = (typeof COMPANIES)[number];

export const COMPANY_NAME: Record<Company, string> = {
  openai: 'OpenAI',
  anthropic: 'Anthropic',
  google: 'Google',
  xai: 'xAI',
  deepseek: 'DeepSeek',
};

/** 발표 종류. 모델 출시가 가장 크게 표시돼요. */
export const KINDS = ['model', 'feature', 'pricing', 'policy', 'research', 'company'] as const;
export type Kind = (typeof KINDS)[number];

export const KIND_NAME: Record<Kind, string> = {
  model: '모델 출시',
  feature: '기능·API',
  pricing: '가격',
  policy: '정책·안전',
  research: '연구',
  company: '회사 소식',
};

/** 공식 발표 한 건. 원문은 옮기지 않고 제목·날짜·링크만 저장해요. */
export interface Item {
  /** `${company}-${출처 안의 고유값}`. 영문 소문자·숫자·-만 */
  id: string;
  company: Company;
  title: string;
  /** 원문 주소. https만 */
  url: string;
  /** 발표일 (KST, YYYY-MM-DD) */
  date: string;
  kind: Kind;
  /** 수집한 출처 id (SOURCES 참고) */
  source: string;
  /** 한국어 한 줄 요약. 요약 단계 전에는 null */
  summary: string | null;
}

/** 출처별 마지막 수집 결과. 한 출처가 실패해도 다른 출처는 그대로 보여 줘요. */
export interface SourceStatus {
  ok: boolean;
  /** 이번 수집에서 읽은 항목 수 */
  count: number;
  /** 마지막으로 성공한 시각 (UTC ISO) */
  lastSuccess: string | null;
  /** 마지막으로 시도한 시각 (UTC ISO) */
  lastRun: string;
  error: string | null;
}
