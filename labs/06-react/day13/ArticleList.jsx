/* ============================================================
   13일차 출발 — 12일차 정답 그대로
   ============================================================ */


import { useState, useEffect } from 'react';
import Header from './Header.jsx';
import NewsList from './NewsList.jsx';
import AutoRefresh from './AutoRefresh.jsx';
import { useArticleContext } from './ArticleContext.jsx';
import TopThree from './TopThree.jsx';
import SearchForm from './SearchForm.jsx';

const SECTIONS = ["정치", "경제", "문화", "스포츠", "사회"];

function ArticleList() {
  /* 🔴 (11일차 실습 ① [3]) 10일차 훅 두 줄이 한 줄로. 가져오는 것도 검색도 «Context»에서 (11일차 11 · 18번) */
  const { articles, loading, error, reload, search, onType, clear, readIds } = useArticleContext();
  const [section, setSection] = useState("");
  const [popularOnly, setPopularOnly] = useState(false);
  const [isOn, setIsOn] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [sort, setSort] = useState("최신");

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

  /* 섹션별 건수 — 거르기와 상관없이 가져온 «전체»에서 셉니다 */
  const countOf = (s) => articles.filter((a) => a.section === s).length;

  /* (6일차) 탭 이름 — 검색이 바뀔 때만 */
  useEffect(() => {
    document.title = search === "" ? "뉴스 목록" : `검색: ${search}`;
    console.log("[제목]", document.title);
  }, [search]);

  /* (6일차) AutoRefresh 가 1초마다 부를 함수 */
  const increase = () => setSeconds((x) => x + 1);

  /* ★[4](5일차) 거르는 셋 + 제작 ① [3] 정렬까지 넷을 되돌립니다. 🔴 검색은 useSearch 가 준 clear 로 (8일차 실습 ② [2]) */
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
      {/* 실습 ① 단계 4 — 이 버튼에 className="btn" */}
      <button type="button" onClick={reload}>다시 시도</button>
    </div>
  );
  else body = (
    <div>
      {/* 12일차 실습 ② [4] — 성공한 뒤에도 다시 가져오기 · 🔴 13일차 실습 ① 단계 4 — 이 버튼에도 className="btn" */}
      <button type="button" onClick={reload}>새로 받기</button>
      <TopThree articles={articles} />
      <NewsList articles={matched} />
    </div>
  );

  return (
    <div>
      {/* (7일차 실습 ① ★[4]) 가져오는 동안 머리말은 「…」 */}
      {/* (11일차 실습 ② [6]) 읽은 수는 Context 의 readIds 에서 셉니다 */}
      <Header readCount={readIds.length} visible={matched.length} total={articles.length}
              seconds={seconds} loading={loading} />

      <SearchForm search={search} onType={onType} sections={SECTIONS} countOf={countOf}
        section={section} onSection={(e) => setSection(e.target.value)}
        sort={sort} onSort={(e) => setSort(e.target.value)}
        popularOnly={popularOnly} onTogglePopular={() => setPopularOnly(!popularOnly)}
        onReset={reset} />

      {/* 🔴 13일차 실습 ① 단계 4 — 이 버튼에도 className="btn" */}
      <button type="button" onClick={() => setIsOn(!isOn)}>
        {isOn ? "자동 갱신 끄기" : "자동 갱신 켜기"}
      </button>
      {isOn ? <AutoRefresh increase={increase} /> : null}

      {body}
    </div>
  );
}

export default ArticleList;
