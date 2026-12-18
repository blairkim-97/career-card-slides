/* 커리어 카드 · AI 연결 설정 (이 파일 한 곳에서만 바꿔요)
   - config.js는 GitHub에 올라가지 않아요(.gitignore). 처음 받은 사람은 이 파일(config.example.js)을 복사해
     이름을 config.js로 바꿔 쓰면 돼요. config.js가 없으면 앱은 '연결 안 함'으로 동작해요.
   - 이 설정은 '경험 떠올리기 도우미'의 AI 추천 자리에 쓰여요.
   - API 키는 여기에 적지 마세요. 브라우저에서 읽는 파일에 넣은 키는 누구나 볼 수 있어요.
     키가 필요한 AI를 쓰려면 키를 별도 서버에 두고, 이 파일에는 그 서버 주소만 적는 방식으로 바꿔야 해요. */
window.CC_CONFIG = {
  ai: {
    // 'none'   : 연결 안 함. AI 추천 자리에 규칙 추천을 보여 줘요. (지금 상태)
    // 'claude' : claude.ai 안에서 앱을 열었을 때 기본으로 주어지는 AI를 써요. 키가 필요 없어요.
    // 'local'  : 내 컴퓨터의 테스트 서버(tools/ai-test-server.py)로 보내요. endpoint를 함께 적어요.
    //            테스트 서버로 열면 서버가 이 값을 자동으로 'local'로 바꿔서 보내 줘요.
    mode: 'none',
    // mode가 'local'일 때 요청을 보낼 주소
    endpoint: '/api/recommend',
    // AI에게 매번 똑같이 보낼 고정 지시(시스템 프롬프트) 파일
    systemPromptPath: 'prompts/system-prompt.md',
    // AI가 고를 질문 수 (1~5)
    maxPicks: 3,
    // 이 시간(밀리초) 안에 답이 없으면 규칙 추천으로 바꿔요
    timeoutMs: 20000
  }
};
