import { describe, expect, it } from 'vitest';
import { classify } from './kind.ts';

describe('classify', () => {
  it.each([
    ['Updating AI R&D risk assessments from our August Risk Report', null, 'research'],
    ['Introducing Claude Opus 5.5', null, 'model'],
    ['Gemini 4 Carbon: our next frontier model', null, 'model'],
    ['DeepSeek-V4.1-Flash-1017 Update', 'api', 'model'],
    ['Grok Voice 3.0 is available', 'api', 'model'],
    ['Introducing GPT-6.1 Terra', 'Product', 'model'],
  ])('모델 출시: %s', (title, hint, kind) => {
    expect(classify(title, hint)).toBe(kind);
  });

  it('버전 없는 모델 이름 + 약한 단어는 모델 출시가 아니다 (고객 사례)', () => {
    expect(classify('Barclays scales Claude to upgrade operations')).not.toBe('model');
  });

  it('가격', () => {
    expect(classify('New pricing for the Batch API', 'Product')).toBe('pricing');
  });

  it('좁은 출처 분류는 그대로 따른다', () => {
    expect(classify('LifeVal', 'Research')).toBe('research');
    expect(classify('Fair use benefits everyone', 'Company')).toBe('company');
    expect(classify('Rewarding defenders with bigger bug bounties', 'Security')).toBe('policy');
  });

  it('넓은 분류(Product)보다 제목의 정책 키워드가 먼저', () => {
    expect(classify('Preparing for the 2026 US midterms', 'Product')).toBe('policy');
  });

  it('나머지는 기능·API', () => {
    expect(classify('Custom moderation controls', 'api')).toBe('feature');
  });
});

it('공동 성명·암호 발표는 정책', () => {
  expect(classify('Joint statement from Anthropic and OpenAI on recent advances in cryptography', 'Announcements')).toBe('policy');
});
