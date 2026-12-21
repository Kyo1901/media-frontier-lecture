/* ============================================================
   14일차 출발 — 13일차 정답 그대로 (★ 포함)

   ── 제작 ① (45분 · 다 같이) ──────────────────────────────
   단계 1 — ArticleContext.jsx 의 useSearch() 줄과 value 의 세 칸(search · onType · clear)을 지우고,
            ArticleList.jsx 에서 useSearch() 를 직접 부른다 → 화면 그대로
            (뒤로 오면 검색어가 날아갑니다 — 10일차로 돌아간 것. 단계 2 가 되찾습니다)
   단계 2 — useSearch.js 속을 useSearchParams 로 → abc 를 치면 주소가 /?q=abc (한글은 덧붙습니다 · 단계 3)
   단계 3 — 🔴 한글 · 아래 <BrowserRouter> 를 <BrowserRouter useTransitions={false}> 로(10 · 11번) → 「예산」 그대로 · /?q=예산
   단계 4 — 정렬도 useSearch.js 로 · 기본값은 빼고(12 · 13번) → /?q=예산&sort=조회
   ★     — 치는 동안 쌓인 «뒤로»를 없앤다 (setSearchParams(next, { replace: true }) · 8 · 13번)

   ── 제작 ② (섹션도 주소로) — 슬라이드 18번
   🔴 BrowserRouter «바깥» — Context 는 주소를 갈아타도 살아 있지만, 주소를 «읽지»는 못합니다
   ============================================================ */

import './style.css';
import { BrowserRouter, Routes, Route } from 'react-router';
import { ArticleProvider } from './ArticleContext.jsx';
import ArticleList from './ArticleList.jsx';
import ArticleDetail from './ArticleDetail.jsx';

function App() {
  return (
    <ArticleProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ArticleList />} />
          <Route path="/기사/:id" element={<ArticleDetail />} />

          {/* 🔴 «위의 어느 것도 아닐 때». 이게 없으면 없는 주소에서 «빈 화면»이 됩니다
              (2026-09-09 확인 — 오류도 안 납니다. 그래서 더 나쁩니다) */}
          <Route path="*" element={<p className="empty">없는 주소입니다</p>} />
        </Routes>
      </BrowserRouter>
    </ArticleProvider>
  );
}

export default App;
