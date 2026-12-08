/* ============================================================
   지난 시간 정답 그대로입니다 — AutoRefresh.jsx (6일차 따라 치기 · 실습 ②)

   🔴 오늘은 안 고칩니다. 「자동 갱신」은 오늘도 «초만 셉니다» — 기사를 다시 받지 않습니다.
      실습 ② [3] 에서 켜 둔 채 받기를 실패시켜 봅니다 — 받기와 타이머는 서로 다른 effect 입니다.
   ============================================================ */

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
