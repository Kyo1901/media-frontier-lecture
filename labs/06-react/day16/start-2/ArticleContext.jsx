/* ============================================================
   16일차 스타일 끝낸 출발(14:38 에 갈아타는 폴더) = 16일차 출발 + 실습 스타일 완성
   제작 ③ 단계 1 — 즐겨찾기도 읽음과 같은 꼴로 Context 에 둡니다 (11일차 21번)
     (11일차) 실습 ① [1] ① createContext · ② Provider(제공자) · ③ 꺼내는 훅
     (11일차) 실습 ② [6] 읽음 readIds · toggleRead   [7] 지킴 줄
   🔴 Context 에 남은 것은 셋 — 가져온 것(articles · loading · error · reload) · 읽음(readIds · toggleRead) · 즐겨찾기(favIds · toggleFav).
      셋 다 «두 화면 이상»이 씁니다(목록 · 상세 / 카드 · 머리말 / 목록 · 카드). 검색 · 정렬은 «주소»로 갔습니다(14일차 14번).
   🔴 useSearch 를 여기서 부르면 안 됩니다 — 이 Provider 는 BrowserRouter «바깥»이라 주소를 못 읽습니다(App.jsx 끝).
   ============================================================ */

import { createContext, useContext, useState } from 'react';
import { useArticles } from './useArticles.js';

const ArticleContext = createContext(null);

export function ArticleProvider({ children }) {
  const { articles, loading, error, reload } = useArticles();

  /* (11일차 실습 ② [6]) 읽음은 «id 목록». 카드가 사라져도 여기 남습니다 (11일차 21 · 22번) */
  const [readIds, setReadIds] = useState([]);
  const toggleRead = (id) => setReadIds((ids) =>
    ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]);

  /* 제작 ③ 단계 1 — 즐겨찾기는 «id 목록». 읽음과 같은 꼴입니다 */
  const [favIds, setFavIds] = useState([]);
  const toggleFav = (id) => setFavIds((ids) =>
    ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]);

  const value = { articles, loading, error, reload, readIds, toggleRead, favIds, toggleFav };
  return <ArticleContext.Provider value={value}>{children}</ArticleContext.Provider>;
}

export function useArticleContext() {
  const value = useContext(ArticleContext);
  /* (11일차 실습 ② [7]) Provider 밖에서 부르면 사람이 읽을 말로 (11일차 25번) */
  if (value === null) throw new Error("useArticleContext 는 <ArticleProvider> 안에서만 쓸 수 있습니다");
  return value;
}
