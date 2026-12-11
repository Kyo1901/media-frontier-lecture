// ============================================================
//  복습 fetch · async · await  (React 7일차 시작 전, 15분)
//
//  🔴 오늘 React 7일차는 JS 8일차에서 한 fetch 를 «React 안에서» 다시 씁니다.
//     그 전에 손으로 한 번만 더 해 봅니다 — 브라우저도 React 도 필요 없습니다.
//
//  실행 — 이 파일이 있는 폴더의 터미널에서
//        node fetch-복습.js
//     (서버가 이 파일 안에 들어 있어서 따로 띄울 것이 없습니다. 아래 «가짜 서버» 는 건드리지 마세요)
//
//  읽는 법 —  ✅ 맞음   ⬜ 아직(「지금 값」을 보고 고치세요)
//            ⬜ 실행 중 오류 — 오류 문구 · 줄 번호를 보고 그 줄부터 고치세요
//  고치는 곳 — «✏️» 표시가 있는 줄만. 답은 전부 main 안에 씁니다.
//
//  🔴 await 는 async 함수 «안»에서만 됩니다 — 아래 main() 이 그 함수입니다.
//     밖에 쓰면  SyntaxError: await is only valid in async functions  가 나고 파일이 통째로 안 돕니다.
// ============================================================

const http = require("http");

// ───────── 가짜 서버 (건드리지 마세요) ─────────────────────────
const ARTICLES = [{"id":1,"section":"정치","title":"여야 예산안 놓고 공방","views":3562},{"id":2,"section":"경제","title":"반도체 정책 발표에 업계 촉각","views":5159},{"id":3,"section":"문화","title":"미술관 전시 개막","views":12217},{"id":6,"section":"스포츠","title":"국가대표 감독 교체","views":10873},{"id":7,"section":"스포츠","title":"K리그 결승 진출","views":847},{"id":8,"section":"사회","title":"의료 관련 신고 급증","views":1109}];

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      if (req.url === "/articles.json") {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify(ARTICLES));
      } else {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Not Found");
      }
    });
    server.listen(0, "127.0.0.1", () => resolve(server));
  });
}

// 아무도 듣지 않는 주소 — 서버가 «꺼진» 상태를 흉내 낸다
async function deadAddress() {
  const s = await startServer();
  const port = s.address().port;
  await new Promise((r) => s.close(r));
  return `http://127.0.0.1:${port}`;
}

// ───────── 채점 도우미 (건드리지 마세요) ───────────────────────
const TOTAL = 9;
let pass = 0;
function show(v) {
  if (v === undefined) return "undefined";
  if (v instanceof Promise) return "Promise — await 를 빠뜨렸나요?";
  return JSON.stringify(v, (k, x) => (x === undefined ? "«undefined»" : x instanceof Promise ? "«Promise»" : x))
    .replace(/"«(undefined|Promise)»"/g, "$1");
}
function check(no, getActual, expected) {
  let actual;
  try {
    actual = getActual();
  } catch (e) {
    console.log(`⬜ [${no}] 실행 중 오류 — ${e.message}`);
    return;
  }
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (ok) pass++;
  console.log(ok ? `✅ [${no}]` : `⬜ [${no}] 아직 — 지금 값: ${show(actual)}`);
}
function lineOf(e) {
  const at = String(e && e.stack).split("\n").find((l) => l.includes(__filename));
  const m = at && at.match(/:(\d+):\d+\)?$/);
  return m ? ` (${m[1]}번째 줄)` : "";
}

// await 를 빠뜨린 fetch 가 터지면 try/catch 도 main 의 catch 도 거치지 않는다 — 여기서 받고 채점은 이어 간다
process.on("unhandledRejection", (e) => {
  console.log(`⬜ 실행 중 오류 — ${e && e.message}${lineOf(e)} · 어딘가 fetch 앞에 await 를 빠뜨렸나요?`);
});

// ───────── 여기서부터 풉니다 ───────────────────────────────────
async function main() {
  const server = await startServer();
  const BASE = `http://127.0.0.1:${server.address().port}`;
  const DEAD = await deadAddress();

  // ── [1] await 는 «두 번» ──────────────────────────────────────
  //  ${BASE}/articles.json 을 받아 «기사 배열»을 articles 에 담으세요.
  //  🔴 fetch 가 주는 것은 «응답 상자»(res) 이고, 안의 JSON 은 res.json() 으로 한 번 더 꺼냅니다.
  //     그래서 await 가 두 번입니다. 한 번만 쓰면 Promise 가 담깁니다.
  let articles;
  // ✏️ 여기에 두 줄을 쓰세요 (const res1 = await fetch(…) → articles = await …)
  check("1", () => (Array.isArray(articles) ? [articles.length, articles[0].title] : "배열이 아닙니다"), [6, "여야 예산안 놓고 공방"]);

  // ── [2] 404 는 «안 터집니다» ─────────────────────────────────
  //  ${BASE}/없는파일.json 을 fetch 하고, 응답의 ok 와 status 를 꺼내세요.
  //  🔴 fetch 는 404 를 «성공»으로 줍니다 — 터지지 않습니다. 그래서 res.ok 를 직접 봐야 합니다.
  let ok2, status2;
  // ✏️ 여기에 fetch 한 줄 + ok2 · status2 에 값을 담는 두 줄
  check("2", () => [ok2, status2], [false, 404]);

  // ── [3] 서버가 «꺼져 있으면» 터집니다 → try / catch ──────────
  //  DEAD 주소로 fetch 하면 이번에는 «터집니다». catch 에서 오류 이름을 errName 에 담으세요.
  //  (404 는 안 터지고 · 서버가 없으면 터진다 — 둘은 다른 일입니다)
  let errName = "안 터졌습니다";
  try {
    // ✏️ DEAD + "/articles.json" 을 fetch (await)
  } catch (e) {
    // ✏️ errName 에 e.name 을 담기
  }
  check("3", () => errName, "TypeError");

  // ── [4] finally — 어느 길로 끝나도 «한 번» 지납니다 ──────────
  //  try 가 성공해도 · catch 로 가도 finally 는 지납니다. 아래 함수의 finally 에서 runs 를 1 올리세요.
  let runs = 0;
  async function tryFetch(url) {
    try {
      await fetch(url);
    } catch (e) {
      // 실패해도 여기서는 아무것도 안 합니다
    } finally {
      // ✏️ runs 를 1 올리기
    }
  }
  await tryFetch(BASE + "/articles.json");   // 성공하는 길
  await tryFetch(DEAD + "/articles.json");   // 터지는 길
  check("4", () => runs, 2);

  // ── [5] 종합 — React 7일차의 load 와 «같은 모양» ─────────────
  //  state 는 7일차에 useState 로 만들 세 칸(loading · error · articles)과 같습니다.
  //  load(url) 을 채워서 아래 세 번 호출이 모두 맞게 하세요.
  //    ① 받기 «전에» loading = true, error = ""
  //    ② 성공하면 articles 에 배열을 담는다 (404 면 res.ok 로 걸러서 throw new Error("… " + res.status))
  //    ③ 실패하면 error 에 e.message 를 담는다
  //    ④ 어느 길이든 «끝나면» loading = false  ← finally
  const state = { loading: false, error: "", articles: [] };
  async function load(url) {
    // ✏️ 위 ①~④ 를 순서대로 (try / catch / finally)
  }

  // 받는 «동안» — await 없이 부르면 함수는 첫 await 까지만 가고 멈춘 채 Promise 를 돌려줍니다
  const waiting = load(BASE + "/articles.json");
  check("5-a  받는 동안", () => state.loading, true);
  await waiting;
  check("5-b  성공 뒤", () => [state.loading, state.error, state.articles.length], [false, "", 6]);

  await load(BASE + "/없는파일.json");
  check("5-c  404 뒤", () => [state.loading, state.error.includes("404")], [false, true]);

  await load(DEAD + "/articles.json");
  check("5-d  서버가 꺼졌을 때", () => [state.loading, state.error !== ""], [false, true]);

  // 실패한 뒤 다시 받으면 — 지난 오류가 남아 있으면 안 됩니다(① 의 error = "")
  await load(BASE + "/articles.json");
  check("5-e  실패 뒤 다시 성공", () => [state.loading, state.error, state.articles.length], [false, "", 6]);

  console.log(`\n${pass} / ${TOTAL} 맞음${pass === TOTAL ? " — 7일차 준비 끝!" : ""}`);
  server.close();
}

main().catch((e) => {
  console.log(`⬜ 실행 중 오류 — ${e.message}${lineOf(e)}`);
  console.log("   🔴 이 줄을 고치면 뒤 문항이 이어서 채점됩니다.");
  console.log(`\n${pass} / ${TOTAL} 맞음`);
  process.exit(1);   // 서버가 열려 있어 그냥 두면 안 끝남
});
