/* ============================================================
   따라 치기(3차시) · 실습 ② — AutoRefresh.jsx (새로 만드는 파일입니다)

   🔴 타이머를 «따로 뗀 컴포넌트»에 둡니다. 끄면 이 컴포넌트가 화면에서 사라지고,
      사라질 때 정리 함수가 저절로 돕니다 (18번 슬라이드).

   ── 따라 치기 (20분) ──────────────────────────────────────
   [1] App.jsx 에 —
         import AutoRefresh from './AutoRefresh.jsx';          (맨 위)
         const [seconds, setSeconds] = useState(0);            (function App 안)
         const increase = () => setSeconds((x) => x + 1);
       그리고 폼 아래에
         <p>{seconds}초</p>
         <AutoRefresh increase={increase} search={search} />
   [2] 🔴 16번 슬라이드 코드를 아래 useEffect 자리에 «그대로» — 정리 없음 · [search]
       검색어를 다섯 글자 치고 숫자가 «얼마나 빨리» 오르는지 본다
   [3] setInterval 앞에 const id = 를 붙이고
         return () => clearInterval(id);
       를 넣은 뒤 다시 «빠르게» 쳐 본다 — 이번엔?
   ★[4] 의존성을 [] 로 — search 는 이제 안 씁니다.
        아래 { increase, search } 와 App 의 search={search} 에서 빼십시오

   ── 실습 ② (40분 · 4차시) — App.jsx · NewsCard.jsx 에 칠 코드 ───────
   [1] App.jsx — 「자동 갱신 켜기 / 끄기」 버튼으로 붙였다 뗀다 (버튼은 폼 «밖», NewsList 위)
         const [isOn, setIsOn] = useState(false);
         {isOn ? <AutoRefresh increase={increase} /> : null}
   [2] 🔴 끄면 숫자가 «멈추는지» — 아래 정리 줄(return () => clearInterval(id))을 지우고 다시 켰다 끈다 (되돌리십시오)
   [3] NewsCard.jsx 맨 위 import 를 { useState, useEffect } 로 고치고, return 위에 잠깐 넣고 「인기만 보기」 — 어느 카드가 찍힙니까 (확인했으면 둘 다 되돌리십시오)
         useEffect(() => {
           return () => console.log("[사라짐]", title);
         }, []);
   ★[4] 몇 초째인지 Header 맨 뒤에 — 뉴스 목록 · 읽음 0 · 6 / 6 · 3초
   ============================================================ */

import { useEffect } from 'react';

function AutoRefresh({ increase, search }) {
  useEffect(() => {
    /* 여기에 타이머를 겁니다 */
  }, [search]);

  return null;
}

export default AutoRefresh;
