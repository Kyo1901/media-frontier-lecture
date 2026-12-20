/* 1일차에 Vite 가 만들어 준 main.jsx 에서 import './index.css' 줄만 지운 것입니다(13일차 실습 ① 단계 1).
   전역 CSS 는 App.jsx 의 style.css 하나입니다. index.css 파일은 지워도 됩니다. */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
