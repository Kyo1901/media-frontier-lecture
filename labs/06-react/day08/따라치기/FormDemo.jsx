/* ============================================================
   따라치기 ② — FormDemo.jsx (출발 · 옮기기 «전»)   8일차 19번 슬라이드

   예시 출처 — 같은 문서(react.dev 「커스텀 Hook으로 로직 재사용하기」)의 폼 입력 예시를 우리 말로 바꿨습니다.
   🔴 입력칸마다 «상태 하나 + onChange 한 줄»이 반복됩니다 — 새 파일 src/useFormInput.js 로 뺍니다.
      처음 값은 인자로 받고(기자 '조채원' · 제목 ''), input 이 쓰는 둘(value · onChange)을 돌려줍니다.
   🔴 옮긴 뒤 이 파일에서 바꿀 곳 다섯 —
      ① 맨 위에 import { useFormInput } from './useFormInput.js'; 를 넣습니다
      ② import { useState } from 'react'; 는 이 파일에서 더 안 쓰니 지웁니다
      ③ useState 두 줄 → const writer = useFormInput('조채원');  const title = useFormInput('');
      ④ input 둘 → <input {...writer} />  ·  <input {...title} placeholder="제목" />
      ⑤ 미리 보기 → {title.value} — {writer.value}   (🔴 {title} 그대로면 Objects are not valid as a React child — 화면 전체가 하얗게)
   ============================================================ */

import { useState } from 'react';

export default function FormDemo() {
  const [writer, setWriter] = useState('조채원');
  const [title, setTitle] = useState('');
  return (
    <div>
      <input value={writer} onChange={(e) => setWriter(e.target.value)} />
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="제목" />
      <p>미리 보기: {title} — {writer} 기자</p>
    </div>
  );
}
