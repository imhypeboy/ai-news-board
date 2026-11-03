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
    note: '개발자 프리뷰이며 접근 권한과 지역은 단계적으로 확대됩니다. 일반 사용자용 앱 설정 방법과 구분하세요.', reviewedAt: '2026-11-04', type: 'update'
  },
  'https://blog.google/innovation-and-ai/products/gemini-app/update-resume-with-gemini/': {
    titleKo: 'Gemini로 경력 메모를 이력서 문장으로 정리',
    summary: '기존 기능을 활용해 경력 설명을 다듬는 공식 활용 가이드입니다.',
    capability: '정리하지 않은 업무 경험을 목표 직무에 맞는 이력서 문장 초안으로 바꿀 수 있습니다.',
    steps: ['Gemini에 과거 역할과 수행한 업무를 설명합니다.', '목표 직무를 지정하고 성과 중심의 이력서 문장 작성을 요청합니다.', '세부 사실과 어조를 대화로 수정한 뒤 이력서에 반영합니다.'],
    note: '새 기능 출시가 아닌 활용 가이드입니다. 결과의 경력·성과 사실은 직접 검토하세요.', reviewedAt: '2026-11-04', type: 'guide'
  }
};
