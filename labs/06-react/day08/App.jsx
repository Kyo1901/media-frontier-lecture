/* ============================================================
   실습 ① · ② — App.jsx

   🔴 이 파일은 «지난 시간 정답» 그대로입니다 — ★ 까지 전부.
      6일차까지의 것(읽음 · 정렬 · 배지 셋 · NewsList · 검색 · 섹션 · 인기만 · 초기화 · 탭 이름 · 자동 갱신)
      + 7일차(주소로 받기 · 로딩 · 오류 · 「다시 시도」 · 머리말 「…」).
      다 끝낸 사람은 자기 파일을 그대로 쓰십시오. 못 끝낸 사람만 덮어쓰고,
      자기 파일은 App.내것.jsx 처럼 다른 이름으로 남기십시오.
   🔴 articles.json 은 어제처럼 «public/» 에 있어야 합니다.
   오늘은 고치지 않고 «옮기는» 날입니다 — 아래 ✂ 사이(상태 넷 + 받기 effect)를 useArticles.js 로.
   1차시에 «따라치기»(8~13번 슬라이드) — 같은 폴더의 따라치기/ 두 파일로 옮기는 순서를 먼저 익히고, 2차시 첫머리(15번)에 App 에 붙인 네 줄을 지웁니다.

   ── 실습 ① (22분) ─────────────────────────────────────────
   [1] 같은 폴더의 useArticles.js 를 src/ 에 두고, 아래 ✂ 사이를 그 함수 안으로 «그대로» 옮긴다 (16번 슬라이드)
   [2] useArticles 맨 끝에서 App 이 쓰는 넷을 돌려준다 — articles · loading · error · reload (18번 — reload 는 reload: () => … 꼴로 «만들어» 돌려준다)
   [3] App 에서 한 줄로 받고, 「다시 시도」 단추를 onClick={reload} 로 (19번)
       🔴 맨 위 import { useState, useEffect } 는 지우지 마십시오 — 아래 상태들과 탭 이름 effect 가 아직 씁니다
   [4] public/articles.json 이름을 바꿔 새로고침 → 오류 화면 → 되돌리고 「다시 시도」 — 목록이 돌아옵니까
   ★[5] 이 파일이 몇 줄 줄었는지 센다 (주석 · 빈 줄 빼고)

   ── 실습 ② (22분 · 3차시) ─────────────────────────────────
   [1] 검색을 useSearch 훅으로 — 새 파일 src/useSearch.js (useArticles.js 를 본떠서)
   [2] 돌려줄 것은 App 이 검색에 쓰는 것 — 값 · 칠 때 · 비울 때 (아래 reset 도 검색을 씁니다) — 🔴 이름은 search · onType · clear (월요일 · 10 · 11일차가 이 이름으로 이어집니다)
   [3] 「초기화」가 검색창을 비우는지 · 탭 이름이 바뀌는지 확인
   ★[4] useSearch 가 처음 값을 받게 — useSearch("예산") 으로 띄워 보고 되돌린다
   ============================================================ */

import { useState, useEffect } from 'react';
import Header from './Header.jsx';
import NewsList from './NewsList.jsx';
import AutoRefresh from './AutoRefresh.jsx';

function App() {
  /* ✂ 여기부터 — 실습 ① 에서 useArticles.js 로 «그대로» 옮길 줄 (상태 넷 + 받기 effect · 7일차 실습 ① · ②) */
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);      /* (7일차 실습 ② [1]) 「다시 시도」가 이 값을 올립니다 */

  useEffect(() => {
    /* 🔴 async 를 useEffect 에 «바로» 붙이면 안 됩니다 — 안에 만들어 부릅니다(7일차 8 · 9번) */
    async function load() {
      setLoading(true);
      setError("");
      try {
        const r = await fetch('./articles.json');
        /* 🔴 fetch 는 404 에도 «안 터집니다» (JS 8일차) — 직접 봐야 합니다 */
        if (!r.ok) throw new Error(`서버가 ${r.status} 를 돌려줬습니다`);
        const list = await r.json();
        setArticles(list);
        console.log("[받음]", list.length);
      } catch (e) {
        setError(e.message);
        console.log("[오류]", e.message);
      } finally {
        /* 🔴 성공하든 실패하든 로딩은 끕니다(7일차 19번) */
        setLoading(false);
      }
    }
    load();
  }, [retry]);
  /* ✂ 여기까지 — 위 줄들(주석 · 빈 줄 빼고 23 줄)이 실습 ① 에서 useArticles.js 로 갑니다 */

  const [readCount, setReadCount] = useState(0);
  const notify = (delta) => setReadCount((x) => x + delta);
  const [search, setSearch] = useState("");   /* 실습 ② 에서 useSearch() 한 줄로 */
  const [section, setSection] = useState("");
  const [popularOnly, setPopularOnly] = useState(false);
  const [isOn, setIsOn] = useState(false);
  const [seconds, setSeconds] = useState(0);

  /* 받아 온 articles 에 «그대로» 걸립니다 — 처음엔 빈 배열, 받으면 6건 */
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

  /* ★[4](5일차) — 거르는 셋만 되돌립니다. 🔴 실습 ② — 검색을 useSearch 로 빼면 여기 setSearch("") 도 바뀝니다 */
  function reset() {
    setSearch("");
    setSection("");
    setPopularOnly(false);
  }

  /* 🔴 화면은 셋 중 하나 — 갈래가 셋이면 if, return 위에서 변수에 (4일차 · 7일차 22번) */
  let body;
  if (loading) body = <p className="loading">불러오는 중…</p>;
  else if (error !== "") body = (
    <div className="error">
      <p>{error}</p>
      {/* 🔴 실습 ① [3] — 이 onClick 을 reload 로 */}
      <button type="button" onClick={() => setRetry((x) => x + 1)}>다시 시도</button>
    </div>
  );
  else body = <NewsList articles={matched} onRead={notify} />;

  return (
    <div>
      {/* (7일차 실습 ① ★[4]) 받는 동안 머리말은 「…」 */}
      <Header readCount={readCount} visible={matched.length} total={articles.length}
              seconds={seconds} loading={loading} />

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

      <button type="button" onClick={() => setIsOn(!isOn)}>
        {isOn ? "자동 갱신 끄기" : "자동 갱신 켜기"}
      </button>
      {isOn ? <AutoRefresh increase={increase} /> : null}

      {body}
    </div>
  );
}

export default App;
