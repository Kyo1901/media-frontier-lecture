/* ============================================================
   15일차 제작 ⑥ 출발 = 제작 ⑤ 정답
   제작 ⑤ 단계 1 — BrowserRouter «안» · Routes «위»에 SiteHeader. Link 는 라우터 안에서만 씁니다
   🔴 start-6 으로 갈아탔으면 먼저 npm install @mui/material @emotion/react @emotion/styled (news-app 폴더에서 · 13일차 35번 단계 1)
   🔴 13일차 실습 ① — main.jsx 의 index.css 줄은 지웠고, .hot · .read 는 style.css 끝에 있습니다(배포본 style.css 에도).
   🔴 BrowserRouter «바깥» — 주소를 갈아타도 살아 있어야 한다
   ============================================================ */

import './style.css';
import { BrowserRouter, Routes, Route } from 'react-router';
import { ArticleProvider } from './ArticleContext.jsx';
import ArticleList from './ArticleList.jsx';
import ArticleDetail from './ArticleDetail.jsx';
import SiteHeader from './SiteHeader.jsx';

function App() {
  return (
    <ArticleProvider>
      {/* 🔴 한글 — 라우터는 주소 갱신을 Transition(급하지 않은 갱신)으로 미뤄 처리합니다. 입력칸 값이 주소에서 늦게 오면 한글 조합이 끊겨(「가나」 → ㄱ가간가나나) 그것을 끕니다 (2026-12-21 강사 PC 실제 입력기 확인) */}
      <BrowserRouter useTransitions={false}>
        <SiteHeader />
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
