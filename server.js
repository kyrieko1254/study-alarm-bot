const express = require('express');
const { WebClient } = require('@slack/web-api');
require('dotenv').config();

const app = express();
const port = 3000;

// 슬랙 클라이언트 초기화
const slackClient = new WebClient(process.env.SLACK_BOT_TOKEN);
const channelName = 'study-log';

app.use(express.json());
app.use(express.static('public'));

// 슬랙 채널 ID 조회
let channelId = null;

async function findChannelId() {
  try {
    const result = await slackClient.conversations.list({ types: 'public_channel,private_channel' });
    const channel = result.channels.find(ch => ch.name === channelName);
    if (channel) {
      channelId = channel.id;
      console.log(`#${channelName} 채널을 찾았습니다. (ID: ${channelId})`);
    } else {
      console.error(`#${channelName} 채널을 찾을 수 없습니다.`);
    }
  } catch (error) {
    console.error('채널 목록 조회 실패:', error.message);
  }
}

// 슬랙 메시지 전송 API
app.post('/api/send-message', async (req, res) => {
  const { text } = req.body;

  if (!channelId) {
    return res.status(500).json({ error: '#study-log 채널을 찾을 수 없습니다.' });
  }

  try {
    await slackClient.chat.postMessage({
      channel: channelId,
      text
    });
    res.json({ success: true });
  } catch (error) {
    console.error('메시지 전송 실패:', error.message);
    res.status(500).json({ error: '메시지 전송에 실패했습니다.' });
  }
});

// 서버 시작
findChannelId().then(() => {
  app.listen(port, () => {
    console.log(`서버가 http://localhost:${port} 에서 실행 중입니다.`);
  });
});
