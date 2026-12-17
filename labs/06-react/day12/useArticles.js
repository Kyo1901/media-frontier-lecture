/* ============================================================
   12일차 출발 — useArticles. 11일차 정답 그대로입니다.
   👉 오늘 실습 ① 은 이 파일 «하나만» 고칩니다. Provider(제공자) · 화면 파일은 그대로 둡니다.
   ============================================================ */

import { useState, useEffect } from 'react';

/* 실습 ① [1] — 여기(함수 밖)에 initialState 와 articlesReducer 를 만듭니다 (15 · 16번) */

export function useArticles() {
  /* 실습 ① [2] — 아래 셋을 useReducer 하나로. retry 는 그대로 (16번) */
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);      /* (7일차 실습 ② [1]) 「다시 시도」가 이 값을 올립니다 */

  useEffect(() => {
    /* 🔴 async 를 useEffect 에 «바로» 붙이면 안 됩니다 — 안에 만들어 부릅니다(7일차 8 · 9번) */
    async function load() {
      /* 실습 ① [3] — set… 을 dispatch 로 바꿉니다. finally 는 지웁니다 */
      setLoading(true);
      setError("");
      try {
        /* 10일차 [5] — 맨 앞 / : 주소가 /기사/1 이어도 같은 곳 */
        const r = await fetch('/articles.json');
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

  /* 실습 ① [3] — 돌려주는 이름은 그대로, 값은 state. 에서 */
  return { articles, loading, error, reload: () => setRetry((x) => x + 1) };
}
