/* 1일차에 Vite 가 만들어 준 main.jsx 그대로입니다. 🔴 import './index.css' 줄이 «살아 있어야» 카드가 꾸며집니다
   (2일차 과제 5 에서 // 를 붙였다면 지우십시오). 이 파일은 고칠 일이 없습니다. */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
