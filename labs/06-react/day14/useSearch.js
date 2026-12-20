/* 14일차 출발 — 13일차 정답 그대로
   🔴 제작 ① 단계 2 — 속을 useSearchParams 로 바꿉니다. 돌려주는 이름(search · onType · clear)은 «그대로» —
      부르는 쪽(ArticleList)은 거의 안 고칩니다 (12일차 useArticles 와 같은 일).
      const search = searchParams.get('q') ?? "";   ← 🔴 ?? "" 를 빼면 카드가 0장입니다(6번)
   🔴 단계 3 — 정렬(sort · onSort)도 여기로. 하나를 바꿀 때 나머지를 «같이» 넘기고, 기본값은 뺍니다(7번).
      모양 — 12일차 21번처럼 «지금 값을 다 적고» 바꿀 것만 덮어쓴 뒤, 빈 검색어 · 「최신」은 «넣지 않은» 새 객체를 넘깁니다.
      onType · onSort 가 같은 일을 하니 함수 하나로 묶어 두 곳에서 부르면 편합니다.
   🔴 이 훅은 «주소»를 읽습니다 — BrowserRouter 안쪽 화면(ArticleList)에서만 부릅니다(8번).
   🔴 제작 ② 단계 1 — 섹션(section · onSection)도 여기로. 기본값 "" 은 빼고, 바꿀 때 q · sort 를 같이 넘깁니다(7번). */

import { useState } from 'react';

export function useSearch(initialState = "") {
  const [search, setSearch] = useState(initialState);
  return { search, onType: (e) => setSearch(e.target.value), clear: () => setSearch("") };
}
