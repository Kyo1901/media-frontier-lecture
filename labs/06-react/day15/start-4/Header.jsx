/* 15일차 제작 ④ 출발 = 제작 ③ 정답 */

function Header({ readCount, visible, total, seconds, loading }) {
  const count = loading ? "…" : `${visible} / ${total}`;
  return <h1>뉴스 목록 · 읽음 {readCount} · {count} · {seconds}초</h1>;
}

export default Header;
