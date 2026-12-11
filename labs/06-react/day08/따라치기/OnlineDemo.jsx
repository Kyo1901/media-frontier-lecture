/* ============================================================
   따라치기 ① — OnlineDemo.jsx (출발 · 옮기기 «전»)   8일차 15~18번 슬라이드

   예시 출처 — React 공식 문서 「커스텀 Hook으로 로직 재사용하기」의 온라인 상태 예시를
   우리 말로 바꿨습니다.  https://ko.react.dev/learn/reusing-logic-with-custom-hooks

   🔴 이 파일을 src/ 에 두고 App.jsx 에 «잠깐» 붙입니다(15번) — 따라치기가 끝나면 그 네 줄을 지웁니다(21번).
   🔴 아래 두 컴포넌트에 «똑같은 11 줄»이 있습니다 — ✂ 사이를 새 파일 src/useOnlineStatus.js 로 옮깁니다(17번).
   확인 — F12 → Network(네트워크) → No throttling 을 Offline 으로 → 배지 · 단추가 «함께» 바뀝니까(18번).
          🔴 끝나면 No throttling 으로 꼭 되돌립니다.
   ============================================================ */

import { useState, useEffect } from 'react';

function OnlineBadge() {
  /* ✂ 여기부터 — useOnlineStatus.js 로 «그대로» 옮길 11 줄 */
  const [isOnline, setIsOnline] = useState(true);
  useEffect(() => {
    const on = () => setIsOnline(true);
    const off = () => setIsOnline(false);
    window.addEventListener('online', on);       /* 인터넷이 돌아오면 */
    window.addEventListener('offline', off);     /* 인터넷이 끊기면 */
    return () => {                               /* 🔴 뗄 때 치운다 — 6일차 정리 자리 */
      window.removeEventListener('online', on);  /* addEventListener 의 짝 — 같은 이름 · 같은 함수로 뗍니다(오늘 처음) */
      window.removeEventListener('offline', off);
    };
  }, []);
  /* ✂ 여기까지 */
  return <p>{isOnline ? '✅ 온라인' : '❌ 오프라인'}</p>;
}

function ScrapButton() {
  /* 🔴 위와 «똑같은» 11 줄 — 옮긴 뒤에는 지우고 한 줄로 부릅니다(18번) */
  const [isOnline, setIsOnline] = useState(true);
  useEffect(() => {
    const on = () => setIsOnline(true);
    const off = () => setIsOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);
  return <button type="button">{isOnline ? '스크랩' : '연결 대기 중'}</button>;
}

export default function OnlineDemo() {
  return (
    <div>
      <OnlineBadge />
      <ScrapButton />
    </div>
  );
}
