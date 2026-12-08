/* 지난 시간 정답 그대로입니다 — 읽은 개수(3일차) «뒤에» 보이는 건수 / 전체(4일차 실습 ② ★[3]).
   오늘은 안 고쳐도 됩니다. */

function Header({ readCount, visible, total }) {
  return <h1>뉴스 목록 · 읽음 {readCount} · {visible} / {total}</h1>;
}

export default Header;
