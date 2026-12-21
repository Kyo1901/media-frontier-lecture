/* 14일차 출발 — 13일차 정답 그대로
   🔴 제작 ① 단계 2 — 속을 useSearchParams 로 바꿉니다. 돌려주는 이름(search · onType · clear)은 «그대로» —
      부르는 쪽(ArticleList)은 거의 안 고칩니다 (12일차 useArticles 와 같은 일).
      const search = searchParams.get('q') ?? "";   ← 🔴 ?? "" 를 빼면 카드가 0장입니다(7번)
      clear 는 주소를 통째로 비웁니다 — setSearchParams({}) (13번).
   🔴 단계 3 — 한글이 ㄱ가간… 으로 덧붙으면 이 파일이 아니라 App.jsx 의 <BrowserRouter> 에 한 줄입니다(10 · 11번).
   🔴 단계 4 — 정렬(sort · onSort)도 여기로. 하나를 바꿀 때 나머지를 «같이» 넘기고, 기본값은 뺍니다(12 · 13번).
      모양 — 13번 코드(toQuery). «지금 값을 다 적고» 바꿀 것만 덮어쓴 뒤, 빈 검색어 · 「최신」은 «넣지 않은» 새 객체를 넘깁니다.
      onType · onSort 가 같은 일을 하니 함수 하나로 묶어 두 곳에서 부르면 편합니다.
   🔴 이 훅은 «주소»를 읽습니다 — BrowserRouter 안쪽 화면(ArticleList)에서만 부릅니다(14번).
   🔴 제작 ② 단계 1 — 섹션(section · onSection)도 여기로. 기본값 "" 은 빼고, 바꿀 때 q · sort 를 같이 넘깁니다(13번). */

import { useState } from 'react';

export function useSearch(initialState = "") {
  const [search, setSearch] = useState(initialState);
  return { search, onType: (e) => setSearch(e.target.value), clear: () => setSearch("") };
}
