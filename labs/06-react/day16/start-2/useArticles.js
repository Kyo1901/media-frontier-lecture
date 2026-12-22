/* ============================================================
   16일차 스타일 끝낸 출발(14:38 에 갈아타는 폴더) = 16일차 출발 + 실습 스타일 완성
     articles · loading · error — useState 셋 → useReducer 하나 (12일차 17 · 18번 슬라이드)
     retry                      — 혼자 바뀌므로 useState 그대로 (12일차 28번)
   ============================================================ */

import { useState, useEffect, useReducer } from 'react';

/* 실습 ① [1] — 처음 값. 어제 useState 셋의 처음 값 그대로, state 하나로 */
const initialState = { articles: [], loading: true, error: "" };

/* 실습 ① [1] 🔴 훅 «밖» — React 를 하나도 안 씁니다. 그래서 export 해 따로 불러 시험할 수 있습니다
   🔴 갈래마다 셋을 «통째로» 새로 만듭니다(12일차 21번) — 비울 것을 잊을 칸이 없습니다 */
export function articlesReducer(state, action) {
  switch (action.type) {
    case '시작': return { articles: [],          loading: true,  error: "" };
    case '성공': return { articles: action.list, loading: false, error: "" };
    case '실패': return { articles: [],          loading: false, error: action.message };
    /* 실습 ② [7] — 오타를 그 자리에서 이름과 함께 (12일차 25번) */
    default: throw new Error(`모르는 행동입니다: ${action.type}`);
  }
}

export function useArticles() {

  /* 실습 ① [2] — useState 셋 → useReducer 하나 */
  const [state, dispatch] = useReducer(articlesReducer, initialState);
  const [retry, setRetry] = useState(0);      /* (7일차 실습 ② [1]) 혼자 바뀌는 값 — 그대로 */

  useEffect(() => {
    /* 🔴 async 를 useEffect 에 «바로» 붙이면 안 됩니다 — 안에 만들어 부릅니다(7일차 8 · 9번) */
    async function load() {
      /* 실습 ① [3] — set 두 줄이 dispatch 한 줄로 */
      dispatch({ type: '시작' });
      try {
        /* 10일차 [5] — 맨 앞 / : 주소가 /기사/1 이어도 같은 곳 */
        const r = await fetch('/articles.json');
        /* 🔴 fetch 는 404 에도 «안 터집니다» (JS 8일차) — 직접 봐야 합니다 */
        if (!r.ok) throw new Error(`서버가 ${r.status} 를 돌려줬습니다`);
        const list = await r.json();
        dispatch({ type: '성공', list });
        console.log("[받음]", list.length);
      } catch (e) {
        dispatch({ type: '실패', message: e.message });
        console.log("[오류]", e.message);
      }
      /* 🔴 finally 가 없어졌습니다 — 로딩을 끄는 것도 '성공' · '실패' 갈래가 적습니다 */
    }
    load();
  }, [retry]);   /* 🔴 dispatch 는 늘 같은 함수라 안 넣어도 됩니다(12일차 18번 · 2026-12-06 실측 — 렌더링마다 같은 함수 · Oxlint 경고 0) */

  /* 실습 ① [3] — 돌려주는 이름은 어제와 같습니다. 값만 state. 에서 → Provider(제공자) · 화면은 한 글자도 안 바뀝니다 */
  return { articles: state.articles, loading: state.loading, error: state.error,
           reload: () => setRetry((x) => x + 1) };
}
