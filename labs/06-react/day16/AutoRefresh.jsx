/* ============================================================
   16일차 출발 = 15일차 정답 그대로(제작 ⑤ 까지 · ★ 기자별 · «기존 답» 주석 포함)

   🔴 타이머를 «별도 컴포넌트»에 둔 것이 요점입니다.
      끄면 이 컴포넌트가 화면에서 사라지고, 사라질 때 정리 함수가 저절로 돕니다.
      App 에 두면 끄는 일을 손으로 해야 합니다.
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
  }, []);          /* 🔴 따라 치기 ★[4] 의 끝 모양 — 함수가 바뀌어도 다시 걸 이유가 없습니다(16일차) */

  return null;
}

export default AutoRefresh;
