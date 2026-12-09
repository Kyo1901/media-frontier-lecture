/* ============================================================
   실습 ① · ② — App.jsx

   🔴 이 파일은 «지난 시간 정답» 그대로입니다 — ★ 까지 전부.
      읽음 · 읽음 수 · 취소(3일차) · 조회수 높은 순 · 배지 셋 · NewsList(4일차)
      · 검색 · 섹션 · 인기만 · <form> · 초기화(5일차) · 탭 이름 · 자동 갱신 · 머리말 「· N초」(6일차)
      다 끝낸 사람은 자기 파일을 그대로 쓰십시오. 못 끝낸 사람만 덮어쓰고,
      자기 파일은 App.내것.jsx 처럼 다른 이름으로 남기십시오.
   오늘은 데이터가 오는 곳 하나를 바꿉니다 — import 줄 → 주소로 받기(fetch).

   🔴 먼저 할 일 — 같은 폴더의 articles.json 을 여러분 프로젝트의 «public/» 에 두십시오 (5번 슬라이드).
      src/ 가 아닙니다. public/ 에 있어야 주소로 «받아집니다».

   ── 실습 ① (35분) ─────────────────────────────────────────
   [1] 아래 import { articles } 줄을 «지우고», function App 안 맨 위에
         const [articles, setArticles] = useState([]);
       그 아래에 10번 슬라이드의 useEffect — async function load 를 안에 만들어 부르는 꼴 ([2] 의 1초 줄이 그 안에 들어갑니다 · useEffect 는 맨 위 import 에 이미 있습니다)
       🔴 import 줄은 지우십시오 — 안 지워도 화면은 돌지만, 더는 안 쓰는 줄이 남습니다
   [2] 🔴 11번 슬라이드의 «1초 줄»을 넣고, 받는 동안 「불러오는 중…」 을 보인다 (로딩 상태 — 14번)
       확인했으면 1초 줄은 지우십시오
   [3] 🔴 useEffect(async () => …) 로 «한 번» 해 보고 F12 콘솔을 본다 — 확인했으면 되돌리십시오
   ★[4] 받는 동안 머리말의 「0 / 0」 대신 「…」 — Header.jsx 맨 위 주석을 보십시오

   ── 따라 치기 (20분 · 3차시) ─────────────────────────────
   [1] 20번 슬라이드의 아홉 줄을 load 안에 — 맨 위 상태 셋(articles · loading · error)과 함께
   [2] 22번처럼 화면을 셋으로 — return 안의 <NewsList … /> 줄 자리에 {body}
   [3] 🔴 파일 이름을 일부러 틀리게 — 화면의 오류 글자 · 콘솔의 r.ok · r.status
   ★[4] setLoading(false) 를 finally 에서 try 끝으로 옮기고 다시 [3] — 무엇이 남습니까 (되돌리십시오)

   ── 실습 ② (35분) ─────────────────────────────────────────
   [1] 🔴 «오류 화면»에 「다시 시도」 단추 — 누르면 다시 받는다
       (🔴 슬라이드에 코드가 없습니다. 6일차 — useEffect 는 «무엇이 바뀌면» 다시 돕니까.
        다시 받을 때도 처음처럼 로딩을 켜고 오류를 비웁니다)
   [2] public/articles.json 이름을 바꾸고 오류 화면이 안 나오면 새로고침(F5) → 되돌리고, 오류 화면이면 [다시 시도]
   [3] [2] 의 오류 화면에서 자동 갱신을 켜 보기 — 실패한 채로도 초는 오릅니까
   ★[4] 「다시 시도」를 목록 위에도 하나 더 두고, 카드를 읽은 뒤 눌러 본다 — 머리말과 카드 (되돌리십시오)

   🔴 로딩은 «finally» 에서 끄십시오. 안 끄면 실패했을 때 영원히 「불러오는 중」입니다.
   ============================================================ */

import { useState, useEffect } from 'react';
import Header from './Header.jsx';
import NewsList from './NewsList.jsx';
import AutoRefresh from './AutoRefresh.jsx';
import { articles } from './articles.js';   /* 🔴 실습 ① [1] 에서 지우는 줄 */

function App() {
  const [readCount, setReadCount] = useState(0);
  const notify = (delta) => setReadCount((x) => x + delta);
  const [search, setSearch] = useState("");
  const [section, setSection] = useState("");
  const [popularOnly, setPopularOnly] = useState(false);
  const [isOn, setIsOn] = useState(false);
  const [seconds, setSeconds] = useState(0);

  const sorted = [...articles].sort((a, b) => b.views - a.views);

  /* 🔴 거르는 «코드»는 여기 한 군데뿐입니다 — 조건들을 차례로 «모두» 거칩니다(꺼진 조건은 전부 통과). 상태가 늘면 줄이 하나 붙을 뿐입니다. */
  const matched = sorted
    .filter((a) => search === "" || a.title.includes(search))
    .filter((a) => section === "" || a.section === section)
    .filter((a) => !popularOnly || a.views > 3000);

  /* 🔴 (6일차 실습 ①) 탭 이름은 화면(JSX) «밖»의 일이라 useEffect 를 씁니다.
     검색이 바뀔 때만 돕니다 — 읽음 · 섹션 · 인기만 · 초가 바뀌어도 이 effect 는 건너뜁니다 */
  useEffect(() => {
    document.title = search === "" ? "뉴스 목록" : `검색: ${search}`;
    console.log("[제목]", document.title);
  }, [search]);

  /* (6일차 실습 ②) AutoRefresh 가 1초마다 부를 함수. (x) => x + 1 — 3일차 「값은 사진」 */
  const increase = () => setSeconds((x) => x + 1);
  /* 🔴 「함수를 props 로 내려보내면 그릴 때마다 새로 만들어진다」는 사정이 있습니다 —
     15일차(성능)의 몫입니다. 오늘은 AutoRefresh 의 의존성을 [] 로 두면 그만입니다. */

  /* ★[4](5일차) — 거르는 셋만 되돌립니다. 읽음 수 · 초는 거르기가 아닙니다 */
  function reset() {
    setSearch("");
    setSection("");
    setPopularOnly(false);
  }

  return (
    <div>
      <Header readCount={readCount} visible={matched.length} total={articles.length} seconds={seconds} />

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

      {/* (6일차 실습 ②) 폼 «밖». 끄면 AutoRefresh 가 화면에서 «사라지고», 사라질 때 정리 함수가 돕니다 */}
      <button type="button" onClick={() => setIsOn(!isOn)}>
        {isOn ? "자동 갱신 끄기" : "자동 갱신 켜기"}
      </button>
      {isOn ? <AutoRefresh increase={increase} /> : null}

      <NewsList articles={matched} onRead={notify} />
    </div>
  );
}

export default App;
