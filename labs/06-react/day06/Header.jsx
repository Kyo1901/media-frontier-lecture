/* 지난 시간 정답 그대로입니다 — 읽음 수(3일차) · 보이는 건수 / 전체(4일차).
   🔴 실습 ② ★[4] 에서 맨 뒤에 「· N초」를 붙입니다 — seconds 를 props 로 받아서. */

function Header({ readCount, visible, total }) {
  return <h1>뉴스 목록 · 읽음 {readCount} · {visible} / {total}</h1>;
}

export default Header;
