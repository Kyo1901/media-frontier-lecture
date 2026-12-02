/* ============================================================
   실습 ② — NewsCard.jsx

   🔴 이 파일을 여러분의 프로젝트 src/ 에 «만드십시오» (이름 그대로).

   [1] App.jsx 에서 만든 카드를 이 안으로 «옮깁니다».
       옮긴다는 것은 App.jsx 에서는 «지운다»는 뜻입니다.
   [2] App.jsx 맨 위에서 받아 씁니다 —
         import NewsCard from './NewsCard.jsx';

   🔴 이름은 반드시 대문자로 시작합니다. 소문자면 React 가
      «내가 만든 것»이 아니라 «HTML 태그»로 봅니다 (실습 ②[3] 에서 확인).
   🔴 맨 아래 export default 를 지우지 마십시오.
   ============================================================ */

function NewsCard() {
  return (
    <li className="card">
    </li>
  );
}

export default NewsCard;
