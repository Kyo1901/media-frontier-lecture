/* useSearch — 8일차 정답 그대로입니다
   🔴 돌려주는 셋은 App 이 검색에 쓰는 곳을 센 것입니다 —
      search(검색창 value · 거르기 · 탭 이름) · onType(검색창 onChange) · clear(초기화 reset).
      10 · 11일차가 이 이름 그대로 씁니다.
   ★[4] — 훅도 매개변수를 받습니다(기본값 "" — JS 2일차). App 쪽은 useSearch() 로 되돌립니다. */

import { useState } from 'react';

export function useSearch(initialState = "") {
  const [search, setSearch] = useState(initialState);
  return { search, onType: (e) => setSearch(e.target.value), clear: () => setSearch("") };
}
