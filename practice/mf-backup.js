/**
 * 연습장 공용 저장 · 백업 · 복원 · 초기화 — 모든 풀이 페이지가 같이 쓴다. 화면 모양은 mf-backup.css, 설명은 README 「백업 · 복원」.
 *
 * 페이지가 하는 일
 *   <section class="backup" id="backupPanel" hidden></section>          ← 빈 칸. 안은 이 파일이 그린다
 *   let store = MFBackup.load(KEY);                                      ← 읽기
 *   function saveLocal() { store = MFBackup.write(KEY, store); }         ← 쓰기(다른 탭이 바꾼 것 위에 «내가 바꾼 칸만» 얹는다)
 *   MFBackup.draft.queue(저장할일, 300) · flush() · drop()                ← 작성 코드를 잠깐 모았다 저장. 문제를 넘기기 «전»에 flush
 *   MFBackup.attach({ key, get, set, current, pushed, refresh, afterReset })
 *
 * 🔴 새 연습장을 붙이면 아래 SETS 에 한 줄을 더한다. 빠뜨리면 백업에 안 담긴다(verify-practice.js 가 잡는다).
 * 🔴 문제 순서를 바꿔 KEY 의 숫자를 올리면 여기의 key · short · v 도 올리고, 옛 값을 old 에 옮겨 적는다.
 */
(function (root) {
  "use strict";

  /* short = 짧은 코드 접두 · v = 옛 긴 코드의 판 · draft = 작성 코드가 글자(text)인가 칸 묶음(files)인가 · old = 번호가 달라 못 받는 옛 판 */
  const SETS = [
    { id: "sql", key: "sql-practice-v1", name: "SQL", short: "S2", v: 1, draft: "text" },
    { id: "htmlcss", key: "htmlcss-practice-v2", name: "HTML/CSS", short: "H2", v: 2, draft: "files", old: { key: "htmlcss-practice-v1", short: "H1", on: "2026-11-24" } },
    { id: "js", key: "js-practice-v2", name: "JS", short: "J2", v: 2, draft: "files", old: { key: "js-practice-v1", short: "J1", on: "2026-11-25" } },
    { id: "react-1", key: "react1-practice-v1", name: "React ①", short: "RA1", v: 1, draft: "files" },
    { id: "react-2", key: "react2-practice-v1", name: "React ②", short: "RB1", v: 1, draft: "files" },
    { id: "react-3", key: "react3-practice-v1", name: "React ③", short: "RC1", v: 1, draft: "files" },
  ];
  const MAPS = ["solved", "tried", "drafts", "draftsAt", "fav", "favAt"];
  const emptyStore = () => ({ solved: {}, tried: {}, drafts: {}, draftsAt: {}, fav: {}, favAt: {}, favOnly: false, last: 1, updated: 0, resetAt: 0 });
  const isObj = (x) => !!x && typeof x === "object" && !Array.isArray(x);
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const count = (map) => Object.keys(map).filter((k) => map[k]).length;
  const hasRecord = (s) => ["solved", "tried", "drafts", "fav"].some((f) => count(s[f]) > 0);
  const changed = (a, b) => Object.keys(b).filter((k) => b[k] && !same(a[k], b[k])).length;

  /* ── 저장소 ── undefined = 저장소가 막힘 · null = 아직 없음 */
  function readRaw(key) { try { return root.localStorage.getItem(key); } catch (e) { return undefined; } }
  /** 쓰고 «다시 읽어» 확인한다. 막혔거나 꽉 찼으면 false */
  function putRaw(key, text) { try { root.localStorage.setItem(key, text); return root.localStorage.getItem(key) === text; } catch (e) { return false; } }
  function canSave() {
    const k = "mf-backup-check";
    if (!putRaw(k, "1")) return false;
    try { root.localStorage.removeItem(k); } catch (e) {}
    return true;
  }
  function parse(raw) {
    const s = emptyStore();
    if (raw) { try { const o = JSON.parse(raw); if (isObj(o)) Object.assign(s, o); } catch (e) {} }
    MAPS.forEach((f) => { if (!isObj(s[f])) s[f] = {}; });
    return s;
  }

  let page = null;        // attach 한 풀이 페이지
  const seen = {};        // KEY → 이 탭이 마지막으로 읽거나 쓴 글자
  function load(key) { const raw = readRaw(key); seen[key] = raw || null; return parse(raw); }

  /** theirs 위에 «base 에서 mine 으로 바뀐 칸»만 얹는다. 다른 탭의 복원 · 초기화를 지키면서 이 탭이 방금 한 일도 남긴다 */
  function overlay(base, mine, theirs) {
    const out = parse(JSON.stringify(theirs));
    MAPS.forEach((f) => {
      new Set(Object.keys(base[f]).concat(Object.keys(mine[f]))).forEach((k) => {
        if (same(base[f][k], mine[f][k])) return;
        if (k in mine[f]) out[f][k] = mine[f][k]; else delete out[f][k];
      });
    });
    ["favOnly", "last"].forEach((f) => { if (base[f] !== mine[f]) out[f] = mine[f]; });
    out.updated = Math.max(mine.updated || 0, theirs.updated || 0);
    out.resetAt = Math.max(mine.resetAt || 0, theirs.resetAt || 0);
    return out;
  }
  /** 저장하고, 실제로 저장된 store 를 돌려준다(페이지는 그것을 자기 store 로 삼는다) */
  function write(key, store) {
    const now = readRaw(key), mixed = !!now && now !== seen[key];
    const out = mixed ? overlay(parse(seen[key]), store, parse(now)) : store;
    const text = JSON.stringify(out), ok = putRaw(key, text);
    if (ok) seen[key] = text;
    showSaved(ok);
    if (mixed && page && page.key === key) { const d = draftDiffers(store, out); setTimeout(() => page.refresh(d), 0); }
    return out;
  }
  /** 통째로 바꿔 쓰기 — 복원 · 초기화만 */
  function put(key, store) {
    const text = JSON.stringify(store), ok = putRaw(key, text);
    if (ok) seen[key] = text;
    if (page && page.key === key) showSaved(ok);
    return ok;
  }
  const draftDiffers = (a, b) => { const no = page.current(); return !same(a.drafts[no], b.drafts[no]); };

  /** 다른 탭 · 뒤로 가기로 바뀐 기록을 이 화면에 들인다 */
  function sync() {
    if (!page) return;
    draft.flush();
    const raw = readRaw(page.key);
    if (!raw || raw === seen[page.key]) return;
    const prev = page.get(), next = overlay(parse(seen[page.key]), prev, parse(raw));
    seen[page.key] = raw;
    page.set(next);
    page.refresh(draftDiffers(prev, next));
  }

  /** 머리의 저장 상태 글자 */
  function showSaved(ok) {
    const el = root.document && root.document.getElementById("cloud");
    if (!el) return;
    if (!ok) {
      el.textContent = "⚠ 저장 안 됨"; el.className = "cloud bad"; el.dataset.fail = "1";
      el.title = "이 브라우저가 저장을 막고 있거나 저장 공간이 없습니다. [백업·복원]에서 파일로 저장해 두세요.";
    } else if (el.dataset.fail) {
      delete el.dataset.fail; el.textContent = "이 브라우저에 저장됨"; el.className = "cloud"; el.title = "";
    }
  }

  /* ── 작성 코드 모았다 저장하기 ── */
  let job = null;
  const draft = {
    queue(run, ms) { draft.drop(); job = { run, t: setTimeout(draft.flush, ms) }; },
    flush() { if (!job) return; const j = job; draft.drop(); j.run(); },
    drop() { if (job) clearTimeout(job.t); job = null; },
  };

  /* ── 합치기 ── */
  function union(a, b) {
    const out = emptyStore();
    [a, b].forEach((s) => {
      Object.keys(s.solved || {}).forEach((k) => { if (s.solved[k]) out.solved[k] = true; });
      Object.keys(s.tried || {}).forEach((k) => { out.tried[k] = Math.max(out.tried[k] || 0, s.tried[k] || 0); });
      Object.keys(s.drafts || {}).forEach((k) => {
        const at = (s.draftsAt && s.draftsAt[k]) || 0;
        if (!(k in out.drafts) || at > (out.draftsAt[k] || 0)) { out.drafts[k] = s.drafts[k]; out.draftsAt[k] = at; }
      });
      /* 즐겨찾기 — 켜고 끈 시각이 늦은 쪽(끈 것도 기록해야 다른 PC 의 켜짐에 덮이지 않는다) */
      Object.keys(s.favAt || {}).forEach((k) => {
        const at = s.favAt[k] || 0;
        if (!(k in out.favAt) || at > out.favAt[k]) { out.favAt[k] = at; if (s.fav && s.fav[k]) out.fav[k] = true; else delete out.fav[k]; }
      });
    });
    out.favOnly = !!a.favOnly;   // 「즐겨찾기만 보기」는 이 화면의 설정 — 합치지 않는다
    out.last = ((a.updated || 0) >= (b.updated || 0) ? a : b).last || 1;
    out.updated = Math.max(a.updated || 0, b.updated || 0);
    out.resetAt = Math.max(a.resetAt || 0, b.resetAt || 0);
    return out;
  }
  /** 계정 동기화용 — 정답은 합집합, 오답 횟수는 큰 값, 작성 코드 · 즐겨찾기는 더 최근 것. 🔴 초기화한 뒤에는 그 전 기록을 버린다 */
  function merge(a, b) {
    if ((a.resetAt || 0) > (b.updated || 0)) return a;
    if ((b.resetAt || 0) > (a.updated || 0)) return b;
    return union(a, b);
  }
  /** 복원용 — 손으로 하는 복원은 초기화한 적이 있어도 받는다. updated 를 resetAt 보다 늦게 두어 계정 동기화에서도 살아남는다 */
  function restoreInto(cur, inc) {
    const fix = (s) => { const c = parse(JSON.stringify(s)); Object.keys(c.fav).forEach((k) => { if (c.fav[k] && !(k in c.favAt)) c.favAt[k] = 1; }); return c; };
    const out = union(fix(cur), fix(inc));
    if (!hasRecord(cur)) out.last = inc.last || 1;
    out.resetAt = cur.resetAt || 0;
    out.updated = Math.max(Date.now(), out.resetAt + 1);
    return out;
  }

  /* ── 백업 코드 ── */
  function toBase64(text) {
    const b = new TextEncoder().encode(text);
    let s = "";
    for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode.apply(null, b.subarray(i, i + 8192));
    return btoa(s);
  }
  const fromBase64 = (code) => new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(atob(code), (c) => c.charCodeAt(0)));

  /** 지금 이 브라우저에 있는 기록 — [{ set, store }]. 지금 페이지는 화면의 것(저장이 막혀도 담긴다) */
  function records() {
    draft.flush(); sync();
    return SETS.map((set) => ({ set, store: page && page.key === set.key ? page.get() : parse(readRaw(set.key)) })).filter((x) => hasRecord(x.store));
  }
  /** 전체 백업 — 모든 연습장의 푼 문제 · 오답 · 즐겨찾기 · 작성 코드 */
  function fullCode() {
    const sets = {};
    records().forEach(({ set, store: s }) => { sets[set.key] = { solved: s.solved, tried: s.tried, drafts: s.drafts, draftsAt: s.draftsAt, fav: s.fav, favAt: s.favAt, last: s.last, updated: s.updated }; });
    return "MFB1-" + toBase64(JSON.stringify({ v: 1, at: Date.now(), sets }));
  }
  function bitsHex(map) {
    const nos = Object.keys(map).filter((k) => map[k] && /^\d+$/.test(k)).map(Number);
    const n = Math.ceil(Math.max(1, ...nos) / 4) * 4;
    let hex = "";
    for (let i = 1; i <= n; i += 4) hex += parseInt([0, 1, 2, 3].map((d) => (map[i + d] ? "1" : "0")).join(""), 2).toString(16);
    return hex;
  }
  /** 짧은 코드 — 푼 문제 · 즐겨찾기 · 마지막 번호만 */
  const shortCode = () => { const r = records(); return r.length ? "MFS1" + r.map(({ set, store: s }) => "+" + set.short + "-" + bitsHex(s.solved) + "-" + bitsHex(s.fav) + "-" + (s.last || 1)).join("") : ""; };

  const fail = (say) => Object.assign(new Error(say), { say });
  const UNREADABLE = "백업 코드를 읽을 수 없습니다. 코드가 끝까지 복사됐는지, 맞는 파일인지 확인하세요.";
  const UNKNOWN = "이 페이지가 모르는 연습장의 기록입니다. 새로고침한 뒤 다시 해 보세요.";
  const stale = (set) => "문제 구성이 바뀌기 전(" + set.old.on + ")의 " + set.name + " 기록이라 복원할 수 없습니다. 지금 문제와 번호가 다릅니다.";

  /** 백업에서 온 것은 모양을 확인하고 받는다 */
  function clean(o, set) {
    const s = emptyStore();
    const each = (f, ok) => { if (isObj(o[f])) Object.keys(o[f]).forEach((k) => { if (/^\d+$/.test(k) && ok(o[f][k])) s[f][k] = o[f][k]; }); };
    const num = (x) => typeof x === "number" && isFinite(x);
    each("solved", (x) => x === true); each("fav", (x) => x === true);
    each("tried", num); each("draftsAt", num); each("favAt", num);
    each("drafts", set.draft === "text" ? (x) => typeof x === "string" : isObj);
    s.last = num(o.last) && o.last >= 1 ? o.last : 1;
    s.updated = num(o.updated) ? o.updated : 0;
    return s;
  }
  function fromHex(hex) {
    const map = {};
    hex.split("").forEach((c, i) => { const b = parseInt(c, 16); for (let d = 0; d < 4; d++) if (b & (8 >> d)) map[i * 4 + d + 1] = true; });
    return map;
  }
  /** 짧은 코드 하나 → { set, store } · { skip } · 짧은 코드가 아니면 null */
  function decodeShort(code) {
    const m = /^([A-Z]+\d+)-([0-9a-f]+)(?:-([0-9a-f]+))?-(\d+)$/.exec(code);
    if (!m) return null;
    const old = SETS.find((x) => x.old && x.old.short === m[1]);
    if (old) return { skip: { name: old.name, why: stale(old) } };
    const s1 = m[1] === "S1";                                       // 2026-11-18 의 첫 짧은 코드 — 푼 문제만
    const set = SETS.find((x) => x.short === (s1 ? "S2" : m[1]));
    if (!set) return { skip: { name: "모르는 연습장", why: UNKNOWN } };
    if (!s1 && m[3] === undefined) return null;                     // 중간이 잘린 코드
    const s = emptyStore();
    s.solved = fromHex(m[2]);
    if (m[3] !== undefined) { s.fav = fromHex(m[3]); Object.keys(s.fav).forEach((k) => { s.favAt[k] = 1; }); }
    s.last = +m[4] || 1; s.updated = 1;
    return { set, store: s };
  }
  /** 어떤 백업 코드든 → { sets: [{ set, store }], skipped: [{ name, why }], short } · 못 읽으면 say 가 달린 오류 */
  function decode(text) {
    const code = String(text || "").replace(/[\s\u200b]+/g, "").replace(/^["'“”‘’`]+|["'“”‘’`]+$/g, "");
    if (!code) throw fail("백업 파일을 고르거나 백업 코드를 붙여넣어 주세요.");
    const out = { sets: [], skipped: [], short: false };
    const take = (r) => { if (r.skip) out.skipped.push(r.skip); else out.sets.push(r); };
    const parts = /^MFS1\+/.test(code) ? code.slice(5).split("+") : [code];
    const shorts = parts.map(decodeShort);
    if (shorts.every(Boolean)) { out.short = true; shorts.forEach(take); }
    else if (/^MFS1/.test(code)) throw fail(UNREADABLE);
    else {
      let o;
      try { o = JSON.parse(fromBase64(code.replace(/^[A-Z0-9]{1,6}-/, ""))); } catch (e) { throw fail(UNREADABLE); }
      if (isObj(o) && isObj(o.sets)) {
        if (o.v !== 1) throw fail("더 새로운 형식의 백업입니다. 이 페이지를 새로고침한 뒤 다시 해 보세요.");
        Object.keys(o.sets).forEach((key) => {
          const set = SETS.find((x) => x.key === key), old = SETS.find((x) => x.old && x.old.key === key);
          if (set && isObj(o.sets[key])) take({ set, store: clean(o.sets[key], set) });
          else take({ skip: old ? { name: old.name, why: stale(old) } : { name: "모르는 연습장", why: UNKNOWN } });
        });
      } else {
        /* 예전 긴 코드 — 접두(F1- · F2-)는 과목끼리 겹친다. 🔴 내용의 set · v 로 가린다(set 이 없는 v1 은 SQL) */
        if (!isObj(o) || !isObj(o.solved)) throw fail(UNREADABLE);
        const set = o.set ? SETS.find((x) => x.id === o.set) : o.v === 1 ? SETS[0] : null;
        if (!set) throw fail(o.set ? UNKNOWN : UNREADABLE);
        if (o.v !== set.v) take({ skip: { name: set.name, why: set.old && o.v < set.v ? stale(set) : UNKNOWN } });
        else take({ set, store: clean(o, set) });
      }
    }
    if (!out.sets.length && out.skipped.length) throw fail(out.skipped[0].why);
    return out;
  }

  /** 복원 — 백업에 든 연습장마다 합쳐서 저장하고 «다시 읽어» 확인한 결과를 돌려준다. 화면 글은 painted() 가 만든다 */
  function restore(text) {
    draft.flush(); sync();
    const got = decode(text);
    if (got.sets.every((x) => !hasRecord(x.store))) throw fail("이 백업에는 기록이 없습니다.");
    const rows = got.sets.map(({ set, store: inc }) => {
      const own = !!page && page.key === set.key;
      const disk = parse(readRaw(set.key));   // 실제로 저장된 것. 화면의 것은 저장에 실패했을 수 있다
      const cur = own ? page.get() : disk;
      const next = restoreInto(cur, inc);
      const row = {
        name: set.name, key: set.key, ok: true,
        solved: changed(disk.solved, next.solved), drafts: changed(disk.drafts, next.drafts), fav: changed(disk.fav, next.fav), tried: changed(disk.tried, next.tried),
        kept: Object.keys(inc.drafts).filter((k) => k in cur.drafts && !same(inc.drafts[k], cur.drafts[k]) && same(next.drafts[k], cur.drafts[k])).length,
      };
      row.any = row.solved + row.drafts + row.fav + row.tried > 0;
      if (!row.any) return row;
      row.ok = put(set.key, next);
      if (own) { const d = draftDiffers(cur, next); page.set(next); page.refresh(d); page.pushed(); }
      return row;
    });
    return { rows, skipped: got.skipped, short: got.short };
  }

  /** 초기화 — 준 KEY 들. 못 지운 KEY 를 돌려준다 */
  function reset(keys) {
    draft.drop();
    const now = Date.now();
    return keys.filter((key) => {
      const s = emptyStore();
      s.resetAt = now; s.updated = now;
      const ok = put(key, s);
      if (page && page.key === key) { page.set(s); page.afterReset(); page.pushed(); }
      return !ok;
    });
  }

  /* ── 화면 ── */
  const PANEL =
    '<div class="bk-in">' +
    '<h2>백업 · 복원</h2>' +
    '<p class="bk-lead">기록은 이 브라우저에만 저장됩니다. 파일로 저장해 두면 다른 PC에서 이어서 풀 수 있습니다. <b>모든 연습장의 기록</b>을 한 번에 담고, 한 번에 되돌립니다.</p>' +
    '<div class="bk-grid">' +
    '<section aria-labelledby="bkT1"><h3 id="bkT1">백업</h3>' +
    '<ul class="bk-list" id="bkNow"></ul>' +
    '<div class="actions"><button class="btn primary" id="bkSave" type="button">파일로 저장</button><span class="bk-note">푼 문제 · 즐겨찾기 · 작성한 코드</span></div>' +
    '<p class="bk-msg" id="bkCopyMsg" role="status"></p>' +
    '<details class="bk-more"><summary>코드로 복사하기</summary>' +
    '<textarea id="bkOut" class="bk-code" readonly spellcheck="false" aria-label="백업 코드"></textarea>' +
    '<div class="actions"><button class="btn" id="bkCopy" type="button">짧은 코드 복사</button><button class="btn" id="bkCopyAll" type="button">전체 코드 복사</button></div>' +
    '<p class="bk-note">짧은 코드에는 작성한 코드가 들어가지 않습니다. 전체 코드는 많이 풀수록 길어집니다.</p></details></section>' +
    '<section aria-labelledby="bkT2"><h3 id="bkT2">복원</h3>' +
    '<div class="actions"><button class="btn primary" id="bkFile" type="button">파일에서 불러오기</button><span class="bk-note">지금 기록과 합쳐집니다</span><input type="file" id="bkFileIn" accept=".txt,.json,text/plain" hidden></div>' +
    '<label class="bk-note bk-or" for="bkIn">또는 백업 코드를 붙여넣으세요. 예전 코드도 됩니다.</label>' +
    '<div class="bk-paste"><textarea id="bkIn" class="bk-code" spellcheck="false"></textarea><button class="btn" id="bkRestore" type="button">복원</button></div>' +
    '<p class="bk-msg" id="bkRestoreMsg" role="status"></p>' +
    '<ul class="bk-list" id="bkRows"></ul></section>' +
    '</div>' +
    '<div class="bk-foot"><span class="bk-note">공용 PC에서는 파일로 저장한 뒤 기록을 지워 주세요.</span>' +
    '<button class="btn" id="resetAll" type="button">모든 과목 초기화</button>' +
    '<span class="bk-ask" id="resetAllAsk" hidden><b>모든 연습장의 기록을 지웁니다. 저장한 파일이 없으면 되돌릴 수 없습니다.</b>' +
    '<button class="btn" id="resetAllYes" type="button">모두 지우기</button><button class="btn" id="resetAllNo" type="button">취소</button></span>' +
    '<span class="bk-msg" id="resetAllMsg" role="status"></span></div></div>';

  const $ = (id) => root.document.getElementById(id);
  /** 결과 글. 휴대폰 폭에서 아래 버튼 막대에 가리지 않게 보이는 곳까지 올린다(이미 보이면 그대로 · 막대만큼의 여백은 mf-backup.css) */
  function say(id, text, cls) { const el = $(id); el.textContent = text; el.className = "bk-msg " + (cls || ""); if (text) el.scrollIntoView({ block: "nearest" }); }
  function list(id, lines) {
    const ul = $(id);
    ul.textContent = "";
    lines.forEach(([name, text, cls]) => {
      const li = root.document.createElement("li"), b = root.document.createElement("b");
      b.textContent = name;
      li.append(b, " " + text);
      if (cls) li.className = cls;
      ul.append(li);
    });
  }
  const parts = (r) => [r.solved && "푼 문제 " + r.solved + "개", r.drafts && "작성한 코드 " + r.drafts + "개", r.fav && "즐겨찾기 " + r.fav + "개"].filter(Boolean).join(" · ");

  function paintNow() {
    const r = records();
    list("bkNow", r.length
      ? r.map(({ set, store: s }) => [set.name, parts({ solved: count(s.solved), drafts: count(s.drafts), fav: count(s.fav) }) || "오답 기록"])
      : [["", "아직 저장할 기록이 없습니다."]]);
    $("bkOut").value = shortCode();
    return r.length;
  }
  function painted(text) {
    list("bkRows", []); say("resetAllMsg", "");
    let r;
    try { r = restore(text); } catch (e) { say("bkRestoreMsg", e.say || UNREADABLE, "bad"); return; }
    const hit = r.rows.filter((x) => x.any), done = hit.filter((x) => x.ok), lost = hit.filter((x) => !x.ok);
    const sum = (f) => done.reduce((n, x) => n + x[f], 0), kept = r.rows.reduce((n, x) => n + x.kept, 0);
    const back = parts({ solved: sum("solved"), drafts: sum("drafts"), fav: sum("fav") }) || "오답 기록 " + sum("tried") + "개";
    const more = (kept ? " 더 나중에 쓴 코드가 있는 문제 " + kept + "개는 지금 코드를 그대로 두었습니다." : "") + (r.short && done.length ? " 짧은 코드라 작성한 코드는 들어 있지 않습니다." : "");
    if (lost.length) say("bkRestoreMsg", (done.length ? "일부만 복원했습니다." : "복원하지 못했습니다.") + " 이 브라우저에 저장할 수 없습니다. 시크릿 창인지, 저장 공간이 남았는지 확인하세요.", "bad");
    else if (!done.length) say("bkRestoreMsg", "바뀐 것이 없습니다. 백업에 든 기록이 이미 이 브라우저에 있습니다." + more);
    else say("bkRestoreMsg", "복원했습니다. " + back + "가 돌아왔습니다." + more, "ok");
    list("bkRows", r.rows.map((x) => [x.name, !x.any ? "바뀐 것 없음" : x.ok ? parts(x) || "오답 기록 " + x.tried + "개" : "저장하지 못했습니다", x.ok ? "" : "bad"])
      .concat(r.skipped.map((x) => [x.name, "건너뜀. " + x.why, "bad"])));
    if (!lost.length) $("bkIn").value = "";
    paintNow();
    $("bkRestoreMsg").scrollIntoView({ block: "nearest" });
  }
  async function copy(text, ok) {
    if (!text || !paintNow()) { say("bkCopyMsg", "아직 저장할 기록이 없습니다.", "bad"); return; }
    try { await root.navigator.clipboard.writeText(text); say("bkCopyMsg", ok, "ok"); }
    catch (e) { const ta = $("bkOut"); ta.value = text; ta.focus(); ta.select(); say("bkCopyMsg", "자동 복사가 막혀 있습니다. 아래 칸의 코드를 직접 복사하세요.", "bad"); }
  }
  async function saveFile() {
    if (!paintNow()) { say("bkCopyMsg", "아직 저장할 기록이 없습니다.", "bad"); return; }
    const d = new Date(), two = (n) => String(n).padStart(2, "0");
    const name = "연습장-백업-" + d.getFullYear() + "-" + two(d.getMonth() + 1) + "-" + two(d.getDate()) + ".txt", text = fullCode();
    const NO = "파일로 저장하지 못했습니다. [코드로 복사하기]의 [전체 코드 복사]를 쓰세요.";
    if (typeof claude !== "undefined" && claude.use) {
      try {
        const dl = await claude.use("downloads");
        if (!dl) { say("bkCopyMsg", NO, "bad"); return; }
        await dl.save({ filename: name, data: text });
        say("bkCopyMsg", "파일로 저장했습니다.", "ok");
      } catch (e) { if (e && e.code === "declined") say("bkCopyMsg", "저장을 취소했습니다."); else say("bkCopyMsg", NO, "bad"); }
      return;
    }
    try {
      const url = URL.createObjectURL(new Blob([text], { type: "text/plain" })), a = root.document.createElement("a");
      a.href = url; a.download = name; root.document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      say("bkCopyMsg", "파일 내려받기를 시작했습니다. 다운로드 폴더를 확인하세요.", "ok");
    } catch (e) { say("bkCopyMsg", NO, "bad"); }
  }

  /** 풀이 페이지에 단다 — p = { key, get(), set(store), current() → 지금 문제 번호, pushed(), refresh(작성코드가 바뀌었나), afterReset() } */
  function attach(p) {
    page = p;
    const panel = $("backupPanel");
    panel.innerHTML = PANEL;
    showSaved(canSave());
    $("backupBtn").onclick = () => {
      const open = panel.hidden;
      panel.hidden = !open;
      $("backupBtn").setAttribute("aria-expanded", String(open));
      if (!open) return;
      ["bkCopyMsg", "bkRestoreMsg", "resetAllMsg"].forEach((id) => say(id, ""));
      list("bkRows", []);
      ask(false);
      paintNow();
    };
    $("bkSave").onclick = saveFile;
    $("bkCopy").onclick = () => copy(shortCode(), "짧은 코드를 복사했습니다. 작성한 코드는 들어 있지 않습니다.");
    $("bkCopyAll").onclick = () => copy(fullCode(), "전체 코드를 복사했습니다.");
    $("bkRestore").onclick = () => painted($("bkIn").value);
    $("bkFile").onclick = () => $("bkFileIn").click();
    $("bkFileIn").onchange = async (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      if (f.size > 10 * 1024 * 1024) say("bkRestoreMsg", "파일이 너무 큽니다. 백업 파일이 맞는지 확인하세요.", "bad");
      else { try { painted(await f.text()); } catch (err) { say("bkRestoreMsg", "파일을 읽지 못했습니다.", "bad"); } }
      e.target.value = "";
    };

    /* 초기화 — 이 연습장(머리 버튼 · 두 번 누름) · 모든 과목(패널 · 한 번 더 확인) */
    let armed = false, armT;
    $("reset").onclick = () => {
      const b = $("reset");
      const off = () => { armed = false; b.textContent = "이 연습장 초기화"; };
      if (!armed) { armed = true; b.textContent = "한 번 더 누르면 초기화"; armT = setTimeout(off, 3000); return; }
      clearTimeout(armT); off();
      reset([p.key]);
      if (!panel.hidden) { say("bkRestoreMsg", ""); say("resetAllMsg", ""); list("bkRows", []); paintNow(); }
    };
    const ask = (on) => { $("resetAllAsk").hidden = !on; $("resetAll").hidden = on; };
    $("resetAll").onclick = () => { say("resetAllMsg", ""); ask(true); $("resetAllNo").focus(); };
    $("resetAllNo").onclick = () => { ask(false); $("resetAll").focus(); };
    $("resetAllYes").onclick = () => {
      const left = reset(SETS.map((x) => x.key).filter((k) => k === p.key || readRaw(k)));
      ask(false);
      say("bkRestoreMsg", ""); say("bkCopyMsg", ""); list("bkRows", []);
      paintNow();
      if (left.length) say("resetAllMsg", "지우지 못한 연습장이 있습니다. 이 브라우저에 저장할 수 없습니다.", "bad");
      else say("resetAllMsg", "모든 연습장의 기록을 지웠습니다.", "ok");
    };

    root.addEventListener("storage", (e) => {
      if (e.key === null || e.key === p.key) sync();
      if (!panel.hidden && SETS.some((x) => x.key === e.key)) paintNow();
    });
    root.addEventListener("pageshow", sync);                         // 뒤로 가기로 되살아난 페이지는 storage 이벤트를 못 받았다
    root.addEventListener("pagehide", draft.flush);                  // 치자마자 다른 페이지로 가도 저장
    root.document.addEventListener("visibilitychange", () => { if (root.document.hidden) draft.flush(); else sync(); });
  }

  root.MFBackup = { SETS, load, write, merge, draft, attach, code: fullCode, shortCode, decode, restore, reset };
})(typeof window !== "undefined" ? window : globalThis);
