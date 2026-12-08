/* ============================================================
   실습 ① · ② — App.jsx

   🔴 이 파일은 «지난 시간 정답» 그대로입니다 — ★ 까지 전부.
      읽음 · 읽음 수 · 취소(3일차) · 인기만/전체 보기 · 머리말 N / 6(4일차)
      · 조회수 높은 순(4일차 실습 ① ★[4]) · 배지 셋(★[5] — NewsCard.jsx)
      · 목록을 NewsList 로 빼고 먼저 return(과제 4 — NewsList.jsx)
      다 끝낸 사람은 자기 파일을 그대로 쓰십시오. 못 끝낸 사람만 덮어쓰고,
      자기 파일은 App.내것.jsx 처럼 다른 이름으로 남기십시오.
   오늘은 여기에 «검색창»과 «섹션 고르기»를 붙입니다.

   ── 실습 ① (30분) ─────────────────────────────────────────
   [1] 검색창을 만들고 친 글자를 화면에 그대로 보인다
         const [search, setSearch] = useState("");
         <input value={search} onChange={(e) => setSearch(e.target.value)} />
       🔴 value 와 onChange 는 «한 쌍»입니다. 하나만 주면 안 됩니다
   [2] 🔴 그 글자로 목록을 거른다 — filter 를 «하나 더 이어» 씁니다 (인기만 보기의 filter 와 따로 — 둘 다 걸려야 합니다)
       🔴 머리말 숫자와 목록이 «같은» 배열을 보게 — matched 를 고치면 둘 다 바뀝니다
       (제목에 그 글자가 «들어 있는지»는 문자열의 includes 입니다 — 줄은 직접 쓰십시오)
       🔴 되면 — 「미술관 전시 개막」을 «읽음» → 「예산」 검색 → 검색창 비우기. 카드는? 머리말은?
   [3] 🔴 onChange 를 «지워 보고» F12 콘솔을 본다 — 글자가 쳐집니까?
       (메시지를 «끝까지» 읽으십시오. 고치는 법 «세 가지»가 적혀 있습니다)
       확인했으면 되돌리십시오
   ★[4] 검색 결과가 없으면 「찾는 기사가 없습니다」
        (NewsList.jsx 의 EmptyMessage 입니다 — 지난 시간 「기사가 없습니다」 자리)

   ── 실습 ② (40분) ─────────────────────────────────────────
   [1] 섹션 고르기(select)를 붙인다 — 전체 / 정치 / 경제 / 스포츠
         <select value={section} onChange={(e) => setSection(e.target.value)}>
           <option value="">전체</option>
       (나머지 option 셋은 직접 쓰십시오)
   [2] 검색 · 섹션 · 인기만 «셋이 함께» 걸리게 한다
       🔴 거르는 곳은 한 군데입니다. filter 를 이어 쓰면 됩니다
       (「전체」는 "" 입니다 — JS 9일차: .filter((a) => state.section === "" || a.section === state.section))
   [3] 🔴 검색창 · select · 단추를 <form onSubmit={(e) => e.preventDefault()}> 으로 감싼다 —
       그다음 e.preventDefault() 를 «빼고» 검색창에서 Enter 를 쳐 본다 (확인했으면 되돌리십시오)
       🔴 폼 안의 단추는 «기본이 제출»입니다 — 제출이 아닌 단추에는 type="button" (18번 슬라이드)
   ★[4] 「초기화」 단추 — 검색 · 섹션 · 인기만 셋을 한 번에 되돌린다
        🔴 입력창·select 도 «같이» 비워져야 합니다 (value 를 주고 있다면 저절로 됩니다)
        🔴 읽음 수는 거르기가 아닙니다 — 그대로 둡니다
   ============================================================ */

import { useState } from 'react';
import Header from './Header.jsx';
import NewsList from './NewsList.jsx';
import { articles } from './articles.js';

function App() {
  const [readCount, setReadCount] = useState(0);
  const notify = (delta) => setReadCount((x) => x + delta);
  const [popularOnly, setPopularOnly] = useState(false);

  /* 4일차 실습 ① ★[4] — 조회수 높은 순. 🔴 sort 는 원본을 바꿉니다 — [...articles] 로 복사해서 (JS 4일차) */
  const sorted = [...articles].sort((a, b) => b.views - a.views);
  const matched = popularOnly ? sorted.filter((a) => a.views > 3000) : sorted;

  return (
    <div>
      <Header readCount={readCount} visible={matched.length} total={articles.length} />

      <button onClick={() => setPopularOnly(!popularOnly)}>
        {popularOnly ? "전체 보기" : "인기만 보기"}
      </button>

      {/* 과제 4 — 목록은 NewsList 가 그립니다. 비었을 때도 NewsList 가 고릅니다 */}
      <NewsList articles={matched} onRead={notify} />
    </div>
  );
}

export default App;
