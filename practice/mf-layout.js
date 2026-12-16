/**
 * 연습장 공용 배치 스크립트 — 나누는 막대(끌기 · 화살표 · 저장) · 문제 목록 서랍(☰) · 결과 칸 탭 · 긴 연습장 이름 말줄임.
 * CSS 는 mf-layout.css. 풀이 페이지가 본문 뼈대 «뒤», 페이지 스크립트 «앞»에서 <script src="../mf-layout.js"> 로 부른다.
 * 페이지 스크립트가 부르는 것은 window.MF_LAYOUT.tabs(build · show · label · toggle)뿐이다. split · key · setNav 는 검사용.
 * 나눈 비율은 localStorage 의 "mf-split:<과목>/<세트>" — 진행 상황 키와 따로다.
 */
(function () {
  "use strict";
  var root = document.documentElement;
  var DEF = { x: 40, y: 50 }, LIM = { x: [22, 70], y: [25, 80] };
  var parts = decodeURIComponent(location.pathname).split("/");
  var KEY = "mf-split:" + parts.slice(-2).join("/").replace(/\.html$/, "");
  var cur = { x: DEF.x, y: DEF.y };
  try {
    var s = JSON.parse(localStorage.getItem(KEY) || "null");
    if (s && typeof s.x === "number" && typeof s.y === "number") cur = { x: s.x, y: s.y };
  } catch (e) { /* 저장이 막혀도 기본값으로 */ }

  function clamp(a, v) { return Math.min(LIM[a][1], Math.max(LIM[a][0], Math.round(v))); }
  function apply(a, v, keep) {
    cur[a] = clamp(a, v);
    root.style.setProperty(a === "x" ? "--mf-split-x" : "--mf-split-y", cur[a] + "%");
    var g = document.querySelector('.gutter[data-axis="' + a + '"]');
    if (g) g.setAttribute("aria-valuenow", String(cur[a]));
    if (keep) { try { localStorage.setItem(KEY, JSON.stringify(cur)); } catch (e) {} }
  }
  apply("x", cur.x, false);
  apply("y", cur.y, false);

  /* 끌기 — 막대에 포인터를 붙잡아 두고(setPointerCapture), 끄는 동안 iframe 은 포인터를 못 받게(.mf-dragging) */
  document.addEventListener("pointerdown", function (e) {
    var g = e.target.closest ? e.target.closest(".gutter") : null;
    if (!g || e.button !== 0) return;
    var a = g.getAttribute("data-axis"), box = document.getElementById(a === "x" ? "main" : "paneR");
    if (!box) return;
    e.preventDefault();
    var r = box.getBoundingClientRect();
    try { g.setPointerCapture(e.pointerId); } catch (err) {}
    root.classList.add("mf-dragging");
    function move(ev) { apply(a, a === "x" ? (ev.clientX - r.left) / r.width * 100 : (ev.clientY - r.top) / r.height * 100, false); }
    function up() {
      g.removeEventListener("pointermove", move); g.removeEventListener("pointerup", up); g.removeEventListener("pointercancel", up);
      root.classList.remove("mf-dragging");
      apply(a, cur[a], true);
    }
    g.addEventListener("pointermove", move); g.addEventListener("pointerup", up); g.addEventListener("pointercancel", up);
  });
  document.addEventListener("dblclick", function (e) {
    var g = e.target.closest ? e.target.closest(".gutter") : null;
    if (g) apply(g.getAttribute("data-axis"), DEF[g.getAttribute("data-axis")], true);
  });

  /* 긴 연습장 이름 — <select> 의 글자는 브라우저에 따라 text-overflow 가 안 먹는다(2026-12-10 시범: 폭 504 를 주었는데 410~455 로 잘림).
     고른 이름을 겹친 글자(.set-pick-label)로 그려 거기서 말줄임(…). select 는 그대로 눌러 고른다(글자만 투명 — mf-layout.css) */
  var pick = document.getElementById("setPick");
  if (pick && pick.parentNode) {
    var pickBox = document.createElement("span"), pickLab = document.createElement("span");
    pickBox.className = "set-pick-box";
    pickLab.className = "set-pick-label";
    pickLab.setAttribute("aria-hidden", "true");
    pick.parentNode.insertBefore(pickBox, pick);
    pickBox.appendChild(pick);
    pickBox.appendChild(pickLab);
    var syncPick = function () { var o = pick.selectedOptions && pick.selectedOptions[0]; pickLab.textContent = o ? o.text : ""; };
    syncPick();
    pick.addEventListener("change", syncPick);
    /* 목록은 mf-nav.js 가 DOMContentLoaded 에 채운다 — 그 뒤에 한 번 더 */
    document.addEventListener("DOMContentLoaded", function () { setTimeout(syncPick, 0); });
  }

  /* 문제 목록 서랍 — 열린 동안 서랍 밖(body 의 다른 자식)을 inert 로: Tab 이 상단 바 · 본문 · 버튼 막대로 새지 않는다(2026-12-10 시범).
     aria-hidden 인 자리(React 채점 자리 · 엔진 확인 iframe)는 건드리지 않는다 */
  var btn = document.getElementById("navBtn"), drawer = document.getElementById("navDrawer"),
      scrim = document.getElementById("navScrim"), closeB = document.getElementById("navClose");
  function outside() {
    return Array.prototype.filter.call(document.body.children, function (el) {
      return el !== drawer && el !== scrim && el.tagName !== "SCRIPT" && el.getAttribute("aria-hidden") !== "true";
    });
  }
  /* back: true = ☰ 버튼으로, "title" = 문제 제목으로(번호를 골라 닫을 때 — 누른 번호 버튼은 다시 그려져 없어진다), 그 밖 = 옮기지 않음 */
  function setNav(open, back) {
    if (!btn || !drawer) return;
    root.classList.toggle("mf-nav-open", open);
    btn.setAttribute("aria-expanded", String(open));
    outside().forEach(function (el) { el.inert = open; });
    if (scrim) scrim.hidden = !open;
    if (open) { var c = drawer.querySelector(".nb.cur") || drawer.querySelector("button"); if (c) c.focus(); return; }
    if (back === "title") {
      var t = document.querySelector("#paneQ .p-title") || document.getElementById("paneQ");
      if (t) { if (!t.hasAttribute("tabindex")) t.setAttribute("tabindex", "-1"); t.focus(); }
    } else if (back) btn.focus();
  }
  if (btn) btn.addEventListener("click", function () { setNav(!root.classList.contains("mf-nav-open"), true); });
  if (closeB) closeB.addEventListener("click", function () { setNav(false, true); });
  if (scrim) scrim.addEventListener("click", function () { setNav(false, true); });
  /* 번호를 누르면 페이지의 #nav 처리(go)가 먼저 돌고, 여기서 서랍을 닫는다.
     「즐겨찾기만 보기」는 페이지가 목록을 다시 그려 누른 버튼이 없어진다 — 새 버튼으로 포커스를 되돌린다 */
  if (drawer) drawer.addEventListener("click", function (e) {
    if (!e.target.closest) return;
    if (e.target.closest(".nb")) setNav(false, "title");
    else if (e.target.closest("#favOnly")) { var f = document.getElementById("favOnly"); if (f) f.focus(); }
  });

  /* 결과 칸 탭 — 페이지가 #paneOut 안에 .rtabs(빈 tablist) + .rpanels > .rpanel[data-tab] 를 그리고 tabs.build() 를 부른다.
     숨은 탭은 크기를 둔 채 감춘다(CSS .rpanel:not(.on)) + inert(Tab 순서 · 화면 읽기에서 뺌 — textContent 는 그대로 읽힌다).
     1023px 이하는 탭 없이 모두 보인다(inert 없음) */
  var narrowMq = window.matchMedia("(max-width: 1023px)");
  var curTab = null, prevTab = null;
  function panels() { return Array.prototype.slice.call(document.querySelectorAll("#paneOut .rpanel")); }
  function tabOf(id) { return document.getElementById("tab-" + id); }
  function paintTabs() {
    var narrow = narrowMq.matches;
    panels().forEach(function (p) {
      var on = narrow || p.id === curTab;
      p.classList.toggle("on", on);
      p.inert = !on;
      if (narrow) p.removeAttribute("tabindex"); else p.tabIndex = 0;
      var t = tabOf(p.id);
      if (t) { t.setAttribute("aria-selected", String(p.id === curTab)); t.tabIndex = p.id === curTab ? 0 : -1; }
    });
  }
  var tabs = {
    build: function () {
      var list = document.querySelector("#paneOut .rtabs");
      if (!list) return;
      list.innerHTML = "";
      curTab = null; prevTab = null;
      panels().forEach(function (p) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "rtab"; b.id = "tab-" + p.id;
        b.setAttribute("role", "tab"); b.setAttribute("aria-controls", p.id);
        b.textContent = p.getAttribute("data-tab");
        b.hidden = p.hidden;
        p.setAttribute("role", "tabpanel"); p.setAttribute("aria-labelledby", b.id);
        list.appendChild(b);
        if (!curTab && !p.hidden) curTab = p.id;
      });
      paintTabs();
    },
    show: function (id) {
      var p = document.getElementById(id);
      if (!p || p.hidden) return;
      if (curTab !== id) { prevTab = curTab; curTab = id; }
      paintTabs();
      if (narrowMq.matches) p.scrollIntoView({ block: "nearest" });
    },
    label: function (id, text, cls) {
      var t = tabOf(id);
      if (!t) return;
      t.textContent = text;
      t.classList.toggle("ok", cls === "ok");
      t.classList.toggle("bad", cls === "bad");
    },
    toggle: function (id, on) {
      var p = document.getElementById(id), t = tabOf(id);
      if (!p) return;
      p.hidden = !on;
      if (t) t.hidden = !on;
      if (!on && curTab === id) {
        var back = prevTab && document.getElementById(prevTab) && !document.getElementById(prevTab).hidden ? prevTab : null;
        if (!back) { var first = panels().filter(function (x) { return !x.hidden; })[0]; back = first ? first.id : null; }
        curTab = back; prevTab = null;
      }
      paintTabs();
    },
  };
  if (narrowMq.addEventListener) narrowMq.addEventListener("change", paintTabs);
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest(".rtab") : null;
    if (t) tabs.show(t.getAttribute("aria-controls"));
  });

  /* 키보드 — 막대: ←/→(세로 막대) · ↑/↓(가로 막대) 2%씩, Home = 기본값. 탭: ←/→ · Home · End(고르면 바로 바뀜). 서랍: Esc 로 닫기 */
  document.addEventListener("keydown", function (e) {
    var g = e.target.closest ? e.target.closest(".gutter") : null;
    if (g) {
      var a = g.getAttribute("data-axis");
      if (e.key === "Home") { apply(a, DEF[a], true); e.preventDefault(); return; }
      var d = a === "x" ? { ArrowLeft: -2, ArrowRight: 2 }[e.key] : { ArrowUp: -2, ArrowDown: 2 }[e.key];
      if (d) { apply(a, cur[a] + d, true); e.preventDefault(); }
      return;
    }
    var tb = e.target.closest ? e.target.closest(".rtab") : null;
    if (tb) {
      var all = Array.prototype.filter.call(tb.parentNode.children, function (b) { return !b.hidden; });
      var i = all.indexOf(tb), j = -1;
      if (e.key === "ArrowRight") j = (i + 1) % all.length;
      else if (e.key === "ArrowLeft") j = (i - 1 + all.length) % all.length;
      else if (e.key === "Home") j = 0;
      else if (e.key === "End") j = all.length - 1;
      if (j >= 0) { e.preventDefault(); tabs.show(all[j].getAttribute("aria-controls")); all[j].focus(); return; }
    }
    if (e.key === "Escape" && root.classList.contains("mf-nav-open")) setNav(false, true);
  });

  window.MF_LAYOUT = { split: function () { return { x: cur.x, y: cur.y }; }, key: KEY, setNav: setNav, tabs: tabs };
})();
