# Emil 스킬 적용 리뷰 — 2026-11-04

## 범위
B안 정보 구조 유지. emil-design-eng, apple-design, break-ui 원문을 읽고 적용했다. 전역 스킬 설치나 새 패키지 설치는 하지 않았다.

- https://github.com/emilkowalski/skills/blob/main/skills/emil-design-eng/SKILL.md
- https://github.com/emilkowalski/skills/blob/main/skills/apple-design/SKILL.md
- https://github.com/emilkowalski/skills/blob/main/skills/break-ui/SKILL.md

## Before / After

| Before | After | Why |
| --- | --- | --- |
| Arial 우선, 작은 px 글자, 제목의 강한 음수 자간 | 플랫폼 sans 우선, rem 글자, 본문 자간 완화, 제목 무게 조정 | 한국어 가독성과 사용자 글자 확대 대응 |
| 터치에도 hover 적용 | 정밀 포인터에서만 hover | 모바일에서 눌림 상태가 남는 문제 방지 |
| 선택 시 제목 좌우 패딩 변경 | 제목 위치 유지, 얇은 선택선 | 읽던 위치 유지 |
| 티커가 소식 1건에도 반복 | 한 건은 정지, 중복과 조작 버튼 생략 | 불필요한 움직임 제거 |
| 모바일에서 마우스 호버와 포커스를 같은 상태로 관리 | 포인터 종류/콘텐츠 초점/사용자 정지/탭 숨김 각각 관리 | 자동 재생과 사용자의 읽기 동작 충돌 완화 |
| 티커 클릭 후 DOM 초점은 티커에 남음 | 펼쳐진 제목으로 초점 이동, Escape로 접고 초점 유지 | 키보드 위치를 잃지 않음 |
| 필터 변경 후 effect로 목록을 다시 초기화 | 필터 이벤트에서 선택/페이지를 함께 초기화 | 상세 이동과 초기화 사이의 상태 경합 제거 |
| 좁은 화면에서 검색창 때문에 select 폭이 줄어듦 | 모바일 필터를 명시적인 두 줄 grid로 구성 | 기간/주제를 실제로 읽고 선택 가능 |
| 길고 붙어 있는 영어 제목이 상세를 밀어낼 가능성 | 최소 폭 0, 상세 줄바꿈, 제목/메타 상단 정렬 | 실제 최장 문자열 대응 |
| 배경 투명도 선호 대응 없음 | reduced transparency / high contrast CSS 추가 | 유리 효과보다 가독성 우선 |

## 데이터 표면과 스트레스 조건

| 필드 | 소스 / 한계 | 검증 조건 |
| --- | --- | --- |
| 제목 / 한국어 요약 | Item.title / summary, 각 최대 300자 (data.test.ts) | 긴 한국어, 붙어 있는 API 식별자, null 요약 |
| 등록된 요약 | briefs.json, 최대 220자 | 실제 한국어 검색 / 두 줄 미리보기 / 상세 전체 표시 |
| 회사 / 주제 | 5개 / 6개 enum | 모든 값, 긴 한국어 주제 |
| 발표일 | YYYY-MM-DD | 날짜 열 정렬, 전체 날짜 title 속성 |
| 원문 URL | https, 화면에는 출처 이름 표시 | example.com 테스트 링크, 원문 링크 줄바꿈 |
| 목록 | 수집 저장 상한 400건 | 0건 / 1건 / 12건 / 상한 초과 여유 검사 1,000건 |
| 출처 상태 | SourceStatus, 실패/성공/오래된 상태 | 기존 collection-health 테스트 4개 유지 |
| 사용법 | 검증한 가이드만 | 실제 이력서 가이드, 가이드 없는 발표 |

개발 전용 경로: `/dev-preview?data=worst`. demo / worst / empty / one / many 토글과 글자 200% 토글을 제공한다. 실제 Board에 fixture props를 넣으며 운영 데이터 파일은 수정하지 않는다. production에서는 notFound()로 차단한다.

## 검증
- 320px, 390px, 2560px 및 root 글자 200%에서 가로 넘침 없음.
- 긴 영문 식별자의 전체 상세 표시, 빈 목록 복구, 1건 티커 정지/복제 없음/버튼 없음 확인.
- 1,000건 입력에서도 최초 8건, 더 보기 후 16건만 렌더링.
- 한국어 검색 '이력서' 1건, 검증된 사용법 표시, Escape 닫기와 제목 초점 복귀.
- 타입 검사, 기존 Vitest 51개, Next.js 빌드 통과.
- 화면 너비 변경은 데스크톱 브라우저 시뮬레이션이다. 실제 휴대폰 터치/VoiceOver 및 OS의 reduced motion / transparency 설정 전환은 별도 실기 검증이 남아 있다. 대응 코드와 CSS는 검토했다.

## 유지할 결정
- 목록/검색/기업별 흐름을 먼저 보여 준다. 카드 진입 애니메이션, 스프링, 3D 장식은 추가하지 않는다.
- CSS의 짧은 눌림 피드백만 사용한다. 키보드 입력과 reduced motion에서는 변형 효과를 생략한다.
- 한국어 요약 자동 생성과 기술 변화의 의미 분류는 이번 시각·조작 개선과 별도 작업이다.

추가 확인: production 모드의 /dev-preview 는 404. 모바일 자동 티커의 Google→OpenAI 교체를 실제 DOM에서 확인.

