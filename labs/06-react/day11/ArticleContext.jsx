/* ============================================================
   11일차 새 파일 — ArticleContext.jsx (Context)
   실습 ① [1] ① Context 를 만든다 · ② Provider(제공자) · ③ 꺼내는 훅 (10 · 11번)
          🔴 받기 effect 는 옮기지 않습니다 — 어제 훅 둘을 Provider 안에서 «부릅니다»
          🔴 value 에 넣을 일곱은 어제 ArticleList 의 훅 두 줄이 돌려준 것 그대로 (12번)
   실습 ② [6] 읽음 — readIds · toggleRead 를 Provider 안에. import 에 useState 를 더합니다 (21번)
          [7] 지킴 줄 한 줄 (25번)
   ============================================================ */

import { createContext, useContext } from 'react';
import { useArticles } from './useArticles.js';
import { useSearch } from './useSearch.js';

/* ① Context 를 만듭니다 — 기본값은 null (24번) */


/* ② Provider — 훅 둘을 여기서 부르고, 받은 것을 value 로 */
export function ArticleProvider({ children }) {

  return children;  /* 🔴 이 줄을 <ArticleContext.Provider value={value}>{children}</ArticleContext.Provider> 로 */
}

/* ③ 꺼내는 훅 — 쓰는 쪽은 이 이름 하나만 압니다 */
export function useArticleContext() {

}
