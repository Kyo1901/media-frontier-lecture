// ============================================================
//  실습 ① — 브라우저 밖의 JavaScript
//
//  🔴 이 파일은 «브라우저»가 아니라 «터미널»에서 돌립니다.
//
//        cd C:\dev\workspace\08-node\news-api
//        node main.js
//
//  🔴 먼저 확인 — package.json 에 "type": "module" 이 있습니까?
//     npm init -y 는 "commonjs" 로 만듭니다. 안 고치면 첫 import 에서
//       SyntaxError: Cannot use import statement outside a module
//
//  🔴 articles.json · count.js 는 이 파일과 «같은 폴더»에 두십시오.
//     그리고 node 는 «그 폴더 안에서» 치십시오. 밖에서 치면 ENOENT 입니다.
// ============================================================


// ── [1] 여기는 브라우저가 아닙니다 ─────────────────────────
//  typeof document · typeof window · typeof process 를 한 줄에 찍으세요.
//
//  🔴 찍기 전에 셋을 종이에 적으세요.
//     (typeof 는 «없는 것»에도 오류를 안 냅니다 — 그래서 typeof 로 봅니다)
//  출력 형식:  [1] ? ? ?

// ← 여기


// ── [2] 파일을 읽습니다 ────────────────────────────────────
//  맨 위에 이 줄을 넣으세요 (import 는 «파일 맨 위»가 약속입니다):
//
//    import { readFile, writeFile } from "node:fs/promises";
//
//  articles.json 을 readFile 로 «글자»로 읽고, JSON.parse 로 배열을 만드세요.
//    · 기사 수 · 첫 기사의 제목 을 한 줄에
//
//  🔴 await 를 함수로 «감싸지 않고» 바로 씁니다. JS 8일차와 다른 점입니다 —
//     "type": "module" 인 파일은 맨 바깥에서 await 가 됩니다.
//  출력 형식:  [2] ? ?

// ← 여기


// ── [3] 내 모듈을 씁니다 — count.js ─────────────────────────
//  count.js 를 열어 «countSection(articles, section)» 함수를 채우고 export 하세요.
//  여기서는 맨 위에 import 를 한 줄 더 넣습니다:
//
//    import { countSection } from "./count.js";      ← 🔴 .js 를 빼면 ERR_MODULE_NOT_FOUND
//
//    · 사회 · 정치 · 경제 의 기사 수를 한 줄에
//
//  🔴 1과목에서 SQL 로 센 그 숫자와 같아야 합니다.
//  출력 형식:  [3] ? ? ?

// ← 여기


// ── [4] 🔴 조회수가 «없는» 기사 ─────────────────────────────
//  views 가 null 인 기사가 있습니다(1과목의 그 NULL).
//
//    · null 인 기사 수
//    · 조회수 합계 (null 은 빼고)
//    · 평균 ① — null 을 «빼고» 센 평균      소수 한 자리 (toFixed(1))
//    · 평균 ② — 합계를 «500» 으로 나눈 평균   소수 한 자리
//
//  네 값을 한 줄에 찍으세요.
//
//  🔴 평균 둘 중 어느 쪽이 맞습니까? JS 4일차에 한 번 본 이야기입니다.
//  출력 형식:  [4] ? ? ? ?

// ← 여기


// ── ★[5] 파일로 «씁니다» ───────────────────────────────────
//  섹션별 기사 수를 객체 bySection 으로 만드세요 — { 정치: 115, 경제: 88, … }
//  (JS 4일차 reduce 든, for...of 든 좋습니다)
//
//  그 객체를 «sections.json» 파일로 쓰고(writeFile), 다시 읽으세요(readFile).
//
//    await writeFile("sections.json", JSON.stringify(bySection, null, 2));
//    const again = await readFile("sections.json", "utf8");   ← 🔴 "utf8" 을 빼면 글자가 아니라 «바이트»
//
//    · 다시 읽은 것의 typeof (JSON.parse «전»)
//    · JSON.parse 한 뒤의 섹션 수 (Object.keys)
//    · 그 안의 사회 값
//
//  세 값을 한 줄에 찍으세요.
//  출력 형식:  [5] ? ? ?
//
//  🔴 다 되면 VS Code 왼쪽 탐색기를 보세요. «sections.json» 이 생겨 있습니다.
//     브라우저의 JS 는 이걸 못 합니다 — 그것이 오늘의 요점입니다.

// ← 여기
