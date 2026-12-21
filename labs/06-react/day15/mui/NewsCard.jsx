/* ============================================================
   NewsCard.jsx — MUI 카드로 바꾸는 «본보기». 아래 코드는 15일차 start-5 의 NewsCard 그대로입니다(읽음 · 즐겨찾기 · 배지 · 인기 라벨 포함).
   🔴 자기 src/NewsCard.jsx 에 덮어쓰지 마십시오. 자기 파일을 열어 두고 아래 단계를 그 파일에서 하십시오(덮어쓰면 제작 ③ 즐겨찾기가 사라질 수 있습니다).

   1. 맨 위에 import 넷을 더합니다
        import { Link as RouterLink } from 'react-router';   ← 아래 Link 줄을 이것으로 바꿉니다
        import Card from '@mui/material/Card';
        import CardContent from '@mui/material/CardContent';
        import Link from '@mui/material/Link';
        import Typography from '@mui/material/Typography';

   2. <li className={isRead ? "card read" : "card"}> 를  <Card component="li" variant="outlined" className={isRead ? "read" : undefined}>  로
      그 안을 <CardContent> … </CardContent> 로 한 번 감쌉니다
      🔴 "card" 는 «지웁니다» — 남기면 style.css 의 .card 가 한 겹 더 칠합니다. "read" 는 남깁니다 — 읽은 카드가 흐려지는 것은 그대로

   3. 제목 링크를  <Link component={RouterLink} to={…} variant="h6" underline="hover" display="block">  로
      🔴 href 가 아니라 to 입니다 — href 를 쓰면 페이지가 통째로 새로 뜹니다(10일차)

   4. <dl> … </dl> 세 줄을 한 줄로:
        <Typography variant="body2" color="text.secondary">
          {기자} · {발행} · 조회 {views.toLocaleString()}
        </Typography>

   5. (★) 읽음 · 즐겨찾기 <button className="btn"> 둘을 <Button size="small"> 으로. className 은 지웁니다(남기면 style.css 의 .btn 이 같이 칠합니다) · import Button from '@mui/material/Button';

   ✔ 다 되면 — 카드 모양만 바뀌고, 눌러서 상세로 가는 것 · 뒤로 오는 것은 그대로여야 합니다. 읽음을 누르면 흐려지는 것 · 즐겨찾기를 누르면 맨 위로 가는 것도.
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
