/* ============================================================
   16일차 스타일 끝낸 출발(14:38 에 갈아타는 폴더) = 16일차 출발 + 실습 스타일 완성
   제작 ④ 단계 1~3 — 섹션 목록(SECTIONS)을 map · 섹션마다 filter(…).length · «전체» 기사로 셉니다(검색해도 그대로)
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

  /* 제작 ④ 단계 1~3 — 섹션마다 기사 수. 센 숫자는 state 가 아닙니다 · 그릴 때 계산합니다 (6일차 19번) */
  const counts = SECTIONS.map((s) => s + " " + countOf(s)).join(" · ");

  /* ★ 제작 ④ 기자별로 묶기 (배운 문법만: forEach · includes · 전개 · filter) */
  let reporters = [];
  articles.forEach((a) => {
    if (!reporters.includes(a.reporter)) reporters = [...reporters, a.reporter];
  });

  /* 같은 일을 하는 다른 꼴 (기존 답)
     const byReporter = articles.reduce(
       (acc, a) => ({ ...acc, [a.reporter]: [...(acc[a.reporter] ?? []), a.title] }),
       {}
     );
     Object.entries(byReporter).map(([reporter, titles]) => …)

     다른 점: 아직 배우지 않은 문법이 들어 있습니다.
       reduce 로 «객체»에 쌓기 (JS 4일차 15번에서는 합계만 쌓았습니다)
       계산된 키 { [a.reporter]: … }  (변수 값을 키 이름으로 씀)
       Object.entries  (객체를 [키, 값] 쌍의 배열로 바꿈)
     결과(기자 이름과 그 기자의 기사 제목)는 위 코드와 같습니다 (운영안 실측 M-15g). */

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
      {/* 제작 ④ — 섹션별 기사 수 */}
      <p className="counts">{counts}</p>
      <TopThree articles={articles} />
      <NewsList articles={shown} />
      {/* ★ 제작 ④ — 기자별로 묶기 (카드가 아닌 글자 목록) */}
      <ul className="reporters">
        {reporters.map((r) => (
          <li key={r}>
            {r}
            <ul>
              {articles.filter((a) => a.reporter === r).map((a) => <li key={a.id}>{a.title}</li>)}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div>
      {/* (7일차 실습 ① ★[4]) 가져오는 동안 머리말은 「…」 */}
      {/* (11일차 실습 ② [6]) 읽은 수는 Context 의 readIds 에서 셉니다 */}
      <Header readCount={readIds.length} visible={matched.length} total={articles.length}
              seconds={seconds} loading={loading} />

      {/* 16일차 실습 스타일 완성 단계 2 : 왼쪽은 검색, 오른쪽 끝은 버튼 둘 */}
      <div className="toolbar">
        <SearchForm search={search} onType={onType} sections={SECTIONS} countOf={countOf}
          section={section} onSection={onSection}
          sort={sort} onSort={onSort}
          popularOnly={popularOnly} onTogglePopular={() => setPopularOnly(!popularOnly)}
          onReset={reset} />

        <div className="actions">
          <button type="button" className="btn" onClick={() => setIsOn(!isOn)}>
            {isOn ? "자동 갱신 끄기" : "자동 갱신 켜기"}
          </button>
          {isOn ? <AutoRefresh increase={increase} /> : null}
          {/* body 안에 있던 버튼입니다. 밖으로 나왔으니 «가져온 뒤»에만 보이게 조건을 붙입니다 */}
          {!loading && error === "" && <ReloadButton>새로 받기</ReloadButton>}
        </div>
      </div>

      {body}
    </div>
  );
}

export default ArticleList;
