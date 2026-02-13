# Study Alarm Bot

- 웹 기반으로 슬랙에 메시지를 보내는 학습 알림 봇을 만들거야
- 자바스크립트로 작성해 줘.

## 필요한 기능

- 화면 맨 위에 현재 시간이 표시되고
- '학습 내용' 입력란과 '시작' 버튼, '끝' 버튼, '리포트' 버튼이 있어.
- '학습 내용'을 입력하고 '시작' 버튼 클릭하면 슬랙에 메시지 보내 줘.
  - (예) '학습 내용'에 '수학' 입력하면 '수학 공부 시작' 식으로 메시지 보내.
- '끝' 버튼 클릭하면 슬랙에 메시지 보내고 얼마나 공부했는지 기록해 줘.
  - (예) '수학 공부 끝! 25분 동안 수고했어요.' 식으로 기록해.
- '리포트' 버튼 클릭하면 오늘 하루 동안 총 몇 시간 공부했는지 요약해서 보여 줘.
- 슬랙 채널 이름은 #study-log야.

## 환경 변수

- 슬랙 인증 정보는 .env 파일에 저장

## 슬랙 MCP 서버 설치 가이드

### 사전 준비

- Node.js 설치 (v18 이상 권장)
- 슬랙 봇 토큰(`SLACK_BOT_TOKEN`)과 팀 ID(`SLACK_TEAM_ID`)를 미리 준비

### 설치 명령어

```bash
claude mcp add slack -e SLACK_BOT_TOKEN=xoxb-여기에-토큰-입력 -e SLACK_TEAM_ID=T여기에팀ID -- npx -y @modelcontextprotocol/server-slack
```

| 부분 | 설명 |
|---|---|
| `claude mcp add slack` | "slack"이라는 이름으로 MCP 서버 추가 |
| `-e SLACK_BOT_TOKEN=...` | 슬랙 봇 인증 토큰 설정 |
| `-e SLACK_TEAM_ID=...` | 슬랙 워크스페이스 팀 ID 설정 |
| `-- npx -y @modelcontextprotocol/server-slack` | 실행할 MCP 서버 패키지 지정 |

### 설치 확인

```bash
claude mcp get slack
```

`Status: ✓ Connected`가 보이면 성공.

### 주의사항

- Smithery CLI(`@smithery/cli`)로 설치하면 HTTP 프록시 방식이라 별도 인증 과정이 필요하므로 비추천
- `@anthropics/mcp-server-slack`은 존재하지 않는 패키지명이므로 사용 불가
- 올바른 패키지명: `@modelcontextprotocol/server-slack`

### 관리 명령어

```bash
claude mcp list          # 설치된 MCP 서버 목록 확인
claude mcp get slack     # 특정 서버 상세 정보 확인
claude mcp remove slack  # 서버 제거
```
