/* ============================================================
   실습 ① · ② — NewsCard.jsx

   🔴 어제 만든 카드입니다. 오늘은 여기에 «스스로 바뀌는 것»을 붙입니다.

   ── 실습 ① (34분) ─────────────────────────────────────────
   [1] 단추를 누르면 숫자가 올라가게 만든다 (새 파일이든 여기든 좋습니다)
         import { useState } from 'react';
         const [count, setCount] = useState(0);
   [2] 「내리기」와 「0으로」 단추를 붙인다
   [3] 🔴 onClick={increase()} 로 «일부러 한 번» 해 보고 콘솔·터미널을 본다
       — 🔴 확인했으면 «반드시 되돌리십시오». 화면이 하얀 채로는 다음을 못 합니다
   ★[4] 이 카드에 「읽음」 단추를 붙인다 (눌리면 글자가 「읽었음」으로)

   ── 실습 ② (40분) ─────────────────────────────────────────
   [1] 카드 셋에 각각 「읽음」 단추 — 🔴 카드마다 «자기» 읽음을 기억합니다
   [2] 읽은 카드는 className 을 "card read" 로 바꾼다
       🔴 눈으로 보려면 src/index.css 맨 아래에 «한 줄»을 더하십시오 —
             .read { opacity: .45 }
          (스타일은 13일차에 제대로 배웁니다. 오늘은 이 한 줄만)
   ★[3] 🔴 읽은 «개수»를 머리말에 표시한다
       — App 이 개수를 세고, 카드는 「눌렸다」고 «알리기»만 합니다
       — App 이 내려보낸 함수를 props 로 받아 부르십시오 (18~19번 슬라이드)
   ★[4] 단추를 «다시 누르면 취소»되게 (글자도 「읽음」으로 되돌아가게)
       🔴 취소하면 ★[3] 의 개수도 «같이 줄어야» 합니다

   🔴 ★[4] 를 안 했다면, 같은 카드를 두 번 눌러도 개수가 두 번 오르면 안 됩니다.
   ============================================================ */

function NewsCard({ section, title, reporter, published, views, popular }) {
  return (
    <li className="card">
      <span className="badge">{section}</span>
      <span className="hot">{popular ? "인기" : "보통"}</span>
      <a href="article.html">{title}</a>
      <dl>
        <dt>기자</dt><dd>{reporter}</dd>
        <dt>발행</dt><dd>{published}</dd>
        <dt>조회</dt><dd>{views.toLocaleString()}</dd>
      </dl>
    </li>
  );
}

export default NewsCard;
