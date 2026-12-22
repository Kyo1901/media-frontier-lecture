/* ============================================================
   16일차 스타일 끝낸 출발(14:38 에 갈아타는 폴더) = 16일차 출발 + 실습 스타일 완성
   제작 ③ 단계 2 — 누르면 toggleFav(id). 글자는 「즐겨찾기」 ↔ 「즐겨찾기 취소」

   👉 읽은 카드는 className="card read" 가 됩니다 — .read 가 흐리게 합니다 (3일차 실습 ②[2] · 🔴 13일차 실습 ① 단계 3 에서 style.css 로 옮김)
      🔴 10일차까지 읽음은 «카드 안» useState 였습니다 — 카드가 사라지면(검색 · 인기만 · 상세로) 같이 사라졌습니다.
         오늘은 Context 의 readIds 에 id 로 남고, 카드는 「내 id 가 거기 있나」만 봅니다 (11일차 21 · 22번).
   ============================================================ */

import { useArticleContext } from './ArticleContext.jsx';
import { Link } from 'react-router';
import Badge from './Badge.jsx';

function NewsCard({ id, section, title, reporter, published, views, popular }) {
  const { readIds, toggleRead, favIds, toggleFav } = useArticleContext();
  const isRead = readIds.includes(id);
  const isFav = favIds.includes(id);

  /* ★[5](4일차) — 배지 셋. 🔴 큰 조건부터.
     「인기」는 App 이 판단해서 넘긴 popular 그대로입니다 (views > 3000 으로 써도 같은 결과) */
  let label;
  if (views > 10000) label = "화제";
  else if (popular) label = "인기";
  else label = "보통";

  return (
    <li className={isRead ? "card read" : "card"}>
      <Badge type={section} />
      <span className="hot">{label}</span>
      <Link to={`/기사/${id}`}>{title}</Link>
      <dl>
        <dt>기자</dt><dd>{reporter}</dd>
        <dt>발행</dt><dd>{published}</dd>
        <dt>조회</dt><dd>{views.toLocaleString()}</dd>
      </dl>
      {/* ★[4](3일차) — 다시 누르면 취소. 개수는 머리말이 readIds.length 로 셉니다 */}
      <button className="btn" onClick={() => toggleRead(id)}>{isRead ? "읽었음" : "읽음"}</button>
      {/* 제작 ③ 단계 2 — 읽음 버튼과 같은 꼴 */}
      <button className="btn" onClick={() => toggleFav(id)}>{isFav ? "즐겨찾기 취소" : "즐겨찾기"}</button>
    </li>
  );
}

export default NewsCard;
