/* ============================================================
   Badge.jsx — 🔴 오늘 새로 만드는 파일입니다. (실습 ② 단계 5)

   지금까지 <span className="badge"> 를 카드 안에 «직접» 썼습니다.
   배지가 필요한 곳이 늘면 그 모양이 여러 군데로 흩어집니다.

   ── 실습 ② (35분) ────────────────────────────────────────
   단계 5 — 이 파일을 채운다 (Badge.module.css 는 이미 있습니다)
   단계 6 — NewsCard.jsx 가 이 컴포넌트를 쓰게 고친다
   단계 7 — 섹션마다 색이 다른지 확인한다 (스포츠 · 경제)
   ★단계 8 — 「새로 받기」 · 「다시 시도」를 ReloadButton.jsx 하나로 (children — 11일차)
   ============================================================ */

import styles from './Badge.module.css';

function Badge({ type }) {
  /* TODO — 클래스 «둘»을 붙이십시오.
       ① 공통 모양   : styles.badge
       ② 그 종류의 색 : styles[type]      ← 없는 종류면 undefined 입니다

     🔴 undefined 가 클래스에 들어가지 않게 걸러 내십시오.
        const classNames = [ … ].filter(Boolean).join(' ');

     🔴 className="badge" 라고 쓰면 «아무 일도 안 일어납니다» —
        Vite 가 이름을 바꿔 놨기 때문입니다. 오류도 경고도 없습니다. */

  return <span>{type}</span>;
}

export default Badge;
