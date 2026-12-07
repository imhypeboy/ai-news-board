export interface Guide { titleKo: string; summary: string; capability: string; steps: string[]; note: string; reviewedAt: string; type: 'update' | 'guide' }
/** 공식 발표를 직접 확인하고 작성한 편집 정보. 원문 전체를 저장하지 않는다. */
export const verifiedGuides: Record<string, Guide> = {
  'https://blog.google/innovation-and-ai/products/gemini-app/edit-files-directly/': {
    titleKo: 'Gemini 대화 안에서 파일 생성부터 편집까지',
    summary: '문서와 PDF 등을 대화 안에서 미리 보고 직접 수정할 수 있습니다.',
    capability: '파일을 따로 옮기지 않고 Gemini 안에서 생성·미리보기·수정을 이어갈 수 있습니다.',
    steps: ['Gemini에서 파일 생성을 요청하거나 자료를 올려 작성을 요청합니다.', '생성된 파일을 전체 화면으로 열어 직접 수정합니다.', '텍스트를 선택해 질문하거나 Gemini에 수정을 요청합니다.'],
    note: 'PDF는 웹·모바일, 나머지 지원 형식은 웹에서 이용할 수 있다는 공식 발표 기준입니다.', reviewedAt: '2026-11-04', type: 'update'
  },
  'https://blog.google/innovation-and-ai/technology/developers-tools/connected-apps-one-place/': {
    titleKo: 'Search와 Gemini의 앱 연동을 한곳에서 관리',
    summary: '개발자가 한 플랫폼에서 앱을 연결하고 테스트·제출할 수 있는 프리뷰입니다.',
    capability: '하나의 연동을 Search와 Gemini 양쪽에 제공하고 트래픽·지연·오류를 관찰할 수 있습니다.',
    steps: ['공식 발표에 연결된 개발자 문서에서 프리뷰 참여 조건을 확인합니다.', '클라우드 MCP 서버 또는 Android MCP와 AppFunctions API로 앱을 연동합니다.', 'Google Connected Console에서 등록·테스트·제출하고 공개할 제품을 선택합니다.'],
    note: '개발자 프리뷰이며 접근 권한과 지역은 단계적으로 확대됩니다. 일반 사용자용 앱 설정 방법과는 다릅니다.', reviewedAt: '2026-11-04', type: 'update'
  },
  'https://blog.google/innovation-and-ai/products/gemini-app/update-resume-with-gemini/': {
    titleKo: 'Gemini로 경력 메모를 이력서 문장으로 정리',
    summary: '기존 기능을 활용해 경력 설명을 다듬는 공식 활용 가이드입니다.',
    capability: '정리하지 않은 업무 경험을 목표 직무에 맞는 이력서 문장 초안으로 바꿀 수 있습니다.',
    steps: ['Gemini에 과거 역할과 수행한 업무를 설명합니다.', '목표 직무를 지정하고 성과 중심의 이력서 문장 작성을 요청합니다.', '세부 사실과 어조를 대화로 수정한 뒤 이력서에 반영합니다.'],
    note: '새 기능 출시가 아닌 활용 가이드입니다. 결과의 경력·성과 사실은 직접 검토해야 합니다.', reviewedAt: '2026-11-04', type: 'guide'
  },
  'https://openai.com/index/decisions-api': {
    titleKo: '답이 정해진 판단을 빠르게 처리하는 Decisions API',
    summary: '질문과 가능한 답, 판단 근거를 넘기면 정해진 범위 안에서 답을 고르는 API입니다.',
    capability: '분류·요청 분기·점수 매기기처럼 답의 범위가 정해진 판단을 앱 안에서 빠르게 처리할 수 있습니다.',
    steps: ['Decisions Playground에서 먼저 시험하거나 개발자 가이드의 전용 Decisions 엔드포인트를 사용합니다.', '질문과 가능한 답을 정의합니다. 답 형식은 참·거짓(predicate), 선택(choice), 점수(score) 중에서 고릅니다.', '답을 구분하는 데 필요한 맥락을 텍스트·이미지·JSON으로 함께 보냅니다.'],
    note: '미국·EU 지역 처리 옵션이 발표에 언급됐습니다. 요금 등급 조건은 발표에 적혀 있지 않으니 API 요금 페이지에서 확인해야 합니다.', reviewedAt: '2026-11-04', type: 'update'
  },
  'https://docs.x.ai/docs/release-notes#custom-moderation-controls': {
    titleKo: 'Grok API 요청마다 콘텐츠 기준을 직접 지정',
    summary: '요청에 guidelines 배열을 넣어 선정성·폭력·욕설 콘텐츠 처리 방식을 정할 수 있습니다.',
    capability: '서비스 성격에 맞게 Grok 응답의 콘텐츠 허용 범위를 요청 단위로 조절할 수 있습니다.',
    steps: ['Chat Completions 또는 Responses API 요청을 준비합니다.', '요청 본문에 guidelines 배열을 추가합니다.', 'nsfw·violence·profanity 범주별로 원하는 처리 방식을 지정합니다.'],
    note: '발표에 명시된 세 범주에만 적용됩니다. 값 형식은 xAI 공식 문서에서 확인할 수 있습니다.', reviewedAt: '2026-11-04', type: 'update'
  },
  'https://docs.x.ai/docs/release-notes#grok-voice-30-is-available': {
    titleKo: 'Grok Voice 3.0 음성 대화 모델 제공',
    summary: 'Speech to Speech API에서 새 음성 모델 grok-voice-3.0을 쓸 수 있습니다.',
    capability: '음성으로 묻고 음성으로 답하는 앱에서 새 음성 대화 모델을 사용할 수 있습니다.',
    steps: ['xAI의 Speech to Speech 문서를 엽니다.', '요청의 model 값을 grok-voice-3.0 또는 grok-voice-latest로 지정합니다.'],
    note: '2.0과 같은 가격이라는 공식 발표 기준입니다.', reviewedAt: '2026-11-04', type: 'update'
  },
  'https://docs.x.ai/docs/release-notes#grok-voice-20-deprecation': {
    titleKo: 'Grok Voice 2.0 사용 중단, 3.0으로 이전',
    summary: 'grok-voice-2.0이 사용 중단 예정으로 지정돼 새 모델로 바꾸도록 안내합니다.',
    capability: '기존 음성 앱을 같은 가격의 새 모델로 옮겨 계속 운영할 수 있습니다.',
    steps: ['코드에서 model 값이 grok-voice-2.0인 요청을 찾습니다.', 'model 값을 grok-voice-3.0 또는 grok-voice-latest로 바꿉니다.'],
    note: 'latest 별칭은 이후 새 모델로 바뀔 수 있습니다. 동작을 고정하려면 버전 이름을 써야 합니다.', reviewedAt: '2026-11-04', type: 'update'
  },
  'https://api-docs.deepseek.com/updates#deepseek-v41-flash-1017-update': {
    titleKo: 'DeepSeek Flash 모델 1017 버전으로 갱신',
    summary: '웹·앱과 API의 Flash 모델이 새 버전으로 바뀌었고 호출 방식과 가격은 그대로입니다.',
    capability: '코드를 바꾸지 않고 기존 deepseek-flash 호출로 새 버전을 사용할 수 있습니다.',
    steps: ['웹·앱 이용자는 별도 설정 없이 새 버전을 사용합니다.', 'API 이용자는 기존처럼 model 값을 deepseek-flash로 호출합니다.'],
    note: 'API 호출 방식과 가격은 변경되지 않았다는 공식 변경 기록 기준입니다.', reviewedAt: '2026-11-04', type: 'update'
  },
  'https://api-docs.deepseek.com/updates#opening-up-the-in-house-search-api': {
    titleKo: 'DeepSeek 자체 검색 엔진을 API로 공개',
    summary: 'DeepSeek 웹 검색에 쓰이는 자체 검색 엔진을 Search & Fetch API로 쓸 수 있습니다.',
    capability: '내 앱에서 웹 검색 결과와 페이지 내용을 가져와 답변에 활용할 수 있습니다.',
    steps: ['DeepSeek API 문서의 Search & Fetch 가이드를 엽니다.', '가이드에 안내된 요청 형식으로 검색 또는 페이지 가져오기를 호출합니다.'],
    note: '변경 기록에는 가격이 적혀 있지 않습니다. 이용 조건은 Search & Fetch 가이드에서 확인할 수 있습니다.', reviewedAt: '2026-11-04', type: 'update'
  },
};
