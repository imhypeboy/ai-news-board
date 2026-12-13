import type { Kind } from './types.ts';

/**
 * 제목과 출처의 분류(있으면)로 발표 종류를 정해요. 규칙 기반이라 결과가 매번 같아요.
 * 나중에 요약 단계에서 더 정확히 고칠 수 있지만, 그 전에도 화면이 동작하도록 기본값을 둬요.
 *
 * 우선순위
 * 1. 모델 출시: 모델 이름 + 강한 출시 단어("Introducing" 등), 또는 버전 붙은 모델 이름 + 출시·업데이트 단어
 *    ("Barclays scales Claude to upgrade…" 같은 고객 사례가 모델 출시로 잡히지 않게 약한 단어는 버전이 있을 때만)
 * 2. 가격
 * 3. 좁은 출처 분류(연구·정책·회사)는 그대로 따름
 * 4. 제목 키워드(정책 → 연구 → 회사). "Product" 같은 넓은 분류보다 먼저 봐요
 * 5. 나머지는 기능·API
 */
const MODEL_NAME = /\b(gpt|o\d|claude|sonnet|opus|haiku|gemini|gemma|grok|deepseek|veo|imagen|sora|whisper|codex)\b/i;
const VERSIONED_MODEL = /\b(gpt|claude|sonnet|opus|haiku|gemini|gemma|grok|deepseek|veo|imagen|sora)[-\s]?(v)?\d[\w.]*/i;
const STRONG_RELEASE = /\b(introduc\w*|launch\w*|releas\w*|now available|is available|is here|meet|our (new|newest|latest|next)|frontier model)\b/i;
const WEAK_RELEASE = /\b(update[sd]?|upgrade[sd]?|announc\w*|new)\b/i;
const PRICING = /\b(pric\w*|cost\w*|cheaper|discount\w*|rate limits?|free tier|billing)\b/i;
const POLICY = /\b(safety|safe|polic(y|ies)|government|regulat\w*|elections?|midterms?|privacy|responsib\w*|governance|security|defen[cs]\w*|attacks?|teens?|child\w*|model spec|fair use|cyber\w*|misuse|cryptograph\w*|joint statement)\b/i;
const RESEARCH = /\b(research\w*|paper|study|studies|benchmark\w*|science|scientific|interpretab\w*|evaluat\w*|evals?|risk (reports?|assessments?))\b/i;
const COMPANY = /\b(partner\w*|acqui\w*|fund\w*|office|expan\w*|appoint\w*|joins|hire\w*|ceo|board|ipo|s-1|program|grant\w*|foundation|invest\w*)\b/i;

const NARROW_HINTS: Array<[RegExp, Kind]> = [
  [/^(research|publication)$/i, 'research'],
  [/^(safety|security|global affairs|policy|societal impacts)$/i, 'policy'],
  [/^(company|intelligence age)$/i, 'company'],
];

export function classify(title: string, hint?: string | null): Kind {
  if (MODEL_NAME.test(title) && STRONG_RELEASE.test(title)) return 'model';
  if (VERSIONED_MODEL.test(title) && (STRONG_RELEASE.test(title) || WEAK_RELEASE.test(title))) return 'model';
  if (PRICING.test(title)) return 'pricing';
  if (hint) {
    for (const [pattern, kind] of NARROW_HINTS) if (pattern.test(hint.trim())) return kind;
  }
  if (POLICY.test(title)) return 'policy';
  if (RESEARCH.test(title)) return 'research';
  if (COMPANY.test(title)) return 'company';
  return 'feature';
}
