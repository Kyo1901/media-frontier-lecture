/* 지난 시간 정답 그대로입니다 — 읽음 수(3일차) · 보이는 건수 / 전체(4일차) · 몇 초째(6일차).
   🔴 실습 ① ★[4] — 받는 동안 「0 / 0」은 거짓말입니다(아직 못 받았을 뿐). loading 을 props 로 받아,
      받는 동안은 「…」를 그리십시오 (4일차 15번 — return 위에서 변수). */

function Header({ readCount, visible, total, seconds }) {
  return <h1>뉴스 목록 · 읽음 {readCount} · {visible} / {total} · {seconds}초</h1>;
}

export default Header;
