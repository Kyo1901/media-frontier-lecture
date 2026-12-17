/* ============================================================
   13일차 출발 — 12일차 정답 그대로

   ── 실습 ① (20분) ────────────────────────────────────────
   단계 1 — main.jsx 의 import './index.css' 줄을 지운다 → 글자만 남습니다(일부러)
   단계 2 — 이 파일 맨 위에 import './style.css'; 한 줄 → 카드가 돌아옵니다
   단계 3 — 「읽음」을 눌러 본다. 안 흐려지면 왜인지 찾는다(힌트: 3일차에 더한 규칙)
   단계 4 — 버튼 · 「목록으로」에 className="btn", 검색 <form> 에 className="search"
            (SearchForm · ArticleList · NewsCard · ArticleDetail 네 파일 아홉 곳 — 「단계 4」 주석이 자리를 짚습니다)
   + 남는 시간 — style.css 를 내 화면에 맞게

   ── 실습 ② (35분) — Badge.jsx 머리를 보십시오 (단계 5 ~ ★8)
   ============================================================ */

/* 실습 ① 단계 2 — 여기에 import './style.css'; */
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
