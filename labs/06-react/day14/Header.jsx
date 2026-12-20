/* 14일차 출발 — 13일차 정답 그대로 */

function Header({ readCount, visible, total, seconds, loading }) {
  const count = loading ? "…" : `${visible} / ${total}`;
  return <h1>뉴스 목록 · 읽음 {readCount} · {count} · {seconds}초</h1>;
}

export default Header;
