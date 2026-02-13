# Study Alarm Bot

웹 기반 슬랙 학습 알림 봇입니다. 공부를 시작하고 끝낼 때 슬랙 `#study-log` 채널에 자동으로 알림을 보내고, 하루 학습 시간을 리포트로 확인할 수 있습니다.

## 주요 기능

- **현재 시간 표시** — 화면 상단에 실시간 시계
- **학습 시작** — 학습 내용을 입력하고 시작 버튼을 누르면 슬랙에 알림 전송
- **학습 종료** — 끝 버튼을 누르면 학습 시간과 함께 슬랙에 알림 전송
- **리포트** — 오늘 하루 총 학습 시간을 요약해서 화면과 슬랙에 표시

## 기술 스택

- HTML / CSS / JavaScript
- Node.js + Express
- Slack Web API

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

프로젝트 루트에 `.env` 파일을 생성하고 슬랙 인증 정보를 입력합니다.

```
SLACK_BOT_TOKEN=xoxb-your-token-here
SLACK_TEAM_ID=Tyour-team-id
```

### 3. 서버 실행

```bash
npm start
```

브라우저에서 `http://localhost:3000` 으로 접속합니다.

## 슬랙 봇 설정

슬랙 봇에 다음 OAuth 스코프가 필요합니다.

- `chat:write` — 메시지 전송
- `channels:read` — 채널 목록 조회

봇을 `#study-log` 채널에 초대해야 메시지를 보낼 수 있습니다.

## 프로젝트 구조

```
study-alarm-bot/
├── server.js           # Express 백엔드 서버
├── public/
│   ├── index.html      # 메인 페이지
│   ├── style.css       # 스타일
│   └── app.js          # 프론트엔드 로직
├── .env                # 환경 변수 (git 제외)
└── package.json
```
