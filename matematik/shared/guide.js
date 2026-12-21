/* SPDX-License-Identifier: MIT
   Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia

   JEJAK Matematik — Dr RJ, the scripted guide of a chapter page.
   A fixed list of steps (window.GUIDE, written with the chapter's content) is shown one at a time in the guide panel:
   what to do, a button that goes there, a hint, and a way to skip. A step is finished when the page itself shows it
   was done (a section marked as read, an exercise checked, an Explorer task ticked), never by the pupil's say-so.
   There is no chat and no network request: nothing typed or done here leaves the browser. The step reached is kept
   with the chapter's progress (COURSE_API.state.guide).

   Step: { id, text: [en, ms], hint?: [en, ms], go?: "view/anchor", target?: css selector, pose?: avatar pose,
           need: [ {state: fn(S)} | {ev: name, test?: fn(data)} | {manual: true} ] }   (all conditions must hold)

   The idea and the look follow the owner's activity panel in IMPAK Technovation Park (src/uikit.js, createActivity;
   MIT, the same holders); this file is written for the engine in shared/course.js. */
(function () {
  "use strict";
  var G = window.GUIDE, API = window.COURSE_API, RZ = window.RZ;
  var say = document.getElementById("rjsay"), task = document.getElementById("rjtask"), bubble = document.getElementById("rjbubble"),
    av = document.getElementById("rjav"), list = document.getElementById("rjlist"), fab = document.getElementById("rjfab"), panel = document.getElementById("rzguide");
  if (!G || !G.steps || !G.steps.length || !API || !RZ || !task) return;
  var S = API.state, bi = API.bi, steps = G.steps, N = steps.length;
  if (!S.guide || typeof S.guide !== "object") S.guide = { i: 0, done: [], skipped: [] };
  var gs = S.guide; if (!Array.isArray(gs.done)) gs.done = []; if (!Array.isArray(gs.skipped)) gs.skipped = [];
  gs.i = Math.max(0, Math.min(+gs.i || 0, N));
  var seen = {}, hintOn = false, advT = null, flashT = null, coachT = null, coachEl = null, poseT = null, poseSrc = "";
  var reduced = false; try { reduced = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  function has(a, id) { return a.indexOf(id) >= 0; }
  function drop(a, id) { var k = a.indexOf(id); if (k >= 0) a.splice(k, 1); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function btn(cls, html, fn) { var b = el("button", "tb " + cls, html); b.type = "button"; b.addEventListener("click", fn); return b; }

  /* where a step sends the pupil, in words: "Notes §2", "Exercises B4" */
  var VN = { start: ["Start", "Mula"], notes: ["Notes", "Nota"], slides: ["Slides", "Slides"], examples: ["Examples", "Contoh"], exercises: ["Exercises", "Latihan"],
    lab: ["Explorer", "Explorer"], glossary: ["Glossary", "Glosari"], feedback: ["Feedback", "Maklum balas"] };
  function place(go) {
    var p = String(go || "").split("/"), v = VN[p[0]] || [p[0], p[0]], a = p[1] || "", m, x = ["", ""];
    if ((m = /^try-n(\d+)$/.exec(a))) x = [" §" + m[1] + " · Explorer", " §" + m[1] + " · Explorer"];
    else if ((m = /^n(\d+)$/.exec(a))) x = [" §" + m[1], " §" + m[1]];
    else if ((m = /^x(\d+)$/.exec(a))) x = [" " + m[1], " " + m[1]];
    else if (/^[abc]\d+$/.test(a)) x = [" " + a.toUpperCase(), " " + a.toUpperCase()];
    else if (a === "recall") x = [" · Recall", " · Ingat semula"];
    else if (a === "cando") x = [" · Checklist", " · Senarai semak"];
    return [v[0] + x[0], v[1] + x[1]];
  }

  /* ---------- is the current step done? ---------- */
  function met(st) {
    var need = st.need || [{ manual: true }];
    for (var k = 0; k < need.length; k++) {
      var c = need[k], ok = false;
      try {
        if (typeof c.state === "function") ok = !!c.state(S);
        else if (c.ev) ok = !!seen[st.id + "#" + k];
        else if (c.manual) ok = !!seen[st.id + "#manual"];
      } catch (e) { ok = false; }
      if (!ok) return false;
    }
    return true;
  }
  function manual(st) { return (st.need || [{ manual: true }]).some(function (c) { return c.manual; }); }

  /* ---------- drawing ---------- */
  /* one swap at a time: a pose asked for while a swap is under way replaces the picture that swap will show, so that
     a step that is already done when it is drawn (its own pose, then thumbs-up at once) loads one picture, not two */
  function pose(name) {
    var src = (window.RZ_AVS || {})[name] || (window.RZ_AVS || {}).explain; if (!av || !src) return;
    if (poseT) { poseSrc = src; return; }
    if (av.getAttribute("src") === src) return;
    if (reduced) { av.src = src; return; }
    poseSrc = src; av.classList.add("swap");
    poseT = setTimeout(function () { poseT = null; if (av.getAttribute("src") !== poseSrc) av.src = poseSrc; av.classList.remove("swap"); }, 110);
  }
  function flash(cls) { if (!bubble) return; bubble.classList.remove("task-new", "task-ok"); bubble.classList.add(cls); clearTimeout(flashT); flashT = setTimeout(function () { bubble.classList.remove(cls); }, 1600); }
  function dots() { return steps.map(function (s, k) { return '<i class="' + (has(gs.done, s.id) ? "d" : has(gs.skipped, s.id) ? "k" : "") + (k === gs.i ? " c" : "") + '"></i>'; }).join(""); }
  function drawList() {
    if (!list) return; var open = list.open, nd = gs.done.length;
    list.innerHTML = "<summary>" + bi("All steps", "Semua langkah") + '<span class="count">' + nd + "/" + N + "</span></summary><ol>" +
      steps.map(function (s, k) { var c = has(gs.done, s.id) ? "done" : has(gs.skipped, s.id) ? "skipped" : ""; if (k === gs.i) c += " current";
        var p = place(s.go); return '<li class="' + c + '"><button type="button" data-k="' + k + '">' + bi(p[0], p[1]) + "</button></li>"; }).join("") +
      '</ol><p class="rjnote"><button type="button" class="linkbtn" data-restart>' + bi("Start the guide again", "Mulakan semula panduan") + "</button></p>";
    list.open = open;
    Array.prototype.forEach.call(list.querySelectorAll("button[data-k]"), function (b) { b.addEventListener("click", function () { jump(+b.getAttribute("data-k")); }); });
    var r = list.querySelector("[data-restart]"); if (r) r.addEventListener("click", function () { gs.i = 0; gs.done = []; gs.skipped = []; seen = {}; API.save(); draw(true); });
  }
  /* Dr RJ stands at the bubble's bottom-right corner. A float of his size keeps the text clear of him, and this sets the
     height of the float above it so that the box sits at the bottom. Start from none and only grow: the bubble can
     end a little taller than it needs, never shorter than its text. */
  var sp = bubble && bubble.querySelector(".rjsp"), shape = bubble && bubble.querySelector(".rjshape");
  function fit() {
    if (!sp || !shape || !bubble.offsetWidth) return;
    var cs = getComputedStyle(bubble), pad = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0), sh = shape.offsetHeight, cur = 0;
    sp.style.height = "0px";
    for (var k = 0; k < 8; k++) { var want = Math.floor(bubble.clientHeight - pad - sh); if (want - cur < 1) break; cur = want; sp.style.height = cur + "px"; }
  }
  function draw(fresh) {
    clearTimeout(advT); advT = null; hintOn = false; task.innerHTML = "";
    if (fab) { var n = fab.querySelector(".rjn"); if (!n) { n = el("span", "rjn"); fab.appendChild(n); } n.textContent = gs.i >= N ? "✓" : String(gs.i + 1); }
    if (gs.i >= N) {
      if (say) { say.innerHTML = bi(G.done[0], G.done[1]); say.hidden = false; } pose("cheer");   /* the earlier steps may have hidden it */
      var left = steps.filter(function (s) { return !has(gs.done, s.id); });
      if (left.length) { task.appendChild(el("p", "ttext", bi("Steps you skipped are in the list below: click one to go back to it.", "Langkah yang anda langkau ada dalam senarai di bawah: klik satu untuk kembali kepadanya."))); }
      drawList(); return;
    }
    var st = steps[gs.i], p = place(st.go);
    if (say) say.innerHTML = gs.i === 0 && !gs.done.length ? bi(G.hello[0], G.hello[1]) : "";
    if (say) say.hidden = !say.innerHTML;
    pose(st.pose || "explain");
    task.appendChild(el("div", "thead", '<span class="tstep">' + bi("Step ", "Langkah ") + (gs.i + 1) + "/" + N + '</span><span class="tdots" aria-hidden="true">' + dots() + "</span>"));
    task.appendChild(el("p", "ttext", bi(st.text[0], st.text[1])));
    var hint = el("p", "thint", st.hint ? bi(st.hint[0], st.hint[1]) : ""); hint.hidden = true; task.appendChild(hint);
    var bar = el("div", "tbtns");
    if (st.go) bar.appendChild(btn("primary", bi("Go to: " + p[0], "Pergi ke: " + p[1]), function () { goTo(st); }));
    if (manual(st)) bar.appendChild(btn("", bi("Done", "Selesai"), function () { seen[st.id + "#manual"] = true; check(); }));
    if (st.hint) bar.appendChild(btn("", bi("Hint", "Petunjuk"), function () { hintOn = !hintOn; hint.hidden = !hintOn; fit(); }));
    bar.appendChild(btn("ghost", bi("Skip", "Langkau"), function () { if (!has(gs.skipped, st.id)) gs.skipped.push(st.id); gs.i++; API.save(); draw(true); }));
    task.appendChild(bar);
    drawList(); if (fresh) flash("task-new");
    check(); fit();
  }
  function goTo(st) {
    var p = String(st.go).split("/"); RZ.goTo(p[0], p[1]);
    /* point at the place once the view has been drawn (a "Try it yourself" box gets its id when the page loads) */
    setTimeout(function () { var t = null; try { t = st.target ? document.querySelector(st.target) : null; } catch (e) {}
      if (!t || !t.getClientRects().length) return; if (coachEl) coachEl.classList.remove("coach"); coachEl = t; t.classList.add("coach");
      clearTimeout(coachT); coachT = setTimeout(function () { t.classList.remove("coach"); if (coachEl === t) coachEl = null; }, 4600); }, 420);
  }
  function jump(k) { gs.i = Math.max(0, Math.min(k, N - 1)); API.save(); draw(true); }

  /* ---------- finishing a step ---------- */
  function check() {
    if (gs.i >= N || advT) return; var st = steps[gs.i]; if (!met(st)) return;
    if (!has(gs.done, st.id)) gs.done.push(st.id); drop(gs.skipped, st.id); API.save();
    var tt = task.querySelector(".ttext"); if (tt) tt.classList.add("done");
    var bar = task.querySelector(".tbtns"); if (bar) bar.innerHTML = "";
    var ok = el("p", "tok", "✓ " + bi("Done.", "Selesai.")); if (bar) task.insertBefore(ok, bar); else task.appendChild(ok);
    var nx = btn("primary", gs.i + 1 >= N ? bi("Finish", "Tamat") : bi("Next step", "Langkah seterusnya"), function () { next(); }); if (bar) bar.appendChild(nx);
    pose("thumbs-up"); flash("task-ok"); drawList();
    var d = task.querySelector(".tdots"); if (d) d.innerHTML = dots();
    advT = setTimeout(next, 2600); fit();
  }
  function next() { clearTimeout(advT); advT = null; if (gs.i < N) gs.i++; API.save(); draw(true); }

  /* what the pupil just did (shared/course.js emits "rz:ev"); Explorer ticks can also arrive through storage, so look again now and then */
  window.addEventListener("rz:ev", function (e) {
    var d = e.detail || {}; if (gs.i < N) { var st = steps[gs.i]; (st.need || []).forEach(function (c, k) { if (c.ev && c.ev === d.ev) { var ok = true; try { ok = !c.test || !!c.test(d.data || {}); } catch (x) { ok = false; } if (ok) seen[st.id + "#" + k] = true; } }); }
    setTimeout(check, 30);
  });
  window.addEventListener("focus", function () { setTimeout(check, 200); });
  document.addEventListener("visibilitychange", function () { if (!document.hidden) setTimeout(check, 200); });
  setInterval(check, 1500);

  /* on a phone the panel sits below the contents: the round button scrolls to it, and hides while the panel is in view */
  if (fab && panel) {
    fab.addEventListener("click", function () { panel.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" }); });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { fab.classList.toggle("rj-near", en[0].isIntersecting); }, { threshold: 0.15 }).observe(panel);
  }
  /* the text changes height with the language, the text size and the width of the panel */
  if ("ResizeObserver" in window && task) { var ro = new ResizeObserver(function () { fit(); }); ro.observe(task); if (say) ro.observe(say); }
  else window.addEventListener("resize", fit);
  draw(false);
})();
