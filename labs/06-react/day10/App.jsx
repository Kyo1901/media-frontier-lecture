/* ============================================================
   10일차 출발 — App.jsx (= 9일차 정답 그대로)
   이미 되는 것: 검색 · 섹션 다섯(건수) · 정렬 · 인기만 · 초기화 · 많이 본 셋 · 읽음 · 자동 갱신 · 다시 시도 · 검색 폼(SearchForm.jsx)
   오늘 이 파일에서 할 일 (슬라이드 14 · 17번)
     [2] 새 파일 ArticleList.jsx 에 이 파일을 «통째로» 붙여 넣고,
         이름 둘(function App · export default App)을 ArticleList 로
     [3] 이 파일은 틀(function App() { return ( … ); } · export default App)은 두고,
         import 와 return 안을 라우터로 — Route 둘 (9번) · 나중에 path="*" (25번, 실습 ② [7])
   ============================================================ */

import { useState, useEffect } from 'react';
import Header from './Header.jsx';
import NewsList from './NewsList.jsx';
import AutoRefresh from './AutoRefresh.jsx';
import { useArticles } from './useArticles.js';
import { useSearch } from './useSearch.js';
import TopThree from './TopThree.jsx';
import SearchForm from './SearchForm.jsx';

const SECTIONS = ["정치", "경제", "문화", "스포츠", "사회"];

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
  const [sort, setSort] = useState("최신");

  /* 받아 온 articles 에 «그대로» 걸립니다 — 처음엔 빈 배열, 받으면 6건 */
  const sorted = [...articles].sort((a, b) =>
    sort === "조회"
      ? b.views - a.views
      : b.published.localeCompare(a.published));

  /* 🔴 거르는 «코드»는 여기 한 군데뿐입니다 — 조건들을 차례로 «모두» 거칩니다(꺼진 조건은 전부 통과). 상태가 늘면 줄이 하나 붙을 뿐입니다. */
  const matched = sorted
    .filter((a) => search === "" || a.title.includes(search))
    .filter((a) => section === "" || a.section === section)
    .filter((a) => !popularOnly || a.views > 3000);

  /* 섹션별 건수 — 거르기와 상관없이 받은 «전체»에서 셉니다 */
  const countOf = (s) => articles.filter((a) => a.section === s).length;

  /* (6일차) 탭 이름 — 검색이 바뀔 때만 */
  useEffect(() => {
    document.title = search === "" ? "뉴스 목록" : `검색: ${search}`;
    console.log("[제목]", document.title);
  }, [search]);

  /* (6일차) AutoRefresh 가 1초마다 부를 함수 */
  const increase = () => setSeconds((x) => x + 1);

  /* ★[4](5일차) 거르는 셋 + 제작 ① [3] 정렬까지 넷을 되돌립니다. 🔴 검색은 useSearch 가 준 clear 로 (실습 ② [2]) */
  function reset() {
    clear();
    setSection("");
    setPopularOnly(false);
    setSort("최신");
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
  else body = (
    <div>
      <TopThree articles={articles} />
      <NewsList articles={matched} onRead={notify} />
    </div>
  );

  return (
    <div>
      {/* (7일차 실습 ① ★[4]) 받는 동안 머리말은 「…」 */}
      <Header readCount={readCount} visible={matched.length} total={articles.length}
              seconds={seconds} loading={loading} />

      <SearchForm search={search} onType={onType} sections={SECTIONS} countOf={countOf}
        section={section} onSection={(e) => setSection(e.target.value)}
        sort={sort} onSort={(e) => setSort(e.target.value)}
        popularOnly={popularOnly} onTogglePopular={() => setPopularOnly(!popularOnly)}
        onReset={reset} />

      <button type="button" onClick={() => setIsOn(!isOn)}>
        {isOn ? "자동 갱신 끄기" : "자동 갱신 켜기"}
      </button>
      {isOn ? <AutoRefresh increase={increase} /> : null}

      {body}
    </div>
  );
}

export default App;
