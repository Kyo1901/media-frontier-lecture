/* ============================================================
   실습 ① · ② — App.jsx

   🔴 이 파일은 «지난 시간 정답» 그대로입니다 — ★ 까지 전부.
      읽음 · 읽음 수 · 취소(3일차) · 조회수 높은 순 · 배지 셋 · NewsList(4일차)
      · 검색 · 섹션 · 인기만 «셋이 함께» · <form> + preventDefault · 초기화(5일차 ★[4])
      다 끝낸 사람은 자기 파일을 그대로 쓰십시오. 못 끝낸 사람만 덮어쓰고,
      자기 파일은 App.내것.jsx 처럼 다른 이름으로 남기십시오.
   오늘은 여기에 «그린 뒤에 할 일»(useEffect)을 붙입니다.

   ── 실습 ① (40분) ─────────────────────────────────────────
   [1] 검색어가 바뀔 때마다 «탭 이름»을 바꾼다 — 맨 위 import 에 useEffect 를 더하고
         useEffect(() => {
           document.title = `검색: ${search}`;
         }, [search]);
   [2] useEffect 안에 console.log 를 넣고 «언제 도는지» 본다
       🔴 「읽음」 · 섹션 · 「인기만 보기」를 눌러도 찍힙니까?
       🔴 「두 번 찍혀요」는 고장이 아닙니다 — 10번 슬라이드를 보십시오
   [3] 🔴 의존성 배열을 «지워 보고» 같은 것을 다시 눌러 본다 — 무엇이 달라집니까
       확인했으면 «바로» 되돌리십시오
   [4] 🔴 검색어가 비면 제목을 「뉴스 목록」으로 (5번 슬라이드에 없는 줄입니다 — 직접)

   ── 따라 치기 (20분 · 3차시) ── AutoRefresh.jsx 맨 위 주석을 보십시오

   ── 실습 ② (40분) ─────────────────────────────────────────
   [1] 「자동 갱신 켜기 / 끄기」 단추 — 켜면 AutoRefresh 가 화면에 붙고, 끄면 떨어진다
         const [isOn, setIsOn] = useState(false);
         {isOn ? <AutoRefresh increase={increase} /> : null}
       단추는 폼 «밖», NewsList 위에 둡니다 (4일차 조건부 그대로)
   [2] 🔴 끄면 숫자가 «멈추는지» 본다 — 그다음 AutoRefresh 의 정리 줄(return () => clearInterval(id))을 지우고
       다시 켰다 끈다 (확인했으면 되돌리십시오)
   [3] 🔴 「사라질 때」를 본다 — NewsCard.jsx 맨 위 import 에 useEffect 를 더하고, return 위에
         useEffect(() => {
           return () => console.log("[사라짐]", title);
         }, []);
       를 넣고 F12 콘솔을 지운 뒤 「인기만 보기」 — 어느 카드가 찍힙니까?
       「전체 보기」로 돌아온 카드의 «읽음»은? (확인했으면 그 effect 와 import 의 useEffect 를 지우십시오)
   ★[4] 몇 초째인지 머리말 «맨 뒤»에 — 뉴스 목록 · 읽음 0 · 6 / 6 · 3초
        (따라 치기의 <p>{seconds}초</p> 는 지웁니다)

   🔴 [2] 가 오늘의 핵심입니다. 끄고 나서도 숫자가 오르면 정리가 없는 것입니다.
   ============================================================ */

import { useState } from 'react';
import Header from './Header.jsx';
import NewsList from './NewsList.jsx';
import { articles } from './articles.js';

function App() {
  const [readCount, setReadCount] = useState(0);
  const notify = (delta) => setReadCount((x) => x + delta);
  const [search, setSearch] = useState("");
  const [section, setSection] = useState("");
  const [popularOnly, setPopularOnly] = useState(false);

  const sorted = [...articles].sort((a, b) => b.views - a.views);

  /* 🔴 거르는 «코드»는 여기 한 군데뿐입니다 — 조건들을 차례로 «모두» 거칩니다(꺼진 조건은 전부 통과). 상태가 늘면 줄이 하나 붙을 뿐입니다. */
  const matched = sorted
    .filter((a) => search === "" || a.title.includes(search))
    .filter((a) => section === "" || a.section === section)
    .filter((a) => !popularOnly || a.views > 3000);

  /* ★[4] — 거르는 셋만 되돌립니다. 읽음 수는 거르기가 아닙니다 */
  function reset() {
    setSearch("");
    setSection("");
    setPopularOnly(false);
  }

  return (
    <div>
      <Header readCount={readCount} visible={matched.length} total={articles.length} />

      {/* 🔴 form 안의 단추는 기본이 «제출»입니다 — preventDefault 로 막고, 제출이 아닌 단추는 type="button" */}
      <form onSubmit={(e) => e.preventDefault()}>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="제목 검색" />

        <select value={section} onChange={(e) => setSection(e.target.value)}>
          <option value="">전체</option>
          <option value="정치">정치</option>
          <option value="경제">경제</option>
          <option value="스포츠">스포츠</option>
        </select>

        <button type="button" onClick={() => setPopularOnly(!popularOnly)}>
          {popularOnly ? "전체 보기" : "인기만 보기"}
        </button>

        <button type="button" onClick={reset}>초기화</button>
      </form>

      <NewsList articles={matched} onRead={notify} />
    </div>
  );
}

export default App;
