/* 10일차 정답 그대로 — 오늘 안 고칩니다 */
import { useEffect } from 'react';

function AutoRefresh({ increase }) {
  useEffect(() => {
    console.log("[타이머] 걸었다");
    const id = setInterval(() => increase(), 1000);

    /* 🔴 정리 — 이 줄이 없으면 끄고 나서도 숫자가 계속 오릅니다 */
    return () => {
      console.log("[타이머] 껐다");
      clearInterval(id);
    };
  }, []);          /* 🔴 따라 치기 ★[4] 의 끝 모양 — 함수가 바뀌어도 다시 걸 이유가 없습니다(15일차) */

  return null;
}

export default AutoRefresh;
