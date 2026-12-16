/* ============================================================
   11일차 출발 — App.jsx (= 10일차 정답 그대로)
   오늘 이 파일에서 할 일 (18 · 27번)
     [2] 맨 바깥을 <ArticleProvider> 로 감쌉니다 — 🔴 BrowserRouter «바깥» (14 · 23번)
         위에 import { ArticleProvider } from './ArticleContext.jsx';
     ★[8] Provider(제공자)를 Route 의 element 안으로 옮겨 보고 — 되돌립니다 (23번)
   ============================================================ */

import { BrowserRouter, Routes, Route } from 'react-router';
import ArticleList from './ArticleList.jsx';
import ArticleDetail from './ArticleDetail.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ArticleList />} />
        <Route path="/기사/:id" element={<ArticleDetail />} />

        {/* 🔴 «위의 어느 것도 아닐 때». 이게 없으면 없는 주소에서 «빈 화면»이 됩니다
            (2026-09-09 확인 — 오류도 안 납니다. 그래서 더 나쁩니다) */}
        <Route path="*" element={<p className="empty">없는 주소입니다</p>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
