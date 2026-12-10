/**
 * 연습장 공용 편집기 — Monaco(VS Code 의 편집기). SQL · HTML/CSS · JS · React 연습장이 함께 쓴다.
 *
 *   MFEditor.create(host, { key, language, value, ariaLabel, autoCloseTags, jsx, emmet, onChange(value, key), onSubmit() })
 *     → Promise<편집기> — { kind: "monaco"|"textarea", open(key, value, language), get(key), set(key, value),
 *                          setAutoClose(bool), setEmmet(bool), focus(), hasFocus(), dispose() }
 *   MFEditor.emmetState() → "off" | "loading" | "ready" | "failed" (검사가 쓴다)
 *
 * - Monaco 는 jsDelivr 에서 받는다(버전 고정 · 너무 커서 페이지에 못 넣는다). 한 번 받으면 브라우저에 저장되어
 *   다른 연습장으로 넘어가도 다시 받지 않는다(같은 주소).
 * - 🔴 못 받으면(인터넷 · 15초) · 휴대폰이면(Monaco 는 모바일을 지원하지 않는다) «평범한 입력칸»으로 연다 — 같은 모양의 API 라 채점은 그대로.
 * - 🔴 HTML 끝 태그 자동 닫기는 Monaco 기본 기능이 아니다(VS Code 의 HTML 확장 기능). 아래 closeTag 가 한다:
 *   `>` 를 쳐서 여는 태그가 끝나면 바로 뒤에 `</태그>` 를 넣고 커서는 그 사이에 둔다. 빈 요소(br · img · input …)는 안 닫는다.
 *   태그 사이에서 Enter 를 치면 들여쓰기는 Monaco 의 HTML 규칙(onEnterRules)이 맞춘다.
 * - JSX 끝 태그 자동 닫기(jsx: true — React 연습장만): javascript 모델에서 `>` 로 여는 태그(Fragment `<>` 포함)가 끝나면 `</태그>` 를 넣는다.
 *   비교(a < b) · 문자열 · 주석 · 속성 안 `=>` · 자기 닫힘(`/>`) · 빈 요소(소문자 br · img · input …)는 안 닫는다. autoCloseTags · setAutoClose 를 HTML 과 같이 따른다.
 *   한계: JSX 글자 속 `'`(It's) 뒤 태그는 못 닫는다(색칠기가 ' 를 문자열 시작으로 본다 — 안 닫힐 뿐 잘못 넣지 않는다). 태그 사이 Enter 는 세 줄로 안 벌어진다.
 * - Emmet(emmet: true — HTML/CSS · React 연습장): emmet-monaco-es 5.7.0(MIT)을 jsDelivr 에서 편집기와 «나란히» 늦게 받아 등록한다(SRI 고정).
 *   못 받으면(10초) 조용히 끈다 — 편집기 · closeTag · closeJsx 는 그대로. 약어는 자동완성 목록 항목으로 뜨고 Tab · Enter 로 고른다.
 *   HTML · CSS 는 라이브러리 공급자를 감싸 거른다 — 본문 글자 끝의 낱말(`<p>메뉴 nav`)은 숨기고(줄 첫머리 · `>` 뒤 공백뿐일 때만),
 *   CSS 는 약어가 속성 이름의 앞부분이면(`mar` → margin) 숨겨 Monaco 의 속성 제안에 맡긴다. `!` 는 수업 꼴(lang="ko" · meta charset · viewport 없음).
 *   JSX 는 라이브러리 공급자(emmetJSX)를 안 쓰고 우리 공급자가 expandAbbreviation 만 빌린다 — JSX 태그 자리(return ( · => · 태그 끝 > 뒤 …)에서만,
 *   문서에 있는 소문자 이름(title · main)은 숨김(대문자 컴포넌트는 예외), 빈 요소는 `/>`, class → className.
 *   숨길 항목은 지우지 않고 어떤 입력과도 안 맞는 filterText 로 남긴다 — Monaco 는 항목이 0개가 된 공급자를 다음 글자에서 다시 부르지 않기 때문(2026-12-10 실측).
 *   한계: 목록이 없을 때 Tab 은 들여쓰기다(VS Code 기본 triggerExpansionOnTab=false 와 같음). setEmmet 은 주인 표시만 바꿔 바로 반영된다.
 * - 검사: verify-practice.js 가 실제 Chrome 에서 한 글자씩 쳐 보고 Enter 를 눌러 결과를 대조한다.
 */
(function () {
  "use strict";
  var VER = "0.52.2";
  var BASE = "https://cdn.jsdelivr.net/npm/monaco-editor@" + VER + "/min";
  var VOID = { area: 1, base: 1, br: 1, col: 1, embed: 1, hr: 1, img: 1, input: 1, link: 1, meta: 1, source: 1, track: 1, wbr: 1 };
  /* Emmet — emmet-monaco-es(MIT). 받은 파일로 잰 SRI(2026-12-10) */
  var EMMET_VER = "5.7.0";
  var EMMET_URL = "https://cdn.jsdelivr.net/npm/emmet-monaco-es@" + EMMET_VER + "/dist/emmet-monaco.min.js";
  var EMMET_SRI = "sha384-5Hx8sS0GT6amBHcV6Rki6mnXWvLEgT6DtoD9HeriLNqKDBs494FznbdlLp0sxteO";
  var emmetLoading = null, emmetState = "off", emmetDone = false;
  var emmetOwner = {};             // model.uri.toString() → { mode: "html"|"css"|"jsx", on: function () → bool }
  var HTML_TAGS = {};              // 이 목록 밖의 소문자 한 단어는 JSX 에서 Emmet 항목을 내지 않는다(변수 이름 거름)
  ("a abbr address area article aside audio b bdi bdo blockquote body br button canvas caption cite code col colgroup data datalist dd del details dfn dialog div dl dt em embed fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 head header hgroup hr html i iframe img input ins kbd label legend li link main map mark menu meta meter nav noscript object ol optgroup option output p picture pre progress q rp rt ruby s samp script search section select slot small source span strong style sub summary sup table tbody td template textarea tfoot th thead time title tr track u ul var video wbr")
    .split(" ").forEach(function (t) { HTML_TAGS[t] = 1; });
  /* `!` — 수업 꼴(02-htmlcss day01 「HTML 문서의 뼈대」): lang="ko" · <meta charset="UTF-8"> · viewport 없음 */
  var EMMET_BANG = "{<!DOCTYPE html>}+html[lang=ko]>(head>meta[charset=UTF-8]+title{${1:Document}})+body";
  /** JSX — s[i] 가 '<' 일 때 s 끝까지가 «여는 태그 하나»인가. { name } (Fragment 는 name "") 또는 null */
  function jsxOpenTag(s, i) {
    var n = s.length, j = i + 1;
    var m = /^[A-Za-z_$][\w$.:-]*/.exec(s.slice(j));
    var name = m ? m[0] : "";
    j += name.length;
    if (!name) return s.slice(j) === ">" ? { name: "" } : null;              // Fragment <>
    while (j < n) {
      var ch = s[j];
      if (ch === ">") return j === n - 1 ? { name: name } : null;
      if (ch === "/" || ch === "<") return null;                              // 자기 닫힘(/>) · 다른 태그
      if (ch === '"' || ch === "'") { var k = s.indexOf(ch, j + 1); if (k < 0) return null; j = k + 1; continue; }
      if (ch === "{") {                                                       // {…} — 중첩 · 문자열 · 템플릿 건너뛰기
        var depth = 0;
        for (; j < n; j++) {
          var c = s[j];
          if (c === '"' || c === "'" || c === "`") { var e = j + 1; while (e < n && s[e] !== c) { if (s[e] === "\\") e++; e++; } j = e; continue; }
          if (c === "{") depth++;
          else if (c === "}") { depth--; if (depth === 0) break; }
        }
        if (j >= n) return null;                                              // { 가 안 닫힘 — 속성 안 => 의 > 다
        j++; continue;
      }
      j++;
    }
    return null;
  }
  /** JSX — '<' 앞이 «값이 올 자리»인가(a<b 비교를 거른다) */
  function jsxValueSpot(s, i) {
    var t = s.slice(0, i).replace(/\s+$/, "");
    if (!t) return true;
    if (/(^|[^\w$])(return|yield|await|default|case|in|of|typeof|void|else|do)$/.test(t)) return true;
    return !/[\w$)\]]/.test(t[t.length - 1]);
  }
  var loading = null;

  /** Monaco 를 아예 안 받기로 미리 정하는 경우(입력칸으로 연다) */
  function noMonaco() { return !!window.MF_NO_MONACO || mobile(); }
  function mobile() {
    try { return matchMedia("(pointer: coarse)").matches && !matchMedia("(pointer: fine)").matches; } catch (e) { return false; }
  }
  function dark() {
    var t = document.documentElement.getAttribute("data-theme");
    if (t) return t === "dark";
    try { return matchMedia("(prefers-color-scheme: dark)").matches; } catch (e) { return false; }
  }

  /** Monaco 를 한 번만 받는다. 못 받으면 null */
  function load() {
    if (loading) return loading;
    loading = new Promise(function (resolve) {
      if (noMonaco()) { resolve(null); return; }
      var settled = false;
      var done = function (m) { if (settled) return; settled = true; clearTimeout(timer); resolve(m || null); };
      var timer = setTimeout(function () { done(null); }, 15000);
      /* 작업 스레드(worker)는 다른 출처(CDN)에서 바로 못 띄운다 — 같은 출처의 blob 이 CDN 의 것을 불러오게 한다 */
      window.MonacoEnvironment = {
        getWorkerUrl: function () {
          var src = "self.MonacoEnvironment={baseUrl:'" + BASE + "/'};importScripts('" + BASE + "/vs/base/worker/workerMain.js');";
          return URL.createObjectURL(new Blob([src], { type: "text/javascript" }));
        },
      };
      var s = document.createElement("script");
      s.src = BASE + "/vs/loader.js";
      s.onerror = function () { done(null); };
      s.onload = function () {
        try {
          window.require.config({ paths: { vs: BASE + "/vs" }, "vs/nls": { availableLanguages: { "*": "ko" } } });
          window.require(["vs/editor/editor.main"], function () { done(window.monaco); }, function () { done(null); });
        } catch (e) { done(null); }
      };
      document.head.appendChild(s);
    });
    return loading;
  }

  /** javascript 글 text 의 offset 글자가 문자열 · 주석 · 정규식 안인가(Monaco 색칠기로 본다) */
  function inStrOrComment(monaco, text, offset) {
    var lines = monaco.editor.tokenize(text.slice(0, offset + 1), "javascript");
    var li = lines.length - 1, toks = lines[li], col = text.slice(0, offset + 1).split("\n")[li].length - 1, type = "";
    for (var k = 0; k < toks.length; k++) if (toks[k].offset <= col) type = toks[k].type;
    return /comment|string|regexp/.test(type);
  }

  /* ── Emmet ── */
  /** emmet-monaco-es 를 한 번만 받는다(편집기와 나란히 — 서로 안 기다린다). 못 받으면 null */
  function loadEmmet() {
    if (emmetLoading) return emmetLoading;
    emmetState = "loading";
    emmetLoading = new Promise(function (resolve) {
      var settled = false;
      var done = function (E) { if (settled) return; settled = true; clearTimeout(timer); emmetState = E ? "ready" : "failed"; resolve(E || null); };
      var timer = setTimeout(function () { done(null); }, 10000);
      var s = document.createElement("script");
      s.src = window.MF_EMMET_URL || EMMET_URL;
      if (!window.MF_EMMET_URL) s.integrity = EMMET_SRI;
      s.crossOrigin = "anonymous";
      s.onload = function () { done(window.emmetMonaco || null); };
      s.onerror = function () { done(null); };
      document.head.appendChild(s);
    });
    return emmetLoading;
  }
  var cssProps = null;
  /** 이 브라우저가 아는 CSS 속성 이름(케밥) — C 규칙용. 처음 한 번 만든다 */
  function cssPropList() {
    if (cssProps) return cssProps;
    cssProps = [];
    var st = document.documentElement.style, seen = {};
    for (var k in st) {
      if (typeof st[k] === "function" || /^\d/.test(k) || /^[wW]ebkit/.test(k)) continue;
      var n = k.replace(/[A-Z]/g, function (c) { return "-" + c.toLowerCase(); });
      if (!seen[n]) { seen[n] = 1; cssProps.push(n); }
    }
    return cssProps;
  }
  function itemLabel(s) { return typeof s.label === "string" ? s.label : (s.label && s.label.label) || ""; }
  /** H 규칙 — 약어 앞이 줄 첫머리이거나 마지막 `>` 뒤가 공백뿐일 때만(본문 글자 끝의 낱말은 숨김) */
  function keepHtml(s, line) {
    var r = s.range, sc = r && (r.startColumn || (r.insert && r.insert.startColumn));
    if (!sc) return true;
    var t = line.slice(0, sc - 1), k = t.lastIndexOf(">");
    return /^\s*$/.test(k >= 0 ? t.slice(k + 1) : t);
  }
  /** C 규칙 — 약어가 실제 CSS 속성 이름의 앞부분이면 숨긴다(Monaco 의 속성 제안에 맡김) */
  function keepCss(s) {
    var a = s.filterText || itemLabel(s);
    if (!/^[a-z-]+$/.test(a)) return true;
    var list = cssPropList();
    for (var i = 0; i < list.length; i++) if (list[i].indexOf(a) === 0) return false;
    return true;
  }
  /** JSX — 커서 앞 글에서 약어를 뗀다. { abbr, start(0부터) } 또는 null */
  function extractAbbr(s) {
    var stack = [], PAIR = { "[": "]", "{": "}", "(": ")" }, i;
    for (i = s.length - 1; i >= 0; i--) {
      var c = s[i];
      if (c === "]" || c === "}" || c === ")") { stack.push(c); continue; }
      if (c === "[" || c === "{" || c === "(") {
        if (!stack.length) break;
        if (stack.pop() !== PAIR[c]) return null;
        continue;
      }
      if (stack.length) continue;
      if (!/[A-Za-z0-9_$.#>+*^@:!\-]/.test(c)) break;
    }
    if (stack.length) return null;
    var start = i + 1, a = s.slice(start), lead = /^[>+^*]+/.exec(a);
    if (lead) { start += lead[0].length; a = a.slice(lead[0].length); }
    if (!/^[A-Za-z.#(\[]/.test(a)) return null;
    return { abbr: a, start: start };
  }
  /** b 가 JSX 태그의 끝 `>` 로 끝나는가 */
  function jsxTagEnd(b) {
    if (/\/>$/.test(b) || /<\/[\w.$:-]*>$/.test(b)) return true;
    for (var i = b.lastIndexOf("<"); i >= 0; i = b.lastIndexOf("<", i - 1)) {
      if (jsxOpenTag(b, i)) return jsxValueSpot(b, i);
      if (i === 0) break;
    }
    return false;
  }
  /** b 가 `}` 로 끝날 때 — 짝 `{` 가 JSX 태그 끝 `>` 바로 뒤이거나 그 줄의 첫 글자인가(JSX 식 묶음) */
  function jsxBraceEnd(b) {
    var d = 0;
    for (var i = b.length - 1; i >= 0; i--) {
      var c = b[i];
      if (c === '"' || c === "'" || c === "`") { var k = b.lastIndexOf(c, i - 1); if (k < 0) return false; i = k; continue; }
      if (c === "}") d++;
      else if (c === "{") {
        d--;
        if (d === 0) {
          var pre = b.slice(0, i).replace(/[ \t]+$/, "");
          if (pre === "" || pre[pre.length - 1] === "\n") return true;
          pre = pre.replace(/\s+$/, "");
          return pre[pre.length - 1] === ">" && jsxTagEnd(pre);
        }
      }
    }
    return false;
  }
  /** JSX 자리 판별 — 약어 앞 글(before)이 JSX 태그가 올 자리로 끝나는가 */
  function jsxSpot(before) {
    var b = before.replace(/\s+$/, "");
    if (!b) return false;                                                    // 줄 첫머리(앞이 빈 문서)
    if (/=>$/.test(b)) return true;                                          // (a)
    var last = b[b.length - 1];
    if (last === ">") return jsxTagEnd(b);                                   // (b)
    if (last === "(") {                                                      // (c)
      var t = b.slice(0, -1).replace(/\s+$/, "");
      return /(^|[^\w$])return$/.test(t) || /=>$/.test(t) || /[?:]$/.test(t) || /&&$|\|\|$/.test(t) || (/=$/.test(t) && !/[=!<>]=$/.test(t));
    }
    if (/(^|[^\w$])return$/.test(b)) return true;                            // (d)
    if (/&&$|\|\|$|\?$/.test(b)) return true;                                // (e)
    if (last === ":") return b.slice(b.lastIndexOf("\n") + 1, -1).indexOf("?") >= 0;   // (f) 삼항
    if (last === "}") return jsxBraceEnd(b);                                 // (g)
    return false;
  }
  /** JSX 공급자 — expandAbbreviation 만 빌린다 */
  function jsxProvider(monaco, E) {
    var NONE = { suggestions: [] };
    var field = function (i, ph) { return "\u0001" + i + "\u0002" + (ph || "") + "\u0003"; };
    /* 스니펫 글로 바꾸기 — 라이브러리 원 출력은 $ 를 이미 \$ 로 낸다(p{a\$b} → <p>a\$b</p> · 2026-12-10 실측). 그 두 글자는 그대로 둔다 */
    var esc = function (x) { return x.replace(/\\\$|[\\$}]/g, function (c) { return c.length > 1 ? c : "\\" + c; }); };
    /* 숨은 항목 — 자리는 맞는데 펼치지 않을 때. 0개를 돌려주면 Monaco 가 다음 글자에서 이 공급자를 다시 안 부른다(2026-12-10 실측) */
    var HID = function (pos, start, abbr) {
      return { suggestions: [{ label: "\uffff", kind: monaco.languages.CompletionItemKind.Snippet, insertText: abbr, filterText: "\uffff", sortText: "\uffff",
        range: new monaco.Range(pos.lineNumber, start + 1, pos.lineNumber, pos.column) }], incomplete: true };
    };
    return function (model, pos) {
      var own = emmetOwner[model.uri.toString()];
      if (!own || !own.on() || own.mode !== "jsx") return NONE;
      var line = model.getLineContent(pos.lineNumber).slice(0, pos.column - 1);
      var hit = extractAbbr(line);
      if (!hit) return NONE;
      var abbr = hit.abbr;
      var full = model.getValueInRange({ startLineNumber: 1, startColumn: 1, endLineNumber: pos.lineNumber, endColumn: pos.column });
      var off = full.length - (line.length - hit.start);
      if (inStrOrComment(monaco, full, off)) return NONE;
      var before = model.getValueInRange({ startLineNumber: Math.max(1, pos.lineNumber - 30), startColumn: 1, endLineNumber: pos.lineNumber, endColumn: hit.start + 1 });
      if (!jsxSpot(before)) return NONE;
      var comp = /^[A-Z][\w$]*(\.[A-Z][\w$]*)*$/.test(abbr);
      if (/^[a-z][a-z0-9]*$/.test(abbr)) { if (!HTML_TAGS[abbr] && !/^lorem\d*$/.test(abbr)) return HID(pos, hit.start, abbr); }
      else if (!comp && !/[.#>*+\[{(]/.test(abbr)) return HID(pos, hit.start, abbr);
      if (!comp && !/[>*+]/.test(abbr)) {                                    // 문서에 있는 이름이면 숨김(VS Code 와 같은 꼴 · 대문자 컴포넌트는 예외)
        var all = model.getValue(), at = model.getOffsetAt({ lineNumber: pos.lineNumber, column: hit.start + 1 });
        var rest = all.slice(0, at) + " " + all.slice(at + abbr.length);
        var re = /(?<![\w$]|<\/?)[A-Za-z_$][\w$]*/g, m;
        while ((m = re.exec(rest))) if (abbr === m[0] || abbr.indexOf(m[0] + ".") === 0) return HID(pos, hit.start, abbr);
      }
      var out;
      try { out = E.expandAbbreviation(abbr, { type: "markup", syntax: "jsx", options: { "output.field": field, "output.selfClosingStyle": "xhtml" } }); } catch (e) { return HID(pos, hit.start, abbr); }
      if (!out) return HID(pos, hit.start, abbr);
      var plain = out.replace(/\u0001\d+\u0002([^\u0003]*)\u0003/g, "$1");
      if ((plain.indexOf("<") < 0 && !/^lorem\d*$/.test(abbr)) || plain === abbr) return HID(pos, hit.start, abbr);
      var snip = "", re2 = /\u0001(\d+)\u0002([^\u0003]*)\u0003/g, last = 0, f;
      while ((f = re2.exec(out))) { snip += esc(out.slice(last, f.index)) + "${" + f[1] + (f[2] ? ":" + esc(f[2]) : "") + "}"; last = re2.lastIndex; }
      snip += esc(out.slice(last));
      return {
        suggestions: [{
          label: abbr, kind: monaco.languages.CompletionItemKind.Snippet, detail: "Emmet 약어", documentation: plain,
          insertText: snip, insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          range: new monaco.Range(pos.lineNumber, hit.start + 1, pos.lineNumber, pos.column), filterText: abbr, sortText: "0",
        }],
        incomplete: true,
      };
    };
  }
  /** 페이지에서 한 번 — HTML · CSS 는 라이브러리 공급자를 감싸고, JSX 는 우리 공급자 */
  function registerEmmet(monaco, E) {
    if (emmetDone) return;
    emmetDone = true;
    var L = monaco.languages, orig = L.registerCompletionItemProvider, got = { html: [], css: [] };
    L.registerCompletionItemProvider = function (lang, prov) { (got[lang] = got[lang] || []).push(prov); return { dispose: function () {} }; };
    try { E.emmetHTML(monaco, ["html"]); E.emmetCSS(monaco, ["css"]); }
    finally { L.registerCompletionItemProvider = orig; }
    E.registerCustomSnippets("html", { "!": EMMET_BANG });
    ["html", "css"].forEach(function (lang) {
      got[lang].forEach(function (p) {
        var w = {
          triggerCharacters: p.triggerCharacters,
          provideCompletionItems: function (model, pos, ctx, tok) {
            var own = emmetOwner[model.uri.toString()];
            if (!own || !own.on() || own.mode !== lang) return { suggestions: [] };
            return Promise.resolve(p.provideCompletionItems(model, pos, ctx, tok)).then(function (r) {
              if (!r || !r.suggestions) return r;
              var line = model.getLineContent(pos.lineNumber);
              r.suggestions = r.suggestions.map(function (s) { return (lang === "html" ? keepHtml(s, line) : keepCss(s)) ? s : Object.assign({}, s, { filterText: "\uffff" }); });
              return r;
            });
          },
        };
        if (p.resolveCompletionItem) w.resolveCompletionItem = function (item, tok) { return p.resolveCompletionItem(item, tok); };
        orig.call(L, lang, w);
      });
    });
    orig.call(L, "javascript", { triggerCharacters: [".", "#", ">", "*", "+", "]", "}", ")", "^", "$"], provideCompletionItems: jsxProvider(monaco, E) });
  }

  function monacoEditor(monaco, host, o) {
    host.textContent = "";
    var ed = monaco.editor.create(host, {
      model: null,
      theme: dark() ? "vs-dark" : "vs",
      automaticLayout: true,
      minimap: { enabled: false },
      fontSize: 14,
      lineHeight: 21,
      tabSize: 2,
      insertSpaces: true,
      detectIndentation: false,
      fontFamily: '"JetBrains Mono", Consolas, "D2Coding", monospace',
      fontLigatures: false,   /* 합자 끔 — >= · === 가 한 글자로 합쳐 보이면 보고 칠 수 없다(Monaco 기본도 false 지만 못박아 둔다) */
      scrollBeyondLastLine: false,
      wordWrap: "on",
      lineNumbersMinChars: 3,
      padding: { top: 8, bottom: 8 },
      fixedOverflowWidgets: true,
      ariaLabel: o.ariaLabel || "코드 편집기",
    });
    var models = {}, cur = null, autoClose = o.autoCloseTags !== false, inner = false, jsx = !!o.jsx;
    var emmetOn = o.emmet !== false && !!o.emmet;
    if (o.emmet) loadEmmet().then(function (E) { if (E) registerEmmet(monaco, E); });

    /* `>` 로 여는 태그가 끝났으면 뒤에 닫는 태그를 넣는다 */
    function closeTag(e) {
      if (inner || !autoClose || e.isUndoing || e.isRedoing || e.isFlush) return;
      var model = ed.getModel();
      if (!model || model.getLanguageId() !== "html" || e.changes.length !== 1 || e.changes[0].text !== ">") return;
      var r = e.changes[0].range, line = r.startLineNumber, col = r.startColumn + 1;      // `>` 바로 뒤
      var before = model.getValueInRange({ startLineNumber: Math.max(1, line - 30), startColumn: 1, endLineNumber: line, endColumn: col });
      var m = /<([a-zA-Z][\w-]*)(?:\s(?:[^<>"']|"[^"]*"|'[^']*')*)?>$/.exec(before);
      if (!m || /\/>$/.test(m[0]) || VOID[m[1].toLowerCase()]) return;
      var after = model.getLineContent(line).slice(col - 1);
      if (after.indexOf("</" + m[1]) === 0) return;                                      // 이미 닫혀 있다
      var close = "</" + m[1] + ">";
      setTimeout(function () {
        if (ed.getModel() !== model) return;
        inner = true;
        try {
          ed.executeEdits("mf-close-tag", [{ range: new monaco.Range(line, col, line, col), text: close, forceMoveMarkers: false }],
            [new monaco.Selection(line, col, line, col)]);
        } finally { inner = false; }
      }, 0);
    }
    /* JSX — `>` 로 여는 태그가 끝났으면 뒤에 닫는 태그를 넣는다(jsx 옵션 · javascript 모델) */
    function closeJsx(e) {
      if (!jsx || inner || !autoClose || e.isUndoing || e.isRedoing || e.isFlush) return;
      var model = ed.getModel();
      if (!model || model.getLanguageId() !== "javascript" || e.changes.length !== 1 || e.changes[0].text !== ">") return;
      var r = e.changes[0].range, line = r.startLineNumber, col = r.startColumn + 1;      // `>` 바로 뒤
      var before = model.getValueInRange({ startLineNumber: Math.max(1, line - 30), startColumn: 1, endLineNumber: line, endColumn: col });
      var found = null;
      for (var i = before.lastIndexOf("<"); i >= 0; i = before.lastIndexOf("<", i - 1)) {
        var t = jsxOpenTag(before, i);
        if (t) { found = { at: i, name: t.name }; break; }
        if (i === 0) break;
      }
      if (!found || VOID[found.name] || !jsxValueSpot(before, found.at)) return;          // 빈 요소는 소문자 이름만(대문자는 컴포넌트)
      var full = model.getValueInRange({ startLineNumber: 1, startColumn: 1, endLineNumber: line, endColumn: col });
      if (inStrOrComment(monaco, full, full.length - (before.length - found.at))) return;
      var close = "</" + found.name + ">";
      if (model.getLineContent(line).slice(col - 1).indexOf(close) === 0) return;          // 이미 닫혀 있다
      setTimeout(function () {
        if (ed.getModel() !== model) return;
        inner = true;
        try {
          ed.executeEdits("mf-jsx-close", [{ range: new monaco.Range(line, col, line, col), text: close, forceMoveMarkers: false }],
            [new monaco.Selection(line, col, line, col)]);
        } finally { inner = false; }
      }, 0);
    }
    ed.onDidChangeModelContent(function (e) {
      closeTag(e); closeJsx(e);
      if (o.onChange) o.onChange(ed.getValue(), cur);
    });
    ed.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, function () { if (o.onSubmit) o.onSubmit(); });

    var mq = null, onTheme = function () { monaco.editor.setTheme(dark() ? "vs-dark" : "vs"); };
    try { mq = matchMedia("(prefers-color-scheme: dark)"); mq.addEventListener("change", onTheme); } catch (e) { mq = null; }

    var api = {
      kind: "monaco",
      open: function (key, value, language) {
        if (!models[key]) {
          models[key] = monaco.editor.createModel(value || "", language || o.language || "plaintext");
          models[key].setEOL(monaco.editor.EndOfLineSequence.LF);   // 🔴 Windows 에서는 기본이 \r\n — 저장 · 채점 · 백업이 \n 이어야 한다
        }
        cur = key;
        ed.setModel(models[key]);
        var lang = models[key].getLanguageId();
        var mode = lang === "html" ? "html" : lang === "css" ? "css" : lang === "javascript" && jsx ? "jsx" : null;
        if (mode) emmetOwner[models[key].uri.toString()] = { mode: mode, on: function () { return emmetOn; } };
      },
      get: function (key) { var m = models[key === undefined ? cur : key]; return m ? m.getValue() : ""; },
      set: function (key, value) {
        var m = models[key === undefined ? cur : key];
        if (!m) return;
        if (m === ed.getModel()) { var sc = ed.getContribution("snippetController2"); if (sc && sc.cancel) sc.cancel(); }   /* Emmet 으로 펼친 뒤 남은 스니펫 모드를 끝낸다 — 안 끝내면 다음 Tab 이 «다음 칸»에 먹힌다 */
        inner = true;
        try { m.pushEditOperations([], [{ range: m.getFullModelRange(), text: value || "" }], function () { return null; }); }
        finally { inner = false; }
      },
      setAutoClose: function (b) { autoClose = !!b; },
      setEmmet: function (b) {   /* 끈 채로 연 페이지에서 처음 켜면 그때 받는다(registerEmmet 은 한 번만) */
        emmetOn = !!b;
        if (emmetOn) loadEmmet().then(function (E) { if (E) registerEmmet(monaco, E); });
      },
      focus: function () { ed.focus(); },
      hasFocus: function () { return ed.hasTextFocus(); },
      dispose: function () {
        if (mq) mq.removeEventListener("change", onTheme);
        ed.dispose();
        Object.keys(models).forEach(function (k) { delete emmetOwner[models[k].uri.toString()]; models[k].dispose(); });
        models = {};
      },
      raw: ed,
    };
    api.open(o.key || "main", o.value, o.language);
    return api;
  }

  /* Monaco 를 못 띄울 때 — 평범한 입력칸(Tab 은 두 칸 · Ctrl+Enter 는 제출) */
  function textareaEditor(host, o) {
    host.textContent = "";
    var ta = document.createElement("textarea");
    ta.className = "mf-ta";
    ta.spellcheck = false;
    ta.setAttribute("autocomplete", "off");
    ta.setAttribute("autocapitalize", "off");
    ta.setAttribute("aria-label", o.ariaLabel || "코드 입력칸");
    ta.placeholder = "여기에 작성하세요";
    host.appendChild(ta);
    var values = {}, cur = null;
    ta.addEventListener("input", function () { values[cur] = ta.value; if (o.onChange) o.onChange(ta.value, cur); });
    ta.addEventListener("keydown", function (e) {
      if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); var s = ta.selectionStart; ta.setRangeText("  ", s, ta.selectionEnd, "end"); ta.dispatchEvent(new Event("input")); }
      else if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); if (o.onSubmit) o.onSubmit(); }
    });
    var api = {
      kind: "textarea",
      open: function (key, value) { if (!(key in values)) values[key] = value || ""; cur = key; ta.value = values[key]; },
      get: function (key) { return values[key === undefined ? cur : key] || ""; },
      set: function (key, value) { key = key === undefined ? cur : key; values[key] = value || ""; if (key === cur) ta.value = values[key]; },
      setAutoClose: function () {},
      setEmmet: function () {},
      focus: function () { ta.focus(); },
      hasFocus: function () { return document.activeElement === ta; },
      dispose: function () { ta.remove(); },
    };
    api.open(o.key || "main", o.value, o.language);
    return api;
  }

  /** host 가 그 사이 화면에서 사라졌으면(다른 문제로 넘어감) null */
  function create(host, o) {
    o = o || {};
    host.innerHTML = '<div class="mf-loading">편집기를 불러오는 중…</div>';
    if (o.emmet && !noMonaco()) loadEmmet();                                  // 편집기와 나란히 — 서로 안 기다린다(입력칸으로 열 것을 미리 알면 안 받음)
    return load().then(function (monaco) {
      if (!host.isConnected) return null;
      if (monaco) { try { return monacoEditor(monaco, host, o); } catch (e) { /* 아래로 */ } }
      return textareaEditor(host, o);
    });
  }

  window.MFEditor = { create: create, load: load, VERSION: VER, emmetState: function () { return emmetState; } };
})();
