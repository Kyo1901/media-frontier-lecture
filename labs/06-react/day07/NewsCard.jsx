/* 지난 시간 정답 그대로입니다 — 읽음 · 취소(3일차) + 배지 셋(4일차 실습 ② ★[5]).
   🔴 오늘은 안 고칩니다. 실습 ② ★[4] 에서 «목록이 다시 그려지면» 이 카드의 읽음이 어떻게 되는지 봅니다.
   읽은 카드는 className="card read" 가 됩니다 — index.css 의 .read 가 흐리게 합니다 (3일차 실습 ②[2]) */

import { useState } from 'react';

function NewsCard({ section, title, reporter, published, views, popular, onRead }) {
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
      <a href="article.html">{title}</a>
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
