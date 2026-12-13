/* ============================================================
   React 9일차 — 중간 정리 · 뉴스 목록 앱 ① (출발 = 8일차 정답 그대로)
   이미 되는 것: 받아오기 · 로딩 · 오류 · 다시 시도 · 검색 · 섹션(셋) · 인기만 · 읽음 · 자동 갱신 · 훅 둘
   오늘 붙일 것 (슬라이드 13 · 17 · 20번)
     제작 ① [1] 정렬 고르기 — sort state("최신") + select(최신 · 조회)
            [2] 최신 → 첫 줄 의료 · 조회 → 첫 줄 미술관
            [3] 초기화가 정렬도 되돌림
     제작 ② [4] 섹션 다섯   [5] option 에 건수 — 스포츠 (2)
            [6] TopThree.jsx 를 채우고 목록 위에
     제작 ③ [7] 폼을 새 파일 SearchForm.jsx 로 — 화면은 그대로 (19번)
            ★[8] NewsList.jsx 의 key 를 i 로 바꿔 정렬해 보기 (보고 나서 되돌림)
            ★[9] 종이의 «아직 없는 것» 하나
   ============================================================ */

import { useState, useEffect } from 'react';
import Header from './Header.jsx';
import NewsList from './NewsList.jsx';
import AutoRefresh from './AutoRefresh.jsx';
import { useArticles } from './useArticles.js';
import { useSearch } from './useSearch.js';

function App() {
  /* 🔴 실습 ① — 어제 이 자리의 상태 넷 + 받기 effect 가 useArticles 로 갔습니다. 받는 넷은 App 이 쓰는 것(8일차 18번) */
  const { articles, loading, error, reload } = useArticles();

  const [readCount, setReadCount] = useState(0);
  const notify = (delta) => setReadCount((x) => x + delta);
  /* 🔴 실습 ② — 검색 상태는 useSearch 로. 자리는 어제 useState("") 가 있던 그 자리 */
  const { search, onType, clear } = useSearch();
  const [section, setSection] = useState("");
  const [popularOnly, setPopularOnly] = useState(false);
  const [isOn, setIsOn] = useState(false);
  const [seconds, setSeconds] = useState(0);

  /* 받아 온 articles 에 «그대로» 걸립니다 — 처음엔 빈 배열, 받으면 6건 */
  /* ✂ 제작 ① [1] — 지금은 조회수 고정. sort state 에 따라 둘 중 하나로 (8번) */
  const sorted = [...articles].sort((a, b) => b.views - a.views);

  /* 🔴 거르는 «코드»는 여기 한 군데뿐입니다 — 조건들을 차례로 «모두» 거칩니다(꺼진 조건은 전부 통과). 상태가 늘면 줄이 하나 붙을 뿐입니다. */
  const matched = sorted
    .filter((a) => search === "" || a.title.includes(search))
    .filter((a) => section === "" || a.section === section)
    .filter((a) => !popularOnly || a.views > 3000);

  /* (6일차) 탭 이름 — 검색이 바뀔 때만 */
  useEffect(() => {
    document.title = search === "" ? "뉴스 목록" : `검색: ${search}`;
    console.log("[제목]", document.title);
  }, [search]);

  /* (6일차) AutoRefresh 가 1초마다 부를 함수 */
  const increase = () => setSeconds((x) => x + 1);

  /* ★[4](5일차) — 거르는 셋만 되돌립니다. 🔴 검색은 useSearch 가 준 clear 로 (실습 ② [2]) */
  /* ✂ 제작 ① [3] — 정렬도 되돌립니다 */
  function reset() {
    clear();
    setSection("");
    setPopularOnly(false);
  }

  /* 🔴 화면은 셋 중 하나 — 갈래가 셋이면 if, return 위에서 변수에 (4일차 · 7일차 22번) */
  let body;
  if (loading) body = <p className="loading">불러오는 중…</p>;
  else if (error !== "") body = (
    <div className="error">
      <p>{error}</p>
      <button type="button" onClick={reload}>다시 시도</button>
    </div>
  );
  else body = <NewsList articles={matched} onRead={notify} />;

  return (
    <div>
      {/* (7일차 실습 ① ★[4]) 받는 동안 머리말은 「…」 */}
      <Header readCount={readCount} visible={matched.length} total={articles.length}
              seconds={seconds} loading={loading} />

      {/* ✂ 제작 ③ [7] — 이 <form> … </form> 을 통째로 SearchForm.jsx 로 · 여기엔 <SearchForm … /> 한 덩어리 (19번) */}
      <form onSubmit={(e) => e.preventDefault()}>
        <input value={search} onChange={onType} placeholder="제목 검색" />

        {/* ✂ 제작 ② [4][5] — 다섯을 SECTIONS.map 으로 · 글자에 건수 (15번) */}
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

      <button type="button" onClick={() => setIsOn(!isOn)}>
        {isOn ? "자동 갱신 끄기" : "자동 갱신 켜기"}
      </button>
      {isOn ? <AutoRefresh increase={increase} /> : null}

      {body}
    </div>
  );
}

export default App;
