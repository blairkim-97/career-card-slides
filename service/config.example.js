/* 커리어 카드 서비스 화면(index.html) · AI 연결 설정 — 이 파일 한 곳에서만 바꿔요
   - 실제로 쓰는 파일은 config.js예요. config.js는 GitHub에 올라가지 않아요(.gitignore).
     처음 받은 사람은 이 파일(config.example.js)을 복사해 이름을 config.js로 바꿔 쓰면 돼요.
     config.js가 없으면 화면은 이 파일을 읽고 '연결 안 함'으로 동작해요.
   - 이 설정은 결과 화면(면접 준비, 자소서)의 'AI 추천' 자리에 쓰여요.
   - API 키는 여기에 적지 마세요. 브라우저가 읽는 파일에 넣은 키는 누구나 볼 수 있어요.
     키가 필요한 AI를 쓰려면 키를 별도 서버에 두고, 여기에는 그 서버 주소(endpoint)만 적어요. */
window.CC_CONFIG = {
  ai: {
    // 'none'   : 연결 안 함. AI 추천 자리에 규칙 추천을 보여 줘요. (지금 상태)
    // 'claude' : claude.ai 안에서 화면을 열었을 때 주어지는 AI를 써요. 키가 필요 없어요.
    // 'server' : 내가 만든 서버(endpoint)로 {system, request}를 보내고 답 JSON을 받아요.
    mode: 'none',
    // mode가 'server'일 때 요청을 보낼 주소
    endpoint: '',
    // AI에게 매번 똑같이 보낼 고정 지시(시스템 프롬프트) 파일
    systemPromptPath: 'prompts/system-prompt.md',
    // AI가 고를 카드 수 (1~3)
    maxPicks: 2,
    // 이 시간(밀리초) 안에 답이 없으면 규칙 추천으로 바꿔요
    timeoutMs: 20000
  }
};
