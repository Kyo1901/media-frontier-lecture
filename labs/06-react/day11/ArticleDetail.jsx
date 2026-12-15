/* 11일차 출발 — ArticleDetail.jsx (= 10일차 정답 그대로) */

import { useParams, useNavigate, Link } from 'react-router';
import { useArticles } from './useArticles.js';

function ArticleDetail() {
  /* 🔴 주소의 «:id» 자리에 있던 것을 꺼냅니다 */
  const { id } = useParams();
  const navigate = useNavigate();
  /* 🔴 오늘 [4] — 이 줄을 useArticleContext() 로. 남아 있으면 상세에 올 때마다 또 받습니다 (27번) */
  const { articles, loading, error } = useArticles();

  if (loading) return <p className="loading">불러오는 중…</p>;
  if (error !== "") return <p className="error">{error}</p>;

  /* 🔴 === 은 «형까지» 봅니다 (JS 1일차).  a.id 는 숫자, id 는 문자열입니다.
     Number(id) 를 빼면 «항상» 못 찾습니다 — 2026-09-09 실측:
       articles.some((a) => a.id === id)          → false
       articles.some((a) => a.id === Number(id))  → true */
  const article = articles.find((a) => a.id === Number(id));

  if (!article) return <p className="empty">그런 기사가 없습니다</p>;

  return (
    <article>
      <h2>{article.title}</h2>
      <p className="meta">{article.section} · {article.reporter} · {article.published} · {article.views.toLocaleString()}회</p>

      {/* 🔴 «되돌아가는» 두 가지. 뜻이 다릅니다 —
          navigate(-1) 은 「브라우저 뒤로 가기와 같은 것」,
          <Link to="/"> 는 「목록 주소로 간다」입니다.
          없는 주소로 «직접» 들어온 사람에게는 -1 이 갈 곳이 없습니다 */}
      <button type="button" onClick={() => navigate(-1)}>뒤로</button>
      <Link to="/">목록으로</Link>
    </article>
  );
}

export default ArticleDetail;
