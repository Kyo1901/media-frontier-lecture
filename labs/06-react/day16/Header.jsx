/* 16일차 출발 = 15일차 정답 그대로(제작 ⑤ 까지 · ★ 기자별 · «기존 답» 주석 포함) */

function Header({ readCount, visible, total, seconds, loading }) {
  const count = loading ? "…" : `${visible} / ${total}`;
  return <h1>뉴스 목록 · 읽음 {readCount} · {count} · {seconds}초</h1>;
}

export default Header;
