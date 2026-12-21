/* ============================================================
   14일차 출발 — 13일차 정답 그대로
     (11일차) 실습 ① [1] ① createContext · ② Provider(제공자) · ③ 꺼내는 훅
     (11일차) 실습 ② [6] 읽음 readIds · toggleRead   [7] 지킴 줄
   🔴 데이터를 가져오는 effect 는 옮기지 않았습니다 — 10일차 훅 둘을 Provider 안에서 «한 번» 부릅니다.
      부르는 곳이 한 군데라 상태도 한 군데입니다 (11일차 3 · 11번).
   🔴 import 가 '.jsx' 인 것은 이 저장소 검사기 규칙(solution.<이름>.jsx). 훈련생은 './useArticles.js'.
   ============================================================ */

import { createContext, useContext, useState } from 'react';
import { useArticles } from './useArticles.js';
import { useSearch } from './useSearch.js';

const ArticleContext = createContext(null);

export function ArticleProvider({ children }) {
  const { articles, loading, error, reload } = useArticles();
  /* 제작 ① 단계 1 — 이 줄과 아래 value 의 search · onType · clear 를 지웁니다(검색은 ArticleList.jsx 로).
     🔴 여기서는 주소를 못 읽습니다 — 이 Provider 는 BrowserRouter «바깥»입니다(App.jsx · 14번) */
  const { search, onType, clear } = useSearch();

  /* (11일차 실습 ② [6]) 읽음은 «id 목록». 카드가 사라져도 여기 남습니다 (11일차 21 · 22번) */
  const [readIds, setReadIds] = useState([]);
  const toggleRead = (id) => setReadIds((ids) =>
    ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]);

  const value = { articles, loading, error, reload, search, onType, clear, readIds, toggleRead };
  return <ArticleContext.Provider value={value}>{children}</ArticleContext.Provider>;
}

export function useArticleContext() {
  const value = useContext(ArticleContext);
  /* (11일차 실습 ② [7]) Provider 밖에서 부르면 사람이 읽을 말로 (11일차 25번) */
  if (value === null) throw new Error("useArticleContext 는 <ArticleProvider> 안에서만 쓸 수 있습니다");
  return value;
}
