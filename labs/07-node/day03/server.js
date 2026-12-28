// ============================================================
//  실습 ④ · ⑤ — 미들웨어 · 정적 파일 (news-api/server.js)
//     실습 ④ = [1] 로그 · [2] 404 · [3] 요청 본문   /   실습 ⑤ = [4] 정적 파일 · ★[5] 요청 수
//
//  🔴 어제 자기 server.js 를 이어 쓰십시오. 어제 것이 막혔으면 이 파일로 «덮어쓰고» 시작합니다 —
//     어제 [1]~★[6] 의 정답이 이미 들어 있습니다(가운데 «어제까지» 부분).
//
//  🔴 오늘은 «어디에 쓰느냐»가 전부입니다. 미들웨어는 «위에서 아래로» 지나갑니다.
//     ▲ 위 — 모두가 지나가는 자리 (로그 · 셈 · 본문 읽기 · 정적 파일)
//     ■ 가운데 — 주소마다 (app.get / app.post)
//     ▼ 맨 아래 — 아무도 안 받은 요청 (404)
//
//  돌리기:  node --watch server.js      확인:  (다른 터미널) node request.js
// ============================================================

import express from "express";
import { readFile } from "node:fs/promises";

const articles = JSON.parse(await readFile("articles.json", "utf8"));
const app = express();


// ▲ ── 모두가 지나가는 자리 ─────────────────────────────────

// [1] 로그 — 요청마다  [로그] GET /api/articles/3  모양으로 한 줄
//     🔴 next() 를 부르지 않으면 요청이 «영원히» 기다립니다
// ← 여기


// ★[5] 요청 수 — 지나가는 요청마다 하나씩 셉니다 (let requestCount = 0;)
// ← 여기


// [3] 요청 본문 읽기 — app.use(express.json());
// ← 여기


// [4] 정적 파일 — public 폴더를 내보냅니다: app.use(express.static("public"));
//     🔴 그리고 아래 «어제까지»의 GET / 를 «지우십시오». 이제 / 는 화면(public/index.html)이 맡습니다
//     🔴 public «바로 아래»에 index.html 이 있어야 합니다(폴더째 넣으면 안 뜹니다)
// ← 여기


// ■ ── 어제까지 ─────────────────────────────────────────────

app.get("/", (req, res) => {          // ← [4] 에서 지웁니다
  res.send("뉴스 API");
});

app.get("/api/articles", (req, res) => {
  const section = req.query.section;
  if (section) return res.json(articles.filter((a) => a.section === section));
  res.json(articles);
});

app.get("/api/articles/:id", (req, res) => {
  const one = articles.find((a) => a.id === Number(req.params.id));
  if (!one) return res.status(404).json({ error: "없는 기사" });
  res.json(one);
});

app.get("/api/reporters", (req, res) => {
  const counts = {};
  for (const a of articles) counts[a.reporter] = (counts[a.reporter] || 0) + 1;
  res.json(Object.entries(counts).map(([reporter, count]) => ({ reporter, count })).sort((x, y) => y.count - x.count));
});

app.get("/api/popular", (req, res) => {
  const limit = Number(req.query.limit) || 5;
  res.json(articles.filter((a) => a.views !== null).sort((x, y) => y.views - x.views).slice(0, limit));
});


// ■ ── 오늘 ─────────────────────────────────────────────────

// [3] POST /api/echo — 받은 본문을 그대로 돌려줍니다:  { received: req.body }   ← 키 이름은 이대로(request.js 가 봅니다)
//     🔴 맨 아래 [2] 의 404 보다 «위»여야 합니다. 아래에 쓰면 404 가 먼저 응답합니다
// ← 여기


// ★[5] GET /api/stats — { requestCount }   ← 키 이름은 이대로(request.js 가 봅니다)
// ← 여기


// ▼ ── 아무도 안 받은 요청 ──────────────────────────────────

// [2] 404 를 JSON 으로 — res.status(404).json({ error: "없는 주소" })
//     🔴 반드시 «맨 아래» (listen 바로 위). 위에 두면 모든 요청이 404 입니다
// ← 여기


const PORT = process.env.PORT || 3000;
app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`[서버] http://localhost:${PORT}`);
});
