/* ============================================================
   15일차 제작 ④ 출발 = 제작 ③ 정답

   👉 지금까지 <span className="badge"> 를 카드 안에 «직접» 썼습니다.
      배지가 필요한 곳이 늘면 그 모양이 여러 군데로 흩어집니다.

   🔴 CSS Modules 를 쓰는 이유가 여기서 드러납니다 —
      이 컴포넌트의 스타일이 «이 파일 옆»에 붙어 다닙니다.
      컴포넌트를 지우면 스타일도 같이 지워집니다.
   ============================================================ */

import styles from './Badge.module.css';

function Badge({ type }) {

  /* 🔴 클래스 «둘»을 붙입니다 — 공통 모양 + 그 종류의 색.
     styles[type] 가 없으면 undefined 가 되므로 걸러 냅니다. */
  const classNames = [styles.badge, styles[type]].filter(Boolean).join(' ');

  return <span className={classNames}>{type}</span>;
}

export default Badge;
