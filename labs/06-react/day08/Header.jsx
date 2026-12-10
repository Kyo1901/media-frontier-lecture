/* 지난 시간 정답 그대로입니다 — 읽음 수(3일차) · 보이는 건수 / 전체(4일차) · 몇 초째(6일차) · 받는 동안 「…」(7일차 ★[4]).
   🔴 오늘은 안 고칩니다. loading 은 App 이 useArticles 에서 받아 그대로 넘깁니다. */

function Header({ readCount, visible, total, seconds, loading }) {
  const count = loading ? "…" : `${visible} / ${total}`;
  return <h1>뉴스 목록 · 읽음 {readCount} · {count} · {seconds}초</h1>;
}

export default Header;
