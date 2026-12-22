/* ============================================================
   16일차 스타일 끝낸 출발(14:38 에 갈아타는 폴더) = 16일차 출발 + 실습 스타일 완성
   제작 ② 단계 1 — 섹션(section · onSection)도 주소로. 기본값 "" 은 빼고, 바꿀 때 q · sort 를 같이 넘깁니다
   🔴 돌려주는 이름(search · onType · clear)은 13일차와 «같습니다» — 속만 useState → 주소로 (12일차 useArticles 와 같은 일).
      정렬(sort · onSort)이 둘 늘었습니다.
   🔴 처음 값은 이제 «주소»가 정합니다 — 8일차 ★[4] 의 매개변수(initialState)는 뺐습니다.
   ============================================================ */

import { useSearchParams } from 'react-router';

export function useSearch() {
  const [searchParams, setSearchParams] = useSearchParams();
  /* 🔴 get 은 없으면 null — ?? "" (14일차 7번) */
  const search = searchParams.get('q') ?? "";
  const sort = searchParams.get('sort') ?? "최신";
  const section = searchParams.get('section') ?? "";   /* 제작 ② 단계 1 */

  /* 🔴 하나만 바꿔도 나머지를 «같이» 넘깁니다 — setSearchParams 는 주소를 통째로 새로 씁니다(14일차 12번).
     기본값(빈 검색어 · 「최신」)은 «넣지 않습니다» — 주소가 짧아야 읽고 건네주기 좋습니다.
     delete 를 쓰지 않고 «넣을 것만 넣는» 쪽으로 — 배운 것만으로 됩니다. */
  function toQuery(changes) {
    const merged = { q: search, sort, section, ...changes };
    const next = {};
    if (merged.q) next.q = merged.q;
    if (merged.sort !== "최신") next.sort = merged.sort;
    if (merged.section) next.section = merged.section;   /* 제작 ② — 기본값 ""(전체)은 넣지 않습니다 */
    setSearchParams(next, { replace: true });   /* ★ — 한 글자마다 «뒤로»가 쌓이지 않게 */
  }

  return {
    search, sort, section,
    onType: (e) => toQuery({ q: e.target.value }),
    onSort: (e) => toQuery({ sort: e.target.value }),
    onSection: (e) => toQuery({ section: e.target.value }),   /* 제작 ② 단계 1 */
    clear: () => setSearchParams({}, { replace: true }),   /* 🔴 주소를 통째로 비움 — 검색 · 정렬 · 섹션 한꺼번에(초기화) */
  };
}
