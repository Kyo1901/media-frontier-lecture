/* ============================================================
   Badge.jsx — MUI 판 «본보기». 그대로 src/Badge.jsx 에 덮어쓰면 됩니다.

   13일차의 <span> + Badge.module.css 를 «Chip» 하나로 바꿨습니다.
   🔴 모양을 «내가 CSS 로» 적지 않고, MUI 컴포넌트에 «props 로» 고릅니다.
      color · size 가 2일차의 props 그대로입니다.
   ============================================================ */

import Chip from '@mui/material/Chip';

/* 섹션마다 MUI 가 정해 둔 색 이름을 고릅니다 (primary · warning · success …).
   🔴 없는 섹션은 ?? 로 'default'(회색) — 14일차 7번(JS 2일차 12번)의 그 ?? 입니다. */
const colors = { 정치: 'primary', 경제: 'warning', 스포츠: 'success' };

function Badge({ type }) {
  return <Chip label={type} size="small" color={colors[type] ?? 'default'} sx={{ mr: 1, mb: 0.5 }} />;
}

export default Badge;

/* 👉 sx={{ mr: 1 }} — MUI 의 «인라인 style» 자리입니다(13일차 ③).
      숫자 1 은 1px 이 아니라 «간격 한 칸»(기본 8px)입니다.
   👉 color="red" 처럼 쓰면 색이 안 바뀝니다 — MUI 색 이름만 받습니다. */
