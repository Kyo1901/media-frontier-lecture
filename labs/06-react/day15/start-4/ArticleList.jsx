/* ============================================================
   15일차 제작 ④ 출발 = 제작 ③ 정답
   제작 ③ 단계 3 — 목록을 «즐겨찾기 먼저 + 나머지»로 (filter 둘을 펼쳐 잇기 · JS 4일차 9번 · JS 3일차 16번)
   제작 ② 단계 2 — 섹션 useState 를 지우고 useSearch 의 section · onSection 을 씁니다
   ============================================================ */


import { useState, useEffect } from 'react';
import Header from './Header.jsx';
import NewsList from './NewsList.jsx';
import AutoRefresh from './AutoRefresh.jsx';
import { useArticleContext } from './ArticleContext.jsx';
import TopThree from './TopThree.jsx';
import ReloadButton from './ReloadButton.jsx';
import SearchForm from './SearchForm.jsx';
import { useSearch } from './useSearch.js';

const SECTIONS = ["정치", "경제", "문화", "스포츠", "사회"];

function ArticleList() {
  /* 🔴 (11일차) 가져오는 것 · 읽음은 «Context»에서. (14일차 제작 ① [1]) 검색은 Context 에서 나와 여기서 — 주소를 읽으려면 라우터 «안»이어야 합니다 */
  const { articles, loading, error, readIds, favIds } = useArticleContext();
  const { search, onType, sort, onSort, section, onSection, clear } = useSearch();   /* 제작 ② 단계 2 — 섹션도 주소에서 */
  const [popularOnly, setPopularOnly] = useState(false);
  const [isOn, setIsOn] = useState(false);
  const [seconds, setSeconds] = useState(0);

  /* 가져온 articles 에 «그대로» 걸립니다 — 처음엔 빈 배열, 가져오면 6건 */
  const sorted = [...articles].sort((a, b) =>
    sort === "조회"
      ? b.views - a.views
      : b.published.localeCompare(a.published));

  /* 🔴 거르는 «코드»는 여기 한 군데뿐입니다 — 조건들을 차례로 «모두» 거칩니다(꺼진 조건은 전부 통과). 상태가 늘면 줄이 하나 붙을 뿐입니다. */
  const matched = sorted
    .filter((a) => search === "" || a.title.includes(search))
    .filter((a) => section === "" || a.section === section)
    .filter((a) => !popularOnly || a.views > 3000);

  /* 제작 ③ 단계 3 — 즐겨찾기 먼저 + 나머지. 순서만 바뀌고 건수는 matched 그대로입니다 */
  const shown = [...matched.filter((a) => favIds.includes(a.id)), ...matched.filter((a) => !favIds.includes(a.id))];

  /* 섹션별 건수 — 거르기와 상관없이 가져온 «전체»에서 셉니다 */
  const countOf = (s) => articles.filter((a) => a.section === s).length;

  /* ★ 제작 ④ 기자별로 묶기 (선택)
     1. 빈 배열 reporters 를 let 으로 만든다
     2. articles.forEach 로 돌며, reporters 에 그 기자가 없으면(includes) 전개로 하나 더한다  (JS 4일차 6번 · 11일차 21번 · JS 3일차 16번)
     3. reporters.map 으로 기자마다 <li>, 그 안에서 articles.filter 로 그 기자 기사 제목만  (JS 4일차 9번)
     카드(NewsCard)는 쓰지 않습니다. 글자 목록입니다 */

  /* (6일차) 탭 이름 — 검색이 바뀔 때만 */
  useEffect(() => {
    document.title = search === "" ? "뉴스 목록" : `검색: ${search}`;
    console.log("[제목]", document.title);
  }, [search]);

  /* (6일차) AutoRefresh 가 1초마다 부를 함수 */
  const increase = () => setSeconds((x) => x + 1);

  /* ★[4](5일차) 거르는 것을 되돌립니다. 🔴 검색 · 정렬 · 섹션은 주소에 있으니 clear() 가 주소를 통째로 비웁니다 (제작 ① [3] · 제작 ② 단계 3) */
  function reset() {
    clear();
    setPopularOnly(false);
  }

  /* 🔴 화면은 셋 중 하나 — 갈래가 셋이면 if, return 위에서 변수에 (4일차 · 7일차 22번) */
  let body;
  if (loading) body = <p className="loading">불러오는 중…</p>;
  else if (error !== "") body = (
    <div className="error">
      <p>{error}</p>
      <ReloadButton>다시 시도</ReloadButton>
    </div>
  );
  else body = (
    <div>
      {/* 실습 ① [4] <button type="button" className="btn" onClick={reload}>…  ★[8] 두 곳이 같은 모양 · 같은 일 → 컴포넌트 하나로 (13일차 18번 「두 곳 이상」) */}
      <ReloadButton>새로 받기</ReloadButton>
      <TopThree articles={articles} />
      <NewsList articles={shown} />
    </div>
  );

  return (
    <div>
      {/* (7일차 실습 ① ★[4]) 가져오는 동안 머리말은 「…」 */}
      {/* (11일차 실습 ② [6]) 읽은 수는 Context 의 readIds 에서 셉니다 */}
      <Header readCount={readIds.length} visible={matched.length} total={articles.length}
              seconds={seconds} loading={loading} />

      <SearchForm search={search} onType={onType} sections={SECTIONS} countOf={countOf}
        section={section} onSection={onSection}
        sort={sort} onSort={onSort}
        popularOnly={popularOnly} onTogglePopular={() => setPopularOnly(!popularOnly)}
        onReset={reset} />

      <button type="button" className="btn" onClick={() => setIsOn(!isOn)}>
        {isOn ? "자동 갱신 끄기" : "자동 갱신 켜기"}
      </button>
      {isOn ? <AutoRefresh increase={increase} /> : null}

      {body}
    </div>
  );
}

export default ArticleList;
