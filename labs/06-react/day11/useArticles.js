/* 10일차 정답 그대로 — 오늘은 이 훅을 «Provider(제공자) 안에서 한 번만» 부릅니다 (11번) */

import { useState, useEffect } from 'react';

export function useArticles() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);      /* (7일차 실습 ② [1]) 「다시 시도」가 이 값을 올립니다 */

  useEffect(() => {
    /* 🔴 async 를 useEffect 에 «바로» 붙이면 안 됩니다 — 안에 만들어 부릅니다(7일차 8 · 9번) */
    async function load() {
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

  /* 🔴 실습 ① [2] — App 이 쓰는 넷을 돌려줍니다(8일차 18번). reload 는 어제 버튼이 하던 한 줄에 이름을 붙인 것 */
  return { articles, loading, error, reload: () => setRetry((x) => x + 1) };
}
