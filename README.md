# AI INDEX

OpenAI · Anthropic · Google · xAI · DeepSeek의 **공식 발표만** 매일 모아, 최근 누가 무엇을 냈는지 한 화면에서 보여 주는 서비스입니다.

**[서비스 보기](https://ai-news-board-azure.vercel.app/)** · [개발 사례](https://developer-portfolio-seven-blue.vercel.app/#project-ainews)

## 화면

- **첫 화면**: 최근 2주 공식 발표 가운데 모델 출시·가격·서비스 종료를 먼저 고른 주요 소식 카드(최대 5건). 회사마다 한 건씩 먼저 고르고, 두 회사의 공동 발표는 한 장으로 묶습니다. 주요 소식 최대 5건에 회사명·주제별 그림·짧은 제목을 표시합니다. 초당 36px로 왼쪽으로 이어서 흐르고, 마우스를 올리거나 화면을 벗어나면 일시 정지합니다. 직접 넘기거나 카드에 초점을 두면 자동 넘김이 꺼집니다. 모바일도 이전·다음·재생 버튼을 제공하며 동작 줄이기 설정에서는 자동 재생하지 않습니다. 상세 창을 닫으면 탭과 검색 조건을 유지합니다.
- **제품별 변화**: 최근 30일 변화를 변화 주제 → 핵심 변화 → 연관 변화 순으로 묶어 보여 줍니다.
- **업데이트**: 최근 7일 목록. 960px 이상은 오른쪽 상세 패널, 좁은 화면은 하단 상세 시트.
- **화면 모드**: 기기 설정을 따르고, 헤더 버튼으로 고른 라이트·다크는 기기에 저장합니다.

## 원칙

- **공식 출처만** 씁니다. 기사·커뮤니티 추측·SNS는 넣지 않습니다.
- **원문을 저장하지 않습니다.** 제목·날짜·링크·분류와 직접 쓴 한국어 한 줄 설명만 둡니다.
- **막아 둔 곳은 우회하지 않습니다.** 모든 출처는 robots.txt가 허용하는 경로이고, 봇을 막은 x.ai/news 대신 개발 문서 릴리스 노트를 씁니다.
- **한 출처가 실패해도 나머지는 그대로** 보여 줍니다. 응답은 왔는데 0건이면 페이지 구조가 바뀐 것으로 보고 실패로 처리합니다.

## 출처

| 회사 | 출처 | 방식 |
|---|---|---|
| OpenAI | openai.com/news/rss.xml | RSS (고객 사례 제외) |
| Anthropic | anthropic.com/news | 페이지 카드 (RSS 없음) |
| Google | Gemini · DeepMind 블로그 | RSS (월간 정리 글 제외) |
| xAI | docs.x.ai/docs/release-notes | 페이지 |
| DeepSeek | api-docs.deepseek.com/updates | 페이지 |

## 구조

```
scripts/collect.ts             출처 6곳을 읽어 public/data/*.json 갱신
src/lib/sources/*.ts           출처별 파서 (순수 함수, 예시 마크업으로 테스트)
src/lib/kind.ts                발표 종류 분류 (모델 출시 · 기능·API · 가격 · 정책·안전 · 연구 · 회사 소식)
src/lib/merge.ts               기존 목록과 합치기, 60일·400건 보관, 출처별 상태
src/lib/major-news.ts          첫 화면 주요 소식 선정, 공동 발표 묶기
src/lib/data.test.ts           저장된 데이터 파일 자체를 매번 검사
src/app/                       화면 (Next.js App Router)
.github/workflows/collect.yml  매일 아침 수집 → 검사 → 데이터만 커밋
```

## 보안

- 요청마다 CSP nonce를 발급합니다 (`src/proxy.ts`).
- 2026년 10월 Next.js 취약점과 관련된 이미지 최적화·`use cache`·Server Actions는 쓰지 않습니다.
- 의존성은 정확한 버전으로 고정하고, 배포 7일이 지난 버전만 CI에서 허용합니다.

## 실행

```bash
npm ci
npm run collect    # 출처를 읽어 데이터 갱신
npm test           # 파서·분류·합치기·화면 규칙·데이터 검사
npm run dev        # http://localhost:3000
```

Next.js 16 · React 19 · TypeScript · Vitest · GitHub Actions · Vercel
