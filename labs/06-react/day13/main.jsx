/* 1일차에 Vite 가 만들어 준 main.jsx 그대로입니다.
   🔴 13일차 실습 ① 단계 1 — 아래 import './index.css' 줄을 지웁니다. 전역 CSS 는 오늘부터 App.jsx 의 style.css «하나»입니다. */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
