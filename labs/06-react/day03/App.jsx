/* ============================================================
   실습 ① · ② — App.jsx

   🔴 어제 상태 그대로입니다. 기사 셋은 1·2·7번 기사입니다.
      셋째(847)는 「보통」인 카드입니다 — 어제 그대로 두십시오.

   실습 ② ★[3] 에서 이 파일이 «읽은 개수»를 가집니다.
   ============================================================ */

import Header from './Header.jsx';
import NewsCard from './NewsCard.jsx';

function App() {
  return (
    <div>
      <Header />
      <ul>
        <NewsCard section="정치" title="여야 예산안 놓고 공방"
                  reporter="조채원" published="2026-04-01 10:30" views={3562} popular={3562 > 3000} />
        <NewsCard section="경제" title="반도체 정책 발표에 업계 촉각"
                  reporter="장지민" published="2026-04-01 22:40" views={5159} popular={5159 > 3000} />
        <NewsCard section="스포츠" title="K리그 결승 진출"
                  reporter="김예은" published="2026-04-02 14:06" views={847} popular={847 > 3000} />
      </ul>
    </div>
  );
}

export default App;
