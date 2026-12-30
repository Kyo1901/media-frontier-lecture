// ============================================================
//  실습 ⑥ · ⑦ — 기사를 «쓰고 · 고치고 · 지운다» (news-api/server.js)
//     실습 ⑥ = [1] 만들기 · [2] 확인(쓸 코드 없음)   /   실습 ⑦ = [3] 고치기 · [4] 지우기 · ★[5] 제목 검사
//
//  🔴 어제 자기 server.js 를 이어 쓰십시오. 막혔으면 이 파일로 «덮어쓰고» 시작합니다(어제 정답이 들어 있음).
//  🔴 1차시에는 request.js 를 어제 것 그대로 씁니다. 실습 ⑥ 부터는 «모두» 새 것으로 바꿉니다. POST · PUT · DELETE 를 보냅니다(브라우저 주소창은 GET 만).
//  🔴 서버를 다시 띄우려면 server.js 에 «빈 줄 하나 넣고» 저장하십시오(또는 Ctrl+C → 다시 node --watch server.js).
//
//  🔴 request.js 는 기사를 만들고 · 고치고 · 지웁니다. «서버를 새로 띄운 직후 한 번» 돌려야 숫자가 맞습니다.
// ============================================================

import express from "express";
import { readFile } from "node:fs/promises";

const articles = JSON.parse(await readFile("articles.json", "utf8"));
const app = express();


// ▲ ── 모두가 지나가는 자리 (어제까지) ──────────────────────
app.use((req, res, next) => {
  console.log("[로그]", req.method, req.url);
  next();
});
let requestCount = 0;
app.use((req, res, next) => {
  requestCount++;
  next();
});
app.use(express.json());
app.use(express.static("public"));


// ■ ── 읽기 (어제까지) ───────────────────────────────────────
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

app.post("/api/echo", (req, res) => {
  res.json({ received: req.body });
});

app.get("/api/stats", (req, res) => {
  res.json({ requestCount });
});


// ■ ── 오늘 — 같은 /api/articles, 다른 메서드 ─────────────────

// [1] POST /api/articles — 새 기사 «만들기»
//     · 받은 본문(req.body)에 id 를 붙여 기사 배열에 넣고(push)
//     · 🔴 201 로 «만든 것»을 돌려줍니다:  res.status(201).json(created)   ← created = id 를 붙인 새 기사
//     · id 는 «지금 가장 큰 id + 1»  (Math.max(...articles.map((a) => a.id)) + 1)
//     · ★[5] 🔴 제목(title)이 없으면 400 — { error: "제목이 없습니다" }   ← 키 이름은 이대로(request.js 가 봅니다)
// ← 여기


// [3] PUT /api/articles/:id — «고치기»
//     · 🔴 쓰기 «전에» 이 파일 맨 위에서 고칠 단어가 하나 있습니다 (슬라이드 40번의 1)
//     · 보낸 칸만 바꾸고 나머지는 그대로:  { ...one, ...req.body }   (one = find 로 찾은 기존 기사)
//     · 없는 번호면 404 { error: "없는 기사" }   ← 키 이름은 이대로(request.js 가 봅니다)
//     · 고친 것을 200 으로 돌려줍니다
// ← 여기


// [4] DELETE /api/articles/:id — «지우기»
//     · 없는 번호면 404 { error: "없는 기사" }
//     · 🔴 지웠으면 204 — 본문 없이:  res.sendStatus(204)
// ← 여기


// ▼ ── 아무도 안 받은 요청 (어제까지) ────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: "없는 주소" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`[서버] http://localhost:${PORT}`);
});
