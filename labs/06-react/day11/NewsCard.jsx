/* ============================================================
   11일차 출발 — NewsCard.jsx (= 10일차 정답 그대로)
   읽은 카드는 className="card read" — index.css 의 .read 가 흐리게 합니다
   🔴 오늘 [6] — 읽음을 Context 로: useState(isRead) · onRead · markRead 를 지우고
      useArticleContext() 에서 readIds · toggleRead 를 꺼냅니다 (21 · 22번)
   ============================================================ */

import { useState } from 'react';
import { Link } from 'react-router';

function NewsCard({ id, section, title, reporter, published, views, popular, onRead }) {
  const [isRead, setIsRead] = useState(false);

  /* ★[5](4일차) — 배지 셋. 🔴 큰 조건부터.
     「인기」는 App 이 판단해서 넘긴 popular 그대로입니다 (views > 3000 으로 써도 같은 결과) */
  let label;
  if (views > 10000) label = "화제";
  else if (popular) label = "인기";
  else label = "보통";

  /* ★[4](3일차) — 다시 누르면 취소됩니다. 개수도 같이 줄여야 합니다 */
  function markRead() {
    onRead(isRead ? -1 : 1);
    setIsRead(!isRead);
  }

  return (
    <li className={isRead ? "card read" : "card"}>
      <span className="badge">{section}</span>
      <span className="hot">{label}</span>
      <Link to={`/기사/${id}`}>{title}</Link>
      <dl>
        <dt>기자</dt><dd>{reporter}</dd>
        <dt>발행</dt><dd>{published}</dd>
        <dt>조회</dt><dd>{views.toLocaleString()}</dd>
      </dl>
      <button onClick={markRead}>{isRead ? "읽었음" : "읽음"}</button>
    </li>
  );
}

export default NewsCard;
