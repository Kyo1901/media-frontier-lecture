// ============================================================
//  실습 ② · ③ — 첫 API 서버 (news-api/server.js)
//
//  🔴 돌리는 법 — news-api 폴더 «안»에서
//        node --watch server.js      ← 저장하면 저절로 다시 뜹니다 (끌 때는 Ctrl+C)
//
//  🔴 확인하는 법 — 둘 중 하나
//        ① 브라우저 주소창에  http://localhost:3000/api/articles
//        ② «터미널을 하나 더» 열고  node request.js  ← 문항마다 결과를 찍어 줍니다
//
//  🔴 주소(경로)는 «영어»로 쓰십시오. "/api/기사들" 처럼 한글로 적으면 Express 가 못 찾습니다(404).
//     쿼리의 «값»(?section=정치)은 한글이어도 됩니다.
// ============================================================

import express from "express";
import { readFile } from "node:fs/promises";

const articles = JSON.parse(await readFile("articles.json", "utf8"));   // 어제 그 500건
const app = express();


// ── 실습 ② ─────────────────────────────────────────────────

// [1] GET /  →  글자 "뉴스 API" 를 보낸다 (res.send)
// ← 여기


// [2] GET /api/articles  →  기사 500건을 «JSON» 으로 보낸다 (res.json)
//     🔴 ★ 아래 [4] 에서 «이 자리»를 고칩니다. 같은 주소를 두 번 만들지 마십시오
// ← 여기


// ── 실습 ③ ─────────────────────────────────────────────────

// [3] GET /api/articles/:id  →  그 번호의 기사 «하나»
//     🔴 req.params.id 는 «문자열»입니다 ("3"). React 10일차 useParams 와 같습니다
//     🔴 없는 번호면  res.status(404).json({ error: "없는 기사" })
// ← 여기


// [4] [2] 를 고쳐서 — ?section=정치 가 붙으면 그 섹션만 보낸다 (req.query.section)
//     없는 섹션이면 «빈 배열»(200) 입니다. 404 가 아닙니다


// [5] GET /api/reporters  →  기자별 기사 수를 «많은 순»으로
//     모양:  [ { reporter: "조채원", count: 43 }, … ]   ← 키 이름은 이대로(request.js 가 봅니다)
//     (어제 과제 3번 — 동점이 있었죠)
//     힌트: 어제처럼 객체 { 조채원: 43, … } 로 센 뒤
//           Object.entries(counts) → [ ["조채원", 43], … ]  ← 배열이 됩니다. 그다음 map · sort (JS 4일차)
// ← 여기


// ★[6] GET /api/popular?limit=3  →  조회수 높은 순 «limit» 건
//     🔴 limit 이 없으면 5건.  🔴 조회수가 null 인 기사는 빼고 셉니다
//     🔴 req.query.limit 도 «문자열»입니다
// ← 여기


// ── 이 아래는 그대로 두십시오 ──────────────────────────────
const PORT = process.env.PORT || 3000;     // 검사기가 다른 번호를 줄 때가 있습니다
app.listen(PORT, (error) => {
  if (error) throw error;                     // 🔴 이 줄이 없으면, 이미 켜져 있어도 「[서버] …」가 찍히고 꺼집니다
  console.log(`[서버] http://localhost:${PORT}`);
});
