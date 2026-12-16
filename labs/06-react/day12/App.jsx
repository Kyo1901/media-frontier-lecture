/* ============================================================
   12일차 출발 — 11일차 정답 그대로
   🔴 BrowserRouter «바깥» — 주소를 갈아타도 살아 있어야 한다
   ============================================================ */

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
