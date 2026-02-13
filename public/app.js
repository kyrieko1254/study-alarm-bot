// DOM 요소
const clockEl = document.getElementById('clock');
const subjectInput = document.getElementById('subject');
const startBtn = document.getElementById('startBtn');
const endBtn = document.getElementById('endBtn');
const reportBtn = document.getElementById('reportBtn');
const statusEl = document.getElementById('status');
const reportArea = document.getElementById('reportArea');
const reportContent = document.getElementById('reportContent');

// 상태 변수
let startTime = null;
let currentSubject = '';
let studyRecords = [];

// 현재 시간 표시
function updateClock() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  clockEl.textContent = `${hours}:${minutes}:${seconds}`;
}

setInterval(updateClock, 1000);
updateClock();

// 상태 메시지 표시
function showStatus(message, type = '') {
  statusEl.textContent = message;
  statusEl.className = `status ${type}`;
}

// 슬랙 메시지 전송
async function sendSlackMessage(text) {
  try {
    const res = await fetch('/api/send-message', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return true;
  } catch (error) {
    showStatus(`슬랙 전송 실패: ${error.message}`, 'error');
    return false;
  }
}

// 경과 시간을 읽기 좋은 형태로 변환
function formatDuration(ms) {
  const totalMinutes = Math.floor(ms / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours > 0 && minutes > 0) return `${hours}시간 ${minutes}분`;
  if (hours > 0) return `${hours}시간`;
  if (minutes > 0) return `${minutes}분`;
  return '1분 미만';
}

// 시작 버튼 클릭
startBtn.addEventListener('click', async () => {
  const subject = subjectInput.value.trim();
  if (!subject) {
    showStatus('학습 내용을 입력해 주세요.', 'error');
    return;
  }

  currentSubject = subject;
  startTime = Date.now();

  // 버튼 상태 변경
  startBtn.disabled = true;
  endBtn.disabled = false;
  subjectInput.disabled = true;

  showStatus(`${subject} 공부 중...`);

  const message = `📚 ${subject} 공부 시작!`;
  await sendSlackMessage(message);
});

// 끝 버튼 클릭
endBtn.addEventListener('click', async () => {
  const endTime = Date.now();
  const duration = endTime - startTime;
  const durationText = formatDuration(duration);

  // 학습 기록 저장
  studyRecords.push({
    subject: currentSubject,
    duration,
    startTime,
    endTime
  });

  const message = `✅ ${currentSubject} 공부 끝! ${durationText} 동안 수고했어요.`;
  showStatus(message, 'success');
  await sendSlackMessage(message);

  // 상태 초기화
  startTime = null;
  currentSubject = '';
  subjectInput.value = '';
  startBtn.disabled = false;
  endBtn.disabled = true;
  subjectInput.disabled = false;
});

// 리포트 버튼 클릭
reportBtn.addEventListener('click', async () => {
  // 오늘 날짜 기준 필터링
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayStart = today.getTime();

  const todayRecords = studyRecords.filter(r => r.startTime >= todayStart);

  if (todayRecords.length === 0) {
    showStatus('오늘 학습 기록이 없습니다.', 'error');
    reportArea.style.display = 'none';
    return;
  }

  // 리포트 생성
  let totalDuration = 0;
  let html = '';

  todayRecords.forEach(record => {
    const durationText = formatDuration(record.duration);
    html += `<div class="report-item">📖 ${record.subject} — ${durationText}</div>`;
    totalDuration += record.duration;
  });

  const totalText = formatDuration(totalDuration);
  html += `<div class="report-total">총 학습 시간: ${totalText}</div>`;

  reportContent.innerHTML = html;
  reportArea.style.display = 'block';

  // 슬랙에도 리포트 전송
  let reportMessage = `📊 오늘의 학습 리포트\n`;
  todayRecords.forEach(record => {
    reportMessage += `• ${record.subject}: ${formatDuration(record.duration)}\n`;
  });
  reportMessage += `\n총 학습 시간: ${totalText}`;

  await sendSlackMessage(reportMessage);
  showStatus('리포트를 슬랙에 전송했습니다.', 'success');
});
