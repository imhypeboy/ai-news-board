import { COMPANY_NAME, type Company } from '../lib/types.ts';

// 회사 로고는 상표라 쓰지 않고, 이름 첫 글자만 둥근 배지로 보여 줘요.
export const INITIAL: Record<Company, string> = {openai: 'O', anthropic: 'A', google: 'G', xai: 'x', deepseek: 'D'};

export default function CompanyBadge({company, size = 'md'}: {company: Company; size?: 'xs' | 'sm' | 'md'}) {
  return <span className={`badge badge-${size} badge-${company}`} aria-hidden="true" title={COMPANY_NAME[company]}>{INITIAL[company]}</span>;
}
