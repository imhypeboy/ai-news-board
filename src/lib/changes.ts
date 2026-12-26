import type { Item } from './types.ts';

export interface ChangeDetail {
  product: string;
  productId: string;
  label: string;
  changed: string;
  audience: string;
  where: string;
  condition: string;
  status: 'available'|'preview'|'limited'|'deprecated';
  sourceUrl: string;
  reviewedAt: string;
  previousId?: string;
  order?: number;
}

/** Editorial facts checked against the linked official announcement. No inferred benchmark scores. */
export const changes:Record<string,ChangeDetail> = {
  'google-edit-files-directly': {
    product:'Gemini 앱',productId:'gemini-app',label:'파일 직접 편집',
    changed:'대화에서 만든 문서·PDF 등을 미리 보고 직접 수정할 수 있습니다.',
    audience:'Gemini 앱 이용자',where:'Gemini 웹·모바일',
    condition:'PDF 편집은 웹·모바일, 문서·시트·슬라이드·코드 등 나머지 형식은 웹에서 지원합니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/products/gemini-app/edit-files-directly/',reviewedAt:'2026-11-04'
  },
  'google-immersive-explorations-student-hub': {
    product:'Gemini 앱',productId:'gemini-app',label:'몰입형 학습 탐색',
    changed:'시각 자료를 층별로 탐색하는 학습 라이브러리가 추가됐습니다.',
    audience:'Gemini 이용자',where:'Gemini student hub의 Try immersive explorations',
    condition:'한국어를 포함한 미지원 언어에서는 영어로 제공됩니다. 대화 내 접근과 음성 해설은 발표 당시 예정 기능입니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/products/gemini-app/immersive-explorations-student-hub/',reviewedAt:'2026-11-04'
  },
  'google-connected-apps-one-place': {
    product:'Connected Apps',productId:'google-connected-apps',label:'연동 플랫폼 프리뷰',
    changed:'Search와 Gemini용 앱을 한곳에서 등록·테스트·제출할 수 있게 됩니다.',
    audience:'앱 개발자',where:'Google Connected Console',
    condition:'개발자 프리뷰입니다. 참여 개발자와 시장은 단계적으로 확대됩니다.',
    status:'preview',sourceUrl:'https://blog.google/innovation-and-ai/technology/developers-tools/connected-apps-one-place/',reviewedAt:'2026-11-04'
  },
  'google-introducing-gemini-4-argon': {
    product:'Gemini 모델',productId:'gemini-models',label:'Argon 모델 공개',
    changed:'복잡한 코딩·분석 등 여러 단계의 작업을 위한 Gemini 4 Argon을 공개했습니다.',
    audience:'개발자·기업·Gemini 구독 이용자',where:'Gemini API·AI Studio·Gemini 앱 등',
    condition:'제품마다 구독과 접근 조건이 다릅니다. API와 앱의 제공 조건을 구분해야 합니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/',reviewedAt:'2026-11-04',order:0
  },
  'google-build-with-gemini-4-argon': {
    product:'Gemini 모델',productId:'gemini-models',label:'Argon 개발자 제공',
    changed:'개발자가 Gemini 4 Argon을 앱과 개발 도구에서 사용할 수 있습니다.',
    audience:'Gemini API 유료 등급 개발자·Google AI Ultra 이용자',where:'Google AI Studio·Android Studio·Antigravity',
    condition:'API는 유료 등급으로 제공됩니다. 도구별 구독 조건이 적용됩니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/technology/developers-tools/build-with-gemini-4-argon/',reviewedAt:'2026-11-04',previousId:'google-introducing-gemini-4-argon',order:1
  },
  'google-gemini-4-argon-availability': {
    product:'Gemini 모델',productId:'gemini-models',label:'Argon 앱 제공',
    changed:'Gemini 앱에서 Argon을 선택하고 작업을 맡길 수 있습니다.',
    audience:'Google AI Pro·Ultra 구독자',where:'Gemini 앱',
    condition:'Argon 및 작업 기능은 발표에 명시된 구독자를 대상으로 합니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/products/gemini-app/gemini-4-argon-availability/',reviewedAt:'2026-11-04',previousId:'google-introducing-gemini-4-argon',order:2
  },
  'google-introducing-gemini-4-carbon': {
    product:'Gemini 모델',productId:'gemini-models',label:'Carbon 제한 공개',
    changed:'Argon을 바탕으로 코딩·보안 작업을 강화한 Carbon을 공개했습니다.',
    audience:'선별된 사이버 방어 전문가·신뢰할 수 있는 파트너',where:'Google Fairwind Program을 통한 단계적 접근',
    condition:'일반 개발자·기업·소비자에게 전면 제공되는 상태로 발표되지 않았습니다.',
    status:'limited',sourceUrl:'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/',reviewedAt:'2026-11-04',previousId:'google-introducing-gemini-4-argon'
  },
  'google-gemini-4-carbon-now-available': {
    product:'Gemini 모델',productId:'gemini-models',label:'Carbon 정식 제공',
    changed:'제한 공개였던 Gemini 4 Carbon을 개발자·기업·일반 이용자에게 제공합니다.',
    audience:'유료 API 개발자·기업, Google AI Ultra 구독자',where:'Gemini API(Google AI Studio)·Gemini for business·Antigravity·Gemini 앱·검색 AI 모드',
    condition:'API 소개 가격은 Argon과 같은 입력 100만 토큰당 $2, 출력 $10입니다. 앱·Antigravity·AI 모드는 Ultra 구독자에게 순차 제공됩니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/',reviewedAt:'2026-11-12',previousId:'google-introducing-gemini-4-carbon'
  },
  'google-gemini-intelligence-november-features-devices': {
    product:'Gemini Intelligence',productId:'gemini-intelligence',label:'지원 기기 확대',
    changed:'Pixel 10 시리즈와 motorola signature 27로 지원 기기를 넓히고 위젯 만들기 등 새 기능을 추가했습니다.',
    audience:'Gemini Intelligence 지원 Android 기기 이용자',where:'Android 기기(이번 Pixel Drop 포함)',
    condition:'motorola signature 27은 미국에서 11월 19일 사전 주문을 시작합니다. Create My Widget은 몇 주에 걸쳐 순차 제공됩니다.',
    status:'available',sourceUrl:'https://blog.google/products-and-platforms/platforms/android/gemini-intelligence-november-features-devices/',reviewedAt:'2026-11-12'
  },
  'google-introducing-gemini-omni-1-2-flash': {
    product:'Gemini Omni',productId:'gemini-omni',label:'Omni 1.2 Flash 출시',
    changed:'최대 15초 영상 생성과 대화형 이어 편집을 지원하는 Omni 1.2 Flash를 정식 제공합니다.',
    audience:'영상 생성 기능을 쓰는 개발자·기업',where:'Gemini API·Gemini for business',
    condition:'720p 영상 기준 초당 $0.07로, Omni 1.1보다 30% 낮습니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/',reviewedAt:'2026-11-12'
  },
  'openai-introducing-businesses-chatgpt': {
    product:'ChatGPT 비즈니스',productId:'chatgpt-businesses',label:'비즈니스 등록 베타',
    changed:'기업이 ChatGPT에서 자기 비즈니스를 등록·관리하고 언급·클릭 통계를 볼 수 있습니다.',
    audience:'ChatGPT 제공 지역의 기업',where:'Business Hub',
    condition:'베타입니다. Business Agent는 미국의 자격을 갖춘 전자상거래·온라인 서비스 기업부터 제공됩니다.',
    status:'preview',sourceUrl:'https://openai.com/index/introducing-businesses-chatgpt/',reviewedAt:'2026-11-12'
  },
  'openai-chatgpt-enterprise-aws-marketplace': {
    product:'ChatGPT Enterprise',productId:'chatgpt-enterprise',label:'AWS Marketplace 구매',
    changed:'AWS Marketplace에서 ChatGPT Enterprise를 구매·관리할 수 있습니다.',
    audience:'AWS로 소프트웨어를 구매하는 기업',where:'AWS Marketplace',
    condition:'기존 AWS 결제로 청구됩니다. 자격 요건은 OpenAI 또는 AWS 담당팀에 확인해야 합니다.',
    status:'available',sourceUrl:'https://openai.com/index/chatgpt-enterprise-aws-marketplace/',reviewedAt:'2026-11-12'
  },
  'openai-daybreak-red-aws-govcloud': {
    product:'Daybreak Red',productId:'daybreak-red',label:'AWS GovCloud 제공',
    changed:'승인된 고객이 AWS GovCloud(US-East)에서 GPT-5.6 Cyber를 쓸 수 있습니다.',
    audience:'승인된 정부 기관 보안팀',where:'AWS GovCloud(US-East)의 Amazon Bedrock',
    condition:'OpenAI의 Daybreak Red 승인과 AWS 프로비저닝이 모두 필요합니다.',
    status:'limited',sourceUrl:'https://openai.com/index/daybreak-red-aws-govcloud/',reviewedAt:'2026-11-12'
  },
  'openai-introducing-gpt-6-cyber': {
    product:'Daybreak Red',productId:'daybreak-red',label:'GPT-6 Cyber 공개',
    changed:'취약점 발견·검증 성능을 높인 보안 특화 모델 GPT-6 Cyber를 공개했습니다.',
    audience:'승인된 일부 Daybreak Red 고객',where:'OpenAI API·Codex',
    condition:'처음에는 일부 고객에게만 제공되며, 모든 Daybreak Red 고객으로 단계적으로 확대할 예정입니다.',
    status:'limited',sourceUrl:'https://openai.com/index/introducing-gpt-6-cyber/',reviewedAt:'2026-11-12',previousId:'openai-daybreak-red-aws-govcloud'
  },
  'openai-introducing-images-2-6': {
    product:'OpenAI 이미지',productId:'openai-images',label:'Images 2.6 출시',
    changed:'생성 속도를 50% 높이고 GIF 움직임을 더한 Images 2.6을 출시했습니다.',
    audience:'ChatGPT·Codex 구독자와 API 개발자',where:'ChatGPT·Codex(데스크톱·모바일·웹)·API의 GPT-Image-2.6 Flare·Sunburst',
    condition:'ChatGPT·Codex는 모든 구독 요금제에서 제공됩니다. API는 별도 가격이 적용됩니다.',
    status:'available',sourceUrl:'https://openai.com/index/introducing-images-2-6/',reviewedAt:'2026-11-12'
  },
  'xai-grok-imagine-image-quality-retired': {
    product:'Grok Imagine',productId:'grok-imagine',label:'이미지 모델 자동 전환',
    changed:'grok-imagine-image-quality·pro 요청을 grok-imagine-image-2.0-low가 처리합니다.',
    audience:'grok-imagine-image-quality·pro를 쓰던 API 개발자',where:'xAI 이미지 생성 API',
    condition:'요청을 바꿀 필요는 없으며, 더 낮은 이미지당 가격이 적용됩니다.',
    status:'available',sourceUrl:'https://docs.x.ai/developers/release-notes#grok-imagine-image-quality-retired',reviewedAt:'2026-11-12'
  },
  'google-google-wallet-gemini-app': {
    product:'Gemini 앱',productId:'gemini-app',label:'Google Wallet 연결',
    changed:'Google Wallet을 연결해 지출 내역을 반영한 개인 금융 답변을 받을 수 있습니다.',
    audience:'미국 Gemini 앱 이용자',where:'Gemini 앱',
    condition:'발표 당시 미국의 모든 Gemini 앱 이용자에게 제공을 시작했습니다. 금융 계정 연결은 선택 사항입니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/products/gemini-app/google-wallet-gemini-app/',reviewedAt:'2026-11-27'
  },
  'google-introducing-gemini-4-hydrogen': {
    product:'Gemini 모델',productId:'gemini-models',label:'Hydrogen 공개',
    changed:'일상 코딩과 에이전트 작업을 빠르게 처리하는 Gemini 4 Hydrogen을 공개했습니다.',
    audience:'개발자·기업·Gemini 앱 이용자',where:'Google AI Studio·Gemini API·Gemini for business·Gemini 앱·Google 검색·Antigravity',
    condition:'Antigravity는 유료 Google AI Pro·Ultra 구독자 대상입니다. 입력 100만 토큰당 1.5달러, 출력 7.5달러로 컨텍스트 전체에 같은 가격입니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/',reviewedAt:'2026-11-26',order:0
  },
  'google-build-with-gemini-4-hydrogen': {
    product:'Gemini 모델',productId:'gemini-models',label:'Hydrogen 개발자 제공',
    changed:'개발자가 Gemini 4 Hydrogen으로 저장소 코딩·디버깅과 에이전트 작업을 만들 수 있습니다.',
    audience:'개발자·기업·Google AI Pro/Ultra 구독자',where:'Google AI Studio·Android Studio·Gemini for business·Antigravity',
    condition:'Antigravity는 유료 Google AI Pro·Ultra 구독자 대상입니다. 모델 상세는 Gemini API What’s New 안내를 따릅니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/technology/developers-tools/build-with-gemini-4-hydrogen/',reviewedAt:'2026-11-26',order:1
  },
  'google-gemini-4-hydrogen-search-upgrade': {
    product:'Google 검색',productId:'google-search',label:'Hydrogen 검색 적용',
    changed:'Google 검색에 Gemini 4 Hydrogen을 적용해 복합 질문에 표와 이미지가 포함된 답을 보여 줍니다.',
    audience:'Google 검색 이용자',where:'Google 검색',
    condition:'발표문은 전 세계 적용을 밝혔으며, 구체적 지역·언어 조건은 명시하지 않았습니다.',
    status:'available',sourceUrl:'https://blog.google/products-and-platforms/products/search/gemini-4-hydrogen-search-upgrade/',reviewedAt:'2026-11-24'
  },
  'deepseek-2026-11-13-releasing-the-full-suite-of-application-apis': {
    product:'DeepSeek 애플리케이션 API',productId:'deepseek-application-apis',label:'앱 기능 API 공개',
    changed:'웹 검색·파일 입력·URL 읽기·모델 안전 점검 같은 DeepSeek 앱 기능을 API 매개변수로 쓸 수 있게 됐습니다.',
    audience:'API 개발자',where:'deepseek-flash의 Messages·Responses·Chat Completions API',
    condition:'기존 API에서 해당 매개변수를 켜면 쓸 수 있습니다. 대중 서비스는 콘텐츠 안전 심사 등 의무를 이행해야 하며 가격은 Models & Pricing을 확인해야 합니다.',
    status:'available',sourceUrl:'https://api-docs.deepseek.com/updates#releasing-the-full-suite-of-application-apis',reviewedAt:'2026-11-26'
  },
  'google-regional-voices': {
    product:'Gemini 앱',productId:'gemini-app',label:'지역 음성 66종',
    changed:'Gemini 앱에 지역 억양을 반영한 66개 음성이 추가됐습니다.',
    audience:'Gemini 앱 이용자',where:'Gemini 앱(Android·iOS)',
    condition:'한국어를 포함한 여러 언어에서 선택할 수 있습니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/products/gemini-app/regional-voices/',reviewedAt:'2026-11-24'
  },
  'google-tasks-in-gemini-free-new-features': {
    product:'Gemini 앱',productId:'gemini-app',label:'Tasks 무료 제공',
    changed:'Gemini의 Tasks를 무료로 제공하고, 일정 예약·청구서·장보기 같은 고급 기능을 추가합니다.',
    audience:'Gemini 앱 이용자',where:'Gemini 앱 작업 모드·문자·gemini@google.com 메일 전달',
    condition:'미국·일본·한국·캐나다·호주·인도에서 무료입니다. 고급 기능은 미국부터 제공합니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/products/gemini-app/tasks-in-gemini-free-new-features/',reviewedAt:'2026-11-19'
  },
  'google-introducing-gemini-4-neon': {
    product:'Gemini 모델',productId:'gemini-models',label:'Neon 공개',
    changed:'소프트웨어 개발·업무·과학 작업을 빠르게 끝내는 Gemini 4 Neon을 공개했습니다.',
    audience:'개발자·기업·Google AI Pro/Ultra 구독자',where:'Gemini API(Google AI Studio)·Gemini for business·Antigravity·Gemini 앱',
    condition:'Antigravity와 Gemini 앱은 유료 Pro·Ultra 구독자 대상입니다. 입력 100만 토큰당 3달러, 출력 15달러이며 컨텍스트는 100만 토큰입니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/',reviewedAt:'2026-11-26',order:3
  },
  'google-gemini-lower-memory-devices': {
    product:'Gemini 앱',productId:'gemini-app',label:'저사양 Android 지원',
    changed:'메모리가 적은 Android(Go 에디션) 기기에서도 Gemini 앱을 쓸 수 있습니다.',
    audience:'지원되는 Android(Go 에디션) 기기 이용자',where:'Gemini 앱(Google Play)',
    condition:'지원 기기에서만 쓸 수 있고, 일부 기기에는 앞으로 사전 설치됩니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/products/gemini-app/gemini-lower-memory-devices/',reviewedAt:'2026-11-24'
  },
  'openai-introducing-chatgpt-wallet': {
    product:'ChatGPT Wallet',productId:'chatgpt-wallet',label:'ChatGPT Wallet 출시',
    changed:'에이전트가 실제 카드 정보 없이 결제하고 구매마다 보안 확인을 거치는 지갑을 공개했습니다.',
    audience:'ChatGPT Pro 구독자',where:'ChatGPT',
    condition:'처음에는 미국의 18세 이상 Pro 구독자가 미국 발급 카드로 쓸 수 있고, 이후 확대할 계획입니다.',
    status:'limited',sourceUrl:'https://openai.com/index/introducing-chatgpt-wallet',reviewedAt:'2026-11-26'
  },
  'xai-grok-build-01-end-of-life': {
    product:'Grok Build',productId:'grok-build',label:'build-0.1 서비스 종료',
    changed:'grok-build-0.1이 2026년 11월 19일 서비스를 종료해 API에서 더 이상 제공되지 않습니다.',
    audience:'xAI API 개발자',where:'xAI API',
    condition:'2026-11-19부터 grok-build-0.1은 제공되지 않습니다.',
    status:'deprecated',sourceUrl:'https://docs.x.ai/docs/release-notes#grok-build-01-end-of-life',reviewedAt:'2026-11-27'
  },
  'google-genie-4-in-gemini-api': {
    product:'Genie',productId:'genie',label:'Genie 4 API 제공',
    changed:'Genie 4를 Gemini API(Interactions API)와 Google AI Studio에서 쓸 수 있습니다.',
    audience:'개발자',where:'Gemini API(Interactions API)·Google AI Studio',
    condition:'가격과 이용 방법은 Gemini API 문서에서 확인해야 합니다. 모든 출력에 SynthID 워터마크가 포함됩니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/technology/developers-tools/genie-4-in-gemini-api/',reviewedAt:'2026-11-27',order:1
  },
  'google-computer-use-mac': {
    product:'Gemini 앱',productId:'gemini-app',label:'Mac 컴퓨터 사용',
    changed:'Mac용 Gemini 앱이 로컬 파일·데스크톱 앱·웹의 반복 작업을 별도 창에서 대신 처리합니다.',
    audience:'Google AI Plus·Pro·Ultra 이용자',where:'Mac용 Gemini 앱(gemini.google/mac)',
    condition:'18세 이상 개인 Google 계정에서 제공합니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/products/gemini-app/computer-use-mac/',reviewedAt:'2026-11-26'
  },
  'google-connected-apps-holiday-errands': {
    product:'Connected Apps',productId:'google-connected-apps',label:'연말 연동 앱 추가',
    changed:'Search와 Gemini 앱에 식료품·금융·세금 관련 연동 앱이 추가됐습니다.',
    audience:'미국 이용자',where:'Google 검색·Gemini 앱',
    condition:'미국에서 제공하며 Angi·Thumbtack 연결은 몇 주 안에 추가될 예정입니다.',
    status:'available',sourceUrl:'https://blog.google/products-and-platforms/products/search/connected-apps-holiday-errands/',reviewedAt:'2026-11-24'
  },
  'openai-introducing-gpt-6-2-astra-sol': {
    product:'GPT-6.2',productId:'gpt-6-2',label:'Astra·Sol 출시',
    changed:'어려운 프로젝트용 GPT-6.2 Astra와 일상 업무용 GPT-6.2 Sol을 출시했습니다.',
    audience:'ChatGPT Plus·Pro·Enterprise·Edu 이용자와 API 개발자',where:'ChatGPT Work·Codex·OpenAI API(gpt-6.2-astra, gpt-6.2-sol)',
    condition:'Enterprise·Edu는 워크스페이스 관리자가 켜야 합니다. API 가격은 Astra가 입력 100만 토큰당 $8·출력 $40, Sol이 입력 $2·출력 $10입니다.',
    status:'available',sourceUrl:'https://openai.com/index/introducing-gpt-6-2-astra-sol',reviewedAt:'2026-11-25'
  },
  'google-google-search-personal-intelligence-apps': {
    product:'Google 검색',productId:'google-search',label:'Wallet 개인 맞춤 연결',
    changed:'검색 AI 모드의 Personal Intelligence에 Google Wallet을 연결해 지출 정보를 바탕으로 답을 받을 수 있습니다.',
    audience:'개인 맞춤 연결에 동의한 Google 검색 이용자',where:'Google 검색 AI 모드·AI 개요',
    condition:'Wallet 연결은 순차 제공되고, Drive와 Gemini 앱 연결은 몇 주 안에 추가됩니다. 검색 설정에서 언제든 끌 수 있습니다.',
    status:'available',sourceUrl:'https://blog.google/products-and-platforms/products/search/google-search-personal-intelligence-apps/',reviewedAt:'2026-11-28'
  },
  'google-genie-4-now-available-project-genie': {
    product:'Genie',productId:'genie',label:'Project Genie에 Genie 4',
    changed:'Project Genie에서 Genie 4로 실시간 편집과 오디오가 있는 상호작용 세계를 만들 수 있습니다.',
    audience:'Google AI Ultra 구독자',where:'Project Genie 웹사이트',
    condition:'자격을 갖춘 Ultra 구독자에게 순차 제공됩니다. Google AI Pro 이용자는 대기 명단에 등록할 수 있습니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/models-and-research/google-deepmind/genie-4-now-available-project-genie/',reviewedAt:'2026-11-28',order:0
  },
  'openai-introducing-chatgpt-for-sales': {
    product:'ChatGPT 영업용',productId:'chatgpt-for-sales',label:'영업 플러그인 출시',
    changed:'영업 플러그인과 30개 이상의 파트너 플러그인으로 고객 조사·통화 준비·후속 조치를 ChatGPT에서 할 수 있습니다.',
    audience:'영업팀 (ChatGPT Business·Enterprise 워크스페이스 포함)',where:'ChatGPT 플러그인',
    condition:'플러그인과 기능 제공 여부는 요금제·지역·워크스페이스 설정에 따라 다릅니다. Business·Enterprise는 관리자가 관리자 콘솔에서 허용해야 합니다.',
    status:'available',sourceUrl:'https://openai.com/index/introducing-chatgpt-for-sales/',reviewedAt:'2026-11-28'
  },
  'openai-more-ways-to-move-care-forward-with-chatgpt-for-healthcare': {
    product:'ChatGPT 의료',productId:'chatgpt-healthcare',label:'의료 컴퓨터 사용 에이전트',
    changed:'의료 소프트웨어를 직접 조작하는 컴퓨터 사용 에이전트와 개선된 임상 검색, 20개 이상의 의료 플러그인을 추가했습니다.',
    audience:'의료 서비스용 ChatGPT 고객·인증된 미국 의료진·헬스케어 API 개발자',where:'ChatGPT Work·Codex·OpenAI 헬스케어 API',
    condition:'워크스페이스 설정에 따라 제공되며 새 의료 플러그인은 관리자가 켜야 합니다. 의료진용 ChatGPT는 미국의 인증된 의료진에게 무료입니다.',
    status:'available',sourceUrl:'https://openai.com/index/more-ways-to-move-care-forward-with-chatgpt-for-healthcare/',reviewedAt:'2026-11-28'
  },
  'openai-introducing-shirudo': {
    product:'Shirudo',productId:'shirudo',label:'오픈소스 공개',
    changed:'패치를 배포하는 동안 실행 중인 Linux 시스템을 재시작 없이 보호하는 오픈소스 런타임을 Cisco와 공개했습니다.',
    audience:'Linux 인프라 운영자·보안 연구자',where:'GitHub 공개 저장소',
    condition:'오픈소스로 공개돼 누구나 쓰고 기여할 수 있습니다. 패치를 대신하지 않고 배포 전까지 서비스를 보호하는 용도입니다.',
    status:'available',sourceUrl:'https://openai.com/index/introducing-shirudo/',reviewedAt:'2026-11-28'
  },
  'openai-expanding-our-salesforce-partnership': {
    product:'Salesforce 플러그인',productId:'chatgpt-salesforce-plugin',label:'Salesforce 플러그인 베타',
    changed:'ChatGPT에서 Sales·Marketing·Revenue Cloud 정보로 일하고 dots에 이어지는 업무를 맡길 수 있는 강화된 Salesforce 플러그인을 베타로 공개했습니다.',
    audience:'Salesforce를 쓰는 영업·마케팅·매출 운영팀',where:'ChatGPT·dots·Slack',
    condition:'ChatGPT Business·Enterprise 관리자가 관리 콘솔의 Plugins에서 켜야 합니다. 플러그인과 dots 이용 범위는 요금제와 워크스페이스 설정에 따라 다릅니다.',
    status:'preview',sourceUrl:'https://openai.com/index/expanding-our-salesforce-partnership/',reviewedAt:'2026-12-07'
  },
  'openai-openai-aws-reinvent-2026': {
    product:'Daybreak Red',productId:'daybreak-red',label:'Amazon Bedrock 제공',
    changed:'자격을 갖춘 AWS 고객이 Amazon Bedrock에서 Daybreak Red로 GPT-6 Cyber를, Daybreak Blue로 GPT-6 Sol·Luna를 쓸 수 있습니다. Bedrock Managed Agents for OpenAI도 공개 프리뷰로 나왔습니다.',
    audience:'자격을 갖춘 AWS 고객의 보안·개발팀',where:'Amazon Bedrock·AWS AI Factories(온프레미스)',
    condition:'자격 요건 확인이 필요합니다. 필수 서비스 산업 고객은 2027-03-31까지 쓸 수 있는 크레딧 5만 달러를 받을 수 있고, GPT-6.2 Cyber는 곧 제공됩니다.',
    status:'limited',sourceUrl:'https://openai.com/index/openai-aws-reinvent-2026/',reviewedAt:'2026-12-07',previousId:'openai-introducing-gpt-6-cyber'
  },
  'openai-expanding-ai-access-california-government': {
    product:'ChatGPT Enterprise',productId:'chatgpt-enterprise',label:'캘리포니아 공공기관 제공',
    changed:'캘리포니아 주·지방정부 기관이 주 전체 협약으로 ChatGPT Enterprise를 쓸 수 있습니다.',
    audience:'자격을 갖춘 캘리포니아 주·지방정부 기관',where:'ChatGPT Enterprise',
    condition:'최소 사용자 수·지출 약정 없이 사용자당 월 요금이 면제되고 사용량 요금은 50% 할인됩니다. 견적 요청과 양식 20A 제출이 필요합니다.',
    status:'available',sourceUrl:'https://openai.com/index/expanding-ai-access-california-government/',reviewedAt:'2026-12-07',previousId:'openai-chatgpt-enterprise-aws-marketplace'
  },
  'anthropic-claude-fable-and-mythos-5-1': {
    product:'Claude Fable·Mythos',productId:'claude-fable',label:'Fable 5.1 출시',
    changed:'Fable 5.1을 정식 제공하고, 같은 모델인 Mythos 5.1은 신뢰 접근 프로그램으로만 제공합니다.',
    audience:'Claude 이용자와 API 개발자 (Mythos는 심사를 거친 보안·생명과학 기관)',where:'Claude API(claude-fable-5-1)·AWS·Google Cloud·Microsoft Azure',
    condition:'입력 100만 토큰당 $10, 출력 $50이며 캐시 읽기는 75% 낮은 $0.25입니다. Mythos 5.1은 발표 당시 일부 미국 기관에만 제공됩니다.',
    status:'available',sourceUrl:'https://www.anthropic.com/claude-fable-and-mythos-5-1',reviewedAt:'2026-11-12'
  },
  'anthropic-claude-fable-and-mythos-5-2': {
    product:'Claude Fable·Mythos',productId:'claude-fable',label:'Fable 5.2 출시',
    changed:'코딩·추론·시각 성능을 높이고 가격을 낮춘 Claude Fable 5.2와 Mythos 5.2를 출시했습니다.',
    audience:'Claude 유료 구독자와 API 개발자 (Mythos는 검증 프로그램 승인 기관)',where:'Claude 앱·Claude Platform(claude-fable-5-2)·AWS·Google Cloud·Microsoft Azure',
    condition:'API는 입력 100만 토큰당 $8, 출력 $40으로 5.1보다 낮습니다. Mythos 5.2는 사이버 보안·생명과학 검증 프로그램 승인 후 이용할 수 있습니다.',
    status:'available',sourceUrl:'https://www.anthropic.com/claude-fable-and-mythos-5-2',reviewedAt:'2026-11-12',previousId:'anthropic-claude-fable-and-mythos-5-1'
  },
  'google-gemini-on-apple-carplay': {
    product:'Gemini 앱',productId:'gemini-app',label:'Apple CarPlay 지원',
    changed:'iPhone의 Gemini Live를 Apple CarPlay 화면에서 음성으로 쓸 수 있습니다.',
    audience:'iOS Gemini 앱 이용자',where:'Apple CarPlay의 Gemini 앱',
    condition:'전 세계에 순차 제공되며 Gemini Live 지원 언어에서 쓸 수 있습니다. 데일리 브리핑 등 일부 개인화 기능은 만 18세 미만·EEA·나이지리아에서 제공되지 않습니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/products/gemini-app/gemini-on-apple-carplay/',reviewedAt:'2026-11-12'
  },
  'anthropic-expanding-partnership-gsa': {
    product:'Claude 공공 부문',productId:'claude-government',label:'정부 기관 40% 할인',
    changed:'미국 정부 기관이 Claude Enterprise·Claude for Government·Claude API를 40% 할인가로 구매할 수 있습니다.',
    audience:'미국 연방·주·지방·부족·준주 정부 기관',where:'GSA 다중 계약(Multiple Award Schedule)·Anthropic 직접 구매',
    condition:'최소 지출 약정은 없습니다. 클라우드 제공사를 통한 구매에는 앞으로 몇 달 안에 적용됩니다.',
    status:'available',sourceUrl:'https://www.anthropic.com/news/expanding-partnership-gsa',reviewedAt:'2026-11-12'
  },
  'anthropic-donating-agent-skills-to-the-agentic-ai-foundation': {
    product:'Agent Skills',productId:'agent-skills',label:'AAIF로 표준 이관',
    changed:'Agent Skills 표준을 Linux Foundation 산하 Agentic AI Foundation에 기증했습니다.',
    audience:'스킬을 만들거나 쓰는 에이전트 개발자',where:'agentskills.io 명세·GitHub 조직',
    condition:'AAIF에 가입하지 않아도 표준을 그대로 쓰고 기여할 수 있습니다.',
    status:'available',sourceUrl:'https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation',reviewedAt:'2026-11-12'
  },
  'openai-introducing-gpt-6-1-terra': {
    product:'GPT-6.1 Terra',productId:'gpt-terra',label:'Terra 모델 출시',
    changed:'시각적 추론과 컴퓨터 조작을 결합한 GPT-6.1 Terra를 출시했습니다.',
    audience:'ChatGPT Plus·Pro·Enterprise·Edu 이용자와 API 개발자',where:'ChatGPT Work·Codex·OpenAI API',
    condition:'API에서는 gpt-6.1-terra를 사용하며 API 요금이 별도로 적용됩니다.',
    status:'available',sourceUrl:'https://openai.com/index/introducing-gpt-6-1-terra/',reviewedAt:'2026-11-04'
  },
  'openai-decisions-api': {
    product:'Decisions API',productId:'decisions-api',label:'판단 API 정식 제공',
    changed:'분류·요청 분기처럼 답의 범위가 정해진 판단을 위한 API가 정식 제공됩니다.',
    audience:'애플리케이션·에이전트 개발자',where:'OpenAI Decisions API',
    condition:'API 이용과 과금 조건이 적용됩니다. 자유로운 장문 생성과 다른 용도의 API입니다.',
    status:'available',sourceUrl:'https://openai.com/index/decisions-api/',reviewedAt:'2026-11-04'
  },
  'xai-custom-moderation-controls': {
    product:'Grok 텍스트 API',productId:'grok-text-api',label:'콘텐츠 기준 설정',
    changed:'요청에 콘텐츠 가이드라인을 지정할 수 있습니다.',
    audience:'xAI 텍스트 API 개발자',where:'Chat Completions·Responses API의 guidelines 필드',
    condition:'발표에 명시된 nsfw·violence·profanity 범주에 적용됩니다.',
    status:'available',sourceUrl:'https://docs.x.ai/developers/release-notes#custom-moderation-controls',reviewedAt:'2026-11-04'
  },
  'xai-grok-voice-30-is-available': {
    product:'Grok Voice',productId:'grok-voice',label:'Voice 3.0 제공',
    changed:'음성 대화 모델 3.0이 제공되고 latest 별칭도 새 모델을 가리킵니다.',
    audience:'Grok Speech to Speech API 개발자',where:'Speech to Speech API',
    condition:'API 형태와 2.0 대비 가격은 발표 기준 동일합니다.',
    status:'available',sourceUrl:'https://docs.x.ai/developers/release-notes#grok-voice-30-is-available',reviewedAt:'2026-11-04',order:0
  },
  'xai-grok-voice-20-deprecation': {
    product:'Grok Voice',productId:'grok-voice',label:'Voice 2.0 사용 중단 안내',
    changed:'2.0을 deprecated로 지정하고 3.0 또는 latest로 이전하도록 안내합니다.',
    audience:'grok-voice-2.0 이용 개발자',where:'기존 음성 API 요청의 model 설정',
    condition:'사용 중단 권고이며, 이 발표만으로 즉시 서비스 종료를 의미하지 않습니다.',
    status:'deprecated',sourceUrl:'https://docs.x.ai/developers/release-notes#grok-voice-20-deprecation',reviewedAt:'2026-11-04',previousId:'xai-grok-voice-30-is-available',order:1
  },
  'deepseek-2026-10-17-deepseek-v41-flash-1017-update': {
    product:'DeepSeek Flash',productId:'deepseek-flash',label:'Flash 1017 업데이트',
    changed:'웹·앱과 API의 Flash 모델을 1017 버전으로 갱신했습니다.',
    audience:'DeepSeek 웹·앱 이용자와 API 개발자',where:'DeepSeek 웹·앱·deepseek-flash API',
    condition:'API 호출 방식과 가격은 발표 기준 그대로입니다.',
    status:'available',sourceUrl:'https://api-docs.deepseek.com/updates/#deepseek-v41-flash-1017-update',reviewedAt:'2026-11-04'
  },
  'deepseek-2026-10-17-opening-up-the-in-house-search-api': {
    product:'DeepSeek Search',productId:'deepseek-search',label:'검색 API 공개',
    changed:'자체 검색 엔진 기반의 웹 검색·페이지 가져오기 API를 공개했습니다.',
    audience:'검색 기능을 연동하는 API 개발자',where:'DeepSeek Search & Fetch API',
    condition:'실제 호출은 공식 Search & Fetch 가이드의 이용 조건을 확인해야 합니다.',
    status:'available',sourceUrl:'https://api-docs.deepseek.com/updates/#opening-up-the-in-house-search-api',reviewedAt:'2026-11-04'
  },
  'google-gemini-4-live-gemini-4-live-translate': {
    product:'Gemini Live',productId:'gemini-live',label:'Gemini 4 Live 공개',
    changed:'지연을 줄인 실시간 음성 모델 Gemini 4 Live와 70개 이상 언어 실시간 통역 모델 Gemini 4 Live Translate를 공개했습니다.',
    audience:'Gemini 앱 이용자·개발자',where:'Gemini 앱·Google AI Studio·Gemini Live API·Antigravity·Google Translate·Google Meet',
    condition:'Gemini 4 Live는 Gemini 앱과 Antigravity에서 쓸 수 있고 Search에는 순차 제공됩니다. Live Translate는 Google Translate·Google Meet에 순차 제공되며, 기업용 Gemini와 지능형 안경은 곧 제공됩니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/',reviewedAt:'2026-12-07'
  },
  'openai-bringing-dots-to-more-people-in-chatgpt': {
    product:'ChatGPT dots',productId:'chatgpt-dots',label:'dots 제공 확대',
    changed:'일을 선제적으로 돕는 개인 비서 dots를 ChatGPT Plus 전 세계로, 그리고 EEA·영국·스위스로 넓혔습니다.',
    audience:'ChatGPT Plus·Pro·Business 이용자와 Enterprise 조직',where:'ChatGPT',
    condition:'Plus, Pro, Business Standard, Business Premium에서 전 세계 이용할 수 있고 ChatGPT Enterprise는 기본으로 켜집니다.',
    status:'available',sourceUrl:'https://openai.com/index/bringing-dots-to-more-people-in-chatgpt',reviewedAt:'2026-12-07'
  },
  'google-ask-family-link-parental-controls': {
    product:'Family Link',productId:'family-link',label:'Ask Family Link',
    changed:'Family Link 앱에서 대화로 자녀 기기 설정을 바꾸고 화면 사용 습관을 확인할 수 있는 Gemini 기반 도우미를 추가했습니다.',
    audience:'Family Link를 쓰는 부모',where:'Family Link 앱',
    condition:'미국 영어로 먼저 시작하며 더 많은 시장과 언어는 추후 제공 예정입니다.',
    status:'limited',sourceUrl:'https://blog.google/innovation-and-ai/technology/families/ask-family-link-parental-controls/',reviewedAt:'2026-12-07'
  },
  'google-nano-banana-3': {
    product:'Nano Banana',productId:'nano-banana',label:'Nano Banana 3 공개',
    changed:'개체 선택 편집, 레이어 분리, 투명 배경을 지원하는 이미지 모델 Nano Banana 3를 공개했습니다.',
    audience:'Gemini 이용자·개발자·디자이너',where:'Gemini 앱·Google Flow·Gemini API·Google AI Studio·Adobe·Figma',
    condition:'Google 도구와 Adobe·Figma에 순차 제공되며, 제품별 이용 조건은 각 안내를 확인해야 합니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/',reviewedAt:'2026-12-26'
  },
  'google-nano-banana-3-gemini-app': {
    product:'Nano Banana',productId:'nano-banana',label:'Gemini 앱 이미지 개편',
    changed:'Gemini 앱에 Nano Banana 3와 새 갤러리, 맞춤 스타일을 도입했습니다.',
    audience:'Gemini 앱 이용자',where:'Gemini 앱',
    condition:'순차 제공합니다. 한 번에 최대 4장, Google AI Pro·Ultra 구독자는 최대 10장까지 만들 수 있습니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/',reviewedAt:'2026-12-26'
  },
  'google-google-flow-nano-banana-3': {
    product:'Nano Banana',productId:'nano-banana',label:'Flow에 Nano Banana 3',
    changed:'Google Flow에 Nano Banana 3와 새 이미지 편집기, 이미지 편집용 Flow Tools를 추가했습니다.',
    audience:'Google Flow 이용자·창작자',where:'Google Flow(웹·모바일)',
    condition:'Image Editor와 Flow Tools는 웹에서만 제공하며, 고급 기능은 Google AI Pro·Ultra 구독자에게 더 많이 열립니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-nano-banana-3/',reviewedAt:'2026-12-26'
  },
  'google-gemini-transcribe-1': {
    product:'Gemini 오디오 모델',productId:'gemini-transcribe',label:'Transcribe 1 공개',
    changed:'실시간 스트리밍용 Gemini Transcribe Live 1과 최대 8시간 녹음용 Gemini Transcribe 1을 공개했습니다.',
    audience:'개발자·기업',where:'Google AI Studio·Gemini API',
    condition:'용어 최대 1,000개를 추가할 수 있습니다. Gemini 앱과 YouTube에도 순차 적용됩니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/',reviewedAt:'2026-12-26'
  },
  'google-gemini-chrome-skills-update': {
    product:'Chrome의 Gemini',productId:'gemini-in-chrome',label:'스킬 3가지 개선',
    changed:'스킬에 참고 파일을 넣고, Gemini와 대화로 스킬을 만들고, 알맞은 스킬이 자동 적용되게 했습니다.',
    audience:'Chrome에서 Gemini를 쓰는 이용자',where:'Chrome 데스크톱',
    condition:'Gemini in Chrome을 지원하는 모든 지역·언어에 순차 제공합니다.',
    status:'available',sourceUrl:'https://blog.google/products-and-platforms/products/chrome/gemini-chrome-skills-update/',reviewedAt:'2026-12-26'
  },
  'google-connected-apps': {
    product:'Gemini 앱',productId:'gemini-app',label:'연결 앱 추가',
    changed:'Any.do, ReadAI, GoDaddy, Realtor.com, Calm 등 새 연결 앱을 Gemini에서 쓸 수 있게 됐습니다.',
    audience:'Gemini 앱 이용자',where:'Gemini 설정 또는 대화에서 @ 멘션',
    condition:'새 앱은 발표일부터 제공하며 Apple Health 등 건강 앱 연동은 예정입니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/products/gemini-app/connected-apps/',reviewedAt:'2026-12-26'
  },
  'openai-introducing-gpt-6-3-astra': {
    product:'GPT-6.3',productId:'gpt-6-3',label:'Astra 출시',
    changed:'어려운 작업용 새 주력 모델 GPT-6.3 Astra를 출시했습니다.',
    audience:'ChatGPT Plus·Pro·Business·Edu·Enterprise 이용자와 API 개발자',where:'ChatGPT·Codex·OpenAI API(gpt-6.3-astra)',
    condition:'순차 제공합니다. API 가격은 GPT-6.2 Astra와 같이 입력 100만 토큰당 $8·캐시 입력 $0.40·출력 $40입니다.',
    status:'available',sourceUrl:'https://openai.com/index/introducing-gpt-6-3-astra',reviewedAt:'2026-12-26'
  },
  'openai-meet-skydive': {
    product:'ChatGPT',productId:'chatgpt',label:'Skydive 공개',
    changed:'말이나 글로 지시하면 컴퓨터에서 작업을 실행합니다.',
    audience:'Pro 및 Business Premium 사용자',where:'macOS·Windows용 ChatGPT 데스크톱 앱',condition:'12월 18일 원문에서 Windows 지원 추가를 확인했습니다. 출시 당시 Business Premium은 전 세계, Pro는 유럽경제지역·영국·스위스를 제외한 지역에 순차 제공했습니다.',
    status:'limited',sourceUrl:'https://openai.com/index/meet-skydive',reviewedAt:'2026-12-26'
  },
  'google-new-gemini-agent': {
    product:'Gemini 앱',productId:'gemini-app',label:'새 에이전트 제공',
    changed:'여러 기기에서 음성과 텍스트로 대화를 이어가며 작업을 맡길 수 있습니다.',
    audience:'한국·미국·캐나다·호주의 이용 자격을 갖춘 사용자',where:'Android·iOS·웹·macOS·Windows용 Gemini의 Agent 탭',condition:'지원 국가에서 무료로 순차 제공합니다.',
    status:'limited',sourceUrl:'https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/',reviewedAt:'2026-12-26'
  },
  'google-new-gemini-live-agent': {
    product:'Gemini 앱',productId:'gemini-app',label:'Live 백그라운드 작업',
    changed:'여러 앱의 작업을 동시에 처리하고 통화 종료 후에도 이어갑니다.',
    audience:'Gemini Live 사용자',where:'Android 및 iOS용 Gemini 앱의 Live',condition:'Gemini Live 지원 지역에서 70개 이상의 언어로 무료로 순차 제공합니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-live-agent/',reviewedAt:'2026-12-26'
  },
  'deepseek-2026-12-14-deepseek-v41-flash-1214-update': {
    product:'DeepSeek V4.1 Flash',productId:'deepseek-v41-flash',label:'Flash 1214 업데이트',
    changed:'장시간 이어지는 복잡한 작업에 초점을 맞춰 에이전트 기능을 강화했습니다.',
    audience:'DeepSeek 사용자와 API 개발자',where:'DeepSeek 웹·앱·API',condition:'API는 기존 요금과 호출 방식을 유지하며 deepseek-flash로 이용합니다.',
    status:'available',sourceUrl:'https://api-docs.deepseek.com/updates#deepseek-v41-flash-1214-update',reviewedAt:'2026-12-26'
  },
  'google-google-flow-agent-preview': {
    product:'Google Flow',productId:'google-flow',label:'제작 에이전트 사전 공개',
    changed:'제작 계획을 세우고 시각 자료와 내레이션, 음악을 만드는 작업을 이어서 처리합니다.',
    audience:'사전 이용 대상인 만 18세 이상 Google AI Ultra 구독자',where:'Google Flow 데스크톱 웹',condition:'대상자는 자동 등록되며 설정에서 기존 Flow로 돌아갈 수 있습니다.',
    status:'preview',sourceUrl:'https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-agent-preview/',reviewedAt:'2026-12-26'
  },
  'google-gemini-decision-2': {
    product:'Gemini 모델',productId:'gemini-models',label:'Gemini Decision 2 공개',
    changed:'여러 형식의 입력을 바탕으로 고정된 질문의 선택지별 확률을 한 번에 반환합니다.',
    audience:'Gemini Decisions API 개발자',where:'Google AI Studio 및 Gemini Decisions API',condition:'모델 코드는 gemini-decision-2입니다. 입력 토큰 100만 개당 0.10달러이며 출력은 무료입니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/',reviewedAt:'2026-12-26'
  },
  'google-gemini-live-duplex-1': {
    product:'Gemini Live',productId:'gemini-live',label:'Live 1과 Duplex 1 공개',
    changed:'Duplex 1은 말하면서도 상대의 음성과 영상 변화를 동시에 파악합니다.',
    audience:'실시간 음성·영상 대화 기능을 개발하는 개발자',where:'Google AI Studio 및 Live Interactions API',condition:'카메라나 화면을 공유하려면 사용자가 접근을 허용해야 합니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/',reviewedAt:'2026-12-26'
  },
  'anthropic-model-hardware-standard-arm': {
    product:'Model Hardware Standard',productId:'model-hardware-standard',label:'Arm과 네트워크 기능 공동 개발',
    changed:'Arm과 함께 네트워크 기능을 개발해 AI 에이전트가 다양한 장비를 공통 인터페이스로 제어하도록 지원합니다.',
    audience:'연구용 프리뷰에 참여하는 장비 제조사와 연구기관',where:'MHS를 연결한 센서와 로봇 등 물리 장비',condition:'참여 파트너와 시험 중이며 장비별 안전 한도를 적용합니다.',
    status:'preview',sourceUrl:'https://www.anthropic.com/news/model-hardware-standard-arm',reviewedAt:'2026-12-26'
  },
  'google-introducing-gemini-helium': {
    product:'Gemini 모델',productId:'gemini-models',label:'Gemini Helium 공개',
    changed:'다단계 작업을 빠르게 처리하며 API에서 최소 추론 단계를 선택할 수 있습니다.',
    audience:'개발자·기업·Gemini 앱 이용자',where:'Gemini API·Google AI Studio·Google Antigravity·Gemini 앱·일부 Workspace 기능',condition:'Gemini 앱 모든 이용자에게 순차 제공하며 Search AI Mode는 Google AI Pro·Ultra 가입자 대상입니다. Workspace는 대상 구독에 한해 순차 제공됩니다.',
    status:'available',sourceUrl:'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/',reviewedAt:'2026-12-26'
  },
  'openai-introducing-gpt-live-1-2': {
    product:'ChatGPT 음성',productId:'chatgpt-voice',label:'GPT‑Live‑1.2 기본 적용',
    changed:'대화 중 상대의 말과 카메라 영상 또는 공유 화면을 동시에 처리합니다.',
    audience:'ChatGPT Plus·Pro·Business·Enterprise 사용자',where:'ChatGPT 음성 대화',condition:'실시간 영상과 화면 공유는 iOS와 Android에서 지원합니다. Free와 Go의 기본 모델은 Quip입니다.',
    status:'available',sourceUrl:'https://openai.com/index/introducing-gpt-live-1-2',reviewedAt:'2026-12-26'
  },
  'openai-market-beyond-your-means': {
    product:'ChatGPT for Marketing',productId:'chatgpt-for-marketing',label:'Marketing 플러그인 공개',
    changed:'브랜드 자료와 기존 캠페인을 활용해 새 캠페인을 기획하고 제작하며 성과를 측정합니다.',
    audience:'마케팅 담당자와 팀',where:'ChatGPT의 Marketing 플러그인과 마케팅 Space',condition:'요금제와 지역, 워크스페이스 설정에 따라 이용 가능 여부가 달라집니다.',
    status:'limited',sourceUrl:'https://openai.com/index/market-beyond-your-means',reviewedAt:'2026-12-26'
  },
  'anthropic-conjectures': {
    product:'Anthropic Conjectures',productId:'anthropic-conjectures',label:'과학 가설 목록 공개',
    changed:'Claude와 연구진이 찾은 가설을 공개하고 검증 연구비 신청을 받습니다.',
    audience:'관련 분야의 전문성을 갖춘 연구자',where:'Anthropic Conjectures 공개 목록',condition:'학술 또는 비영리 기관 소속이며 기관 승인이 필요합니다. 가설별 양식으로 신청하고 공식 신청 요건을 충족해야 합니다.',
    status:'available',sourceUrl:'https://www.anthropic.com/conjectures',reviewedAt:'2026-12-26'
  },
  'openai-introducing-gpt-6-2-cyber': {
    product:'OpenAI Daybreak',productId:'openai-daybreak',label:'GPT‑6.2 Cyber 제한 제공',
    changed:'보안 취약점을 수정하고 패치가 제대로 작동하는지 검증하도록 지원합니다.',
    audience:'선정된 Daybreak Red 고객',where:'Daybreak Red 및 Amazon Bedrock',condition:'Daybreak Red 고객 중 별도로 선정된 고객에게만 제공합니다.',
    status:'limited',sourceUrl:'https://openai.com/index/introducing-gpt-6-2-cyber',reviewedAt:'2026-12-26'
  },
  'openai-voyager': {
    product:'OpenAI Voyager',productId:'openai-voyager',label:'GPT-Ada 우선 제공',
    changed:'참여 기관이 GPT-Ada를 먼저 사용하고 OpenAI와 연구를 진행할 수 있습니다.',
    audience:'선정된 기업과 연구기관',where:'OpenAI Voyager 프로그램',condition:'프로젝트에 따라 기관이 직접 모델을 쓰거나 OpenAI 연구진이 실험을 대행합니다.',
    status:'limited',sourceUrl:'https://openai.com/index/voyager',reviewedAt:'2026-12-26'
  },
  'anthropic-claude-opus-5-6-and-sonnet-5-6': {
    product:'Claude',productId:'claude',label:'Opus 5.6과 Sonnet 5.6 출시',
    changed:'코딩과 분석, 디자인 역량을 개선하고 Opus 5.6의 시각 및 공간 이해 능력을 강화했습니다.',
    audience:'Claude API 개발자',where:'Anthropic API',condition:'Opus 5.6은 Opus 5.5와 가격이 같으며 Sonnet 5.6의 토큰당 가격은 Opus 5.6의 절반입니다.',
    status:'available',sourceUrl:'https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6',reviewedAt:'2026-12-26'
  },
  'openai-chatgpt-financial-services-updates': {
    product:'ChatGPT for Financial Services',productId:'chatgpt-for-financial-services',label:'기업 선별과 금융 검색 개선',
    changed:'투자 조건에 맞는 기업을 선별하고 LSEG의 시장 전망치와 Grata Intelligence의 비상장기업 데이터를 활용할 수 있습니다.',
    audience:'은행·자산운용사·투자회사 등 금융기관',where:'ChatGPT for Financial Services 워크스페이스',
    condition:'기존 ChatGPT Enterprise 고객은 담당 팀에 이용 권한을 요청하고 신규 고객은 영업팀에 문의합니다.',
    status:'available',sourceUrl:'https://openai.com/index/chatgpt-financial-services-updates',reviewedAt:'2026-12-26'
  },
};

export const AVAILABILITY_NAME = {available:'제공 중',preview:'프리뷰',limited:'제한 공개',deprecated:'이전 필요'} as const;
export interface ProductEvent { item:Item; detail:ChangeDetail; previous?:{item:Item;detail:ChangeDetail} }
export interface ProductTrack { id:string; name:string; company:Item['company']; events:ProductEvent[] }

export function productTracks(items:Item[],catalog:Record<string,ChangeDetail>=changes,contextItems:Item[]=items):ProductTrack[] {
  const byId=new Map(contextItems.map(item=>[item.id,item]));
  const tracks=new Map<string,ProductTrack>();
  for(const item of items){
    const detail=catalog[item.id];if(!detail)continue;
    const prior=detail.previousId?byId.get(detail.previousId):undefined;
    const priorDetail=prior?catalog[prior.id]:undefined;
    const previous=prior&&priorDetail&&priorDetail.productId===detail.productId&&prior.company===item.company&&prior.date<=item.date?{item:prior,detail:priorDetail}:undefined;
    const track=tracks.get(detail.productId)??{id:detail.productId,name:detail.product,company:item.company,events:[]};
    track.events.push({item,detail,previous});tracks.set(track.id,track);
  }
  for(const track of tracks.values())track.events.sort((a,b)=>a.item.date.localeCompare(b.item.date)||(a.detail.order??0)-(b.detail.order??0)||a.item.id.localeCompare(b.item.id));
  return [...tracks.values()].sort((a,b)=>b.events[b.events.length-1]!.item.date.localeCompare(a.events[a.events.length-1]!.item.date)||a.id.localeCompare(b.id));
}
