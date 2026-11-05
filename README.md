# AI 소식 한눈에 (가칭)

OpenAI · Anthropic · Google · xAI · DeepSeek의 **공식 발표**를 매일 아침(06:37 예약)에 모아, "오늘 무슨 일이 있었고 이번 주 누가 무엇을 냈는지"를 화면 하나로 보여 주는 서비스예요.

> 지금은 1단계(수집기)예요. 회사별 레인 타임라인 화면은 2단계에서 만들어요.

## 원칙

- **공식 출처만** 써요. 기사·커뮤니티 소문·SNS(Threads 등)는 넣지 않아요.
- **원문을 옮기지 않아요.** 제목·날짜·링크만 저장하고, 요약은 직접 만든 한국어 한 줄로 따로 둬요.
- **막아 둔 곳은 우회하지 않아요.** x.ai/news는 봇을 막아서 개발 문서 릴리스 노트만 써요. 모든 출처는 robots.txt가 허용하는 경로예요.
- **수집은 코드로** 해요. 출처마다 하루 한 번 요청하고, 한 출처가 실패해도 나머지는 그대로 보여 줘요.

## 출처

| 회사 | 출처 | 방식 |
|---|---|---|
| OpenAI | openai.com/news/rss.xml | RSS (고객 사례 제외) |
| Anthropic | anthropic.com/news | 페이지 카드 (RSS 없음) |
| Google | Gemini · DeepMind 블로그 | RSS (월간 정리 글 제외) |
| xAI | docs.x.ai/docs/release-notes | 페이지 (연도는 수집 시각 기준) |
| DeepSeek | api-docs.deepseek.com/updates | 페이지 |

## 구조

```
scripts/collect.ts          출처 6곳을 읽어 public/data/*.json 갱신
src/lib/sources/*.ts        출처별 파서 (순수 함수, 예시 마크업으로 테스트)
src/lib/kind.ts             발표 종류 분류 (모델 출시 · 기능·API · 가격 · 정책·안전 · 연구 · 회사 소식)
src/lib/merge.ts            기존 목록과 합치기, 60일·400건 보관, 출처별 상태
src/lib/data.test.ts        저장된 데이터 파일 자체를 매번 검사
.github/workflows/collect.yml  매일 06:37 KST 수집 → 검사 → 데이터만 커밋
```

## 실행

```bash
npm ci
npm run collect    # 출처를 읽어 데이터 갱신
npm test           # 파서·분류·합치기·데이터 검사
npm run dev        # http://localhost:3000
```

## 단계

1. **수집기** (지금): 공식 출처 6곳, 종류 분류, 데이터 검사, 매일 자동 반영
2. **화면**: 한 문장 요약 + 회사별 레인 타임라인(최근 14일) + 카드 목록
3. **3D 주간 리캡** (조건부): 중급 휴대폰에서 초당 50프레임을 못 넘으면 하지 않아요
