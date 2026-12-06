/* 지난 시간 정답 그대로입니다 — 카드마다 «자기» 읽음을 기억하고, 누르면 App 에 알립니다(★[4] 취소까지).
   🔴 오늘은 안 고쳐도 됩니다 — 오늘 바뀌는 것은 App.jsx 쪽입니다.
   읽은 카드는 className="card read" 가 됩니다 — index.css 의 .read 가 흐리게 합니다 (3일차 실습 ②[2]) */

import { useState } from 'react';

function NewsCard({ section, title, reporter, published, views, popular, onRead }) {
  const [isRead, setIsRead] = useState(false);

  /* ★[4] — 다시 누르면 취소됩니다. 개수도 같이 줄여야 합니다
     onRead 에 «얼마나 바꿀지»를 넘깁니다 — 읽으면 1, 취소하면 -1 (App 의 notify 가 받아 더합니다) */
  function markRead() {
    onRead(isRead ? -1 : 1);
    setIsRead(!isRead);
  }

  return (
    <li className={isRead ? "card read" : "card"}>
      <span className="badge">{section}</span>
      <span className="hot">{popular ? "인기" : "보통"}</span>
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
