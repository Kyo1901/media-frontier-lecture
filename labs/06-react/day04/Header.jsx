/* 지난 시간 정답 그대로입니다 — 「읽은 개수」를 받습니다.
   🔴 실습 ② ★[3] 에서 「몇 건이 보이는지」도 props 로 받게 됩니다 — 읽음 수 «뒤에» 이어 붙이십시오.
   <h1> 은 각자 지은 이름 그대로 두십시오. */

function Header({ readCount }) {
  return <h1>뉴스 목록 · 읽음 {readCount}</h1>;
}

export default Header;
