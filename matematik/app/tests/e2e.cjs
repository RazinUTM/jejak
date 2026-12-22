#!/usr/bin/env node
/* SPDX-License-Identifier: MIT
 * Copyright (c) 2026 Ahmad Razin Zainal Abidin
 *
 * e2e: browser checks of both players in headless Chrome (Playwright), against a local static server.
 *   1. Murid, quick pupil: the whole chapter in one session (clock held still), all 13 skills secured today, all 8
 *      prerequisites checked, no answer leaks, glossary taps, a variant at the end
 *   2. Murid, reviews on days 2-10: at most 4 skills, first try decides, 2/7-day offsets, mastered after two clean
 *      reviews, relearning on a bad day, a fallen skill opens the next session; teacher summary and counts file
 *   3. Murid, struggling pupil with a running clock: misconception feedback, hints on demand, bottom-out, worked
 *      solutions, the 10-minute budget (Ulang kaji, Sambung, one variant, Rehat), "5 minit lagi", Latih tasks
 *      (Cari Silap, Skrip Belum Lengkap, Apa Diminta), remedy items the next day
 *   4. Kelas, all six lessons at 1280 x 720: every screen, answers hidden until revealed, text size, overflow,
 *      decision points d1-d4 adding screens, Kira Kelas, team scores against the team's last score, skills carried
 *      into the next Ulang, late warning, resume after "Keluar", tallies exported only by choice, nothing about pupils
 *   5. Cetak: the printed worksheet, Paper 2 item, exit slips and key are the projector's items for the set code
 *   6. Settings buttons (rz-settings-buttons checks) on both players, light and dark, BM and EN
 *   7. Blocked storage, small and large screens, graph labels measured with the real fonts, service worker offline
 *   8. Cikgu and Tanya Cikgu offline (decisions D3-D9): the default and the choice in Saya, the poses on Utama, in
 *      feedback, at the session's start and at Rehat; Tanya in a task (notes, rules, slips, terms, a typed question),
 *      closed until the answer in one-try work, counted as help before a first attempt (P19), the same for any
 *      numbers of the item; English without the Malay greetings; the Kelas poses are checked inside 4
 * Badges (P18) are checked inside 1-4: the order an always-right pupil earns them, Rehat and Saya, Ingat semula on
 * day 2, badges kept when a skill falls back, Belajar dari silap only for the similar item after a known
 * misconception, and the Kelas team record counted per team
 * Every page is watched for page errors, console errors and any request that leaves the local server.
 * Usage: node tests/e2e.cjs     env CHROME=/path/to/chrome, PLAYWRIGHT=/path/to/playwright, SHOTS=dir (screenshots)
 */
'use strict';
const fs = require('fs'), path = require('path');
const { start } = require('./serve.cjs');
function playwright() { try { return require('playwright'); } catch (e) { return require(process.env.PLAYWRIGHT || '/opt/node-tools/node_modules/playwright'); } }
const { chromium } = playwright();
const APP = path.resolve(__dirname, '..');
const SHOTS = process.env.SHOTS ? path.resolve(process.env.SHOTS) : null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const T0 = new Date('2027-01-11T08:00:00+08:00').getTime();      /* a Monday morning in school term */
const MIN = 60000, DAY = 86400000;

let checks = 0, fails = 0;
function ok(cond, msg) { checks++; if (!cond) { fails++; console.log('  FAIL ' + msg); } return cond; }
function head(s) { console.log(s); }
let base = '', browser = null;

async function open(url, o) {
  o = o || {};
  const ctx = o.ctx || await browser.newContext({ viewport: o.viewport || { width: 390, height: 844 }, deviceScaleFactor: 1, colorScheme: o.dark ? 'dark' : 'light' });
  if (o.init) await ctx.addInitScript(o.init);
  const page = await ctx.newPage();
  const errs = [], ext = [];
  page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  page.on('request', (r) => { const u = r.url(); if (!u.startsWith(base) && !u.startsWith('data:') && !u.startsWith('blob:')) ext.push(u); });
  if (o.time) await page.clock.setFixedTime(o.time);
  await page.goto(base + url);
  return { ctx, page, errs, ext };
}
function clean(p, what) {
  ok(p.errs.length === 0, what + ': page errors ' + JSON.stringify(p.errs.slice(0, 5)));
  ok(p.ext.length === 0, what + ': external requests ' + JSON.stringify(p.ext.slice(0, 5)));
}
async function shot(page, name, full) { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '.png'), fullPage: !!full }); }
async function auto(page) { await page.addScriptTag({ path: path.join(__dirname, 'auto.js') }); }
async function noHScroll(page, what) {
  const w = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
  ok(w.sw <= w.iw + 1, what + ': page scrolls sideways (' + w.sw + ' > ' + w.iw + ')');
}

/* seconds a pupil spends on each kind of action, for the running clock */
const PACE = { teka: 15, kenal: 20, 'teroka-hint': 15, teroka: 60, 'contoh-reveal': 8, 'contoh-check': 30, 'mula-check': 30, 'biasa-check': 45,
  spm1: 50, spm2: 120, 'variasi-check': 30, 'beri-check': 40, silap: 40, why: 15, 'spm2-part': 90, 'spm2-paper': 90 };
/* walk the Murid runner until Rehat; o.clock: advance fake time by PACE after each action (else the clock is held) */
async function walk(page, o) {
  o = o || {};
  const log = [], phases = new Set();
  let t = o.t || T0;
  for (let i = 0; i < (o.max || 1500); i++) {
    let r;
    try { r = await page.evaluate((op) => AUTO.step(op), o.opts || {}); } catch (e) { r = 'ERR ' + e.message.split('\n')[0]; }
    if (o.clock) { t += 1000 * (PACE[r] || 4); await page.clock.setFixedTime(t); }
    const ph = await page.evaluate(() => { const R = window.MU.run(); return R ? R.phase : null; });
    if (ph) phases.add(ph);
    log.push(r);
    if (r === 'rehat' || r === 'no-run' || r.startsWith('stuck') || r.startsWith('ERR')) break;
    if (o.sample && i % o.sample === 0) await noHScroll(page, (o.what || 'walk') + ' step ' + i + ' (' + r + ')');
  }
  return { log, phases: [...phases], t, last: log[log.length - 1] };
}
/* switch a Murid tab and wait until the page has drawn it */
async function tab(page, name) {
  await page.click('.mu-tabs [data-tab="' + name + '"]');
  await page.waitForFunction((n) => location.hash === '#' + n && !!document.querySelector('#main .page-h, #main h1'), name);
  await page.waitForTimeout(60);
}
function counts(log) { return log.reduce((m, x) => { const k = x.split(' ')[0]; m[k] = (m[k] || 0) + 1; return m; }, {}); }

const iso = (t) => new Date(t + 8 * 3600000).toISOString().slice(0, 10);       /* the pupil's date in Malaysia */
/* one Murid session from "Mula" to Rehat on the given day */
async function session(page, t, o, what) {
  await page.clock.setFixedTime(t);
  await page.goto(base + 'index.html#utama');
  await auto(page);
  await page.evaluate((s) => AUTO.reseed(s), o.seed || 7);
  await page.click('[data-go="start"]');
  const first = await page.evaluate(() => { const R = window.MU.run(); return { phase: R.phase, mode: R.cur && R.cur.mode, rung: R.cur && R.cur.rung, sid: R.cur && R.cur.sid, ends: R.queue.filter((a) => a.kind === 'rev-end').length + (R.cur && R.cur.kind === 'rev-end' ? 1 : 0) }; });
  const w = await walk(page, Object.assign({ t }, o));
  const st = await page.evaluate(() => { const R = window.MU.run(); return { reviews: R.reviews, fell: R.fell, mastered: R.mastered, secured: R.secured, seen: Object.assign({}, AUTO.seen),
    badges: R.badges.slice(), rehatBg: [...document.querySelectorAll('#run-main .bg-rehat .bg')].map((x) => x.dataset.badge) }; });
  ok(w.last === 'rehat', what + ': session reaches Rehat (last: ' + w.last + ')');
  if (await page.$('#run-main [data-act="stop"]')) await page.click('#run-main [data-act="stop"]');
  return Object.assign(st, { first, w });
}

/* the badges held agree with the progress record: nothing the record shows is missing, every id is known, no date
 * after today (P18) */
async function bgSound(page, what) {
  const r = await page.evaluate(() => {
    const S = window.MU.state(), td = UI.today(), copy = JSON.parse(JSON.stringify(S));
    return { missed: BG.sweep(copy, td), unknown: Object.keys(S.badges).filter((id) => !BG.BY[id]), late: Object.keys(S.badges).filter((id) => !(S.badges[id] <= td)) };
  });
  ok(!r.missed.length && !r.unknown.length && !r.late.length, what + ': badges agree with the progress record (' + JSON.stringify(r) + ')');
}

async function murid() {
  head('1. Murid, quick pupil: whole chapter in one session');
  const p = await open('index.html', { time: T0 });
  await auto(p.page);
  await shot(p.page, 'm-utama');
  await p.page.click('[data-go="start"]');
  const w = await walk(p.page, { sample: 25, what: 'murid 390' });
  const st = await p.page.evaluate(() => {
    const S = window.MU.state(), R = window.MU.run(), ch = CT.chapter.skills.map((s) => s.id);
    return { secured: ch.filter((s) => S.skills[s] && S.skills[s].sec).length, total: ch.length,
      pre: CT.prereq.checks.filter((c) => S.pre[c.id] && S.pre[c.id].ok).length, preTotal: CT.prereq.checks.length,
      runSecured: R ? R.secured.filter((s) => !CT.skills[s].pre).length : -1, more: !!document.querySelector('#run-main [data-act="more"]'), seen: AUTO.seen,
      due: ch.map((s) => S.skills[s] && S.skills[s].sched && S.skills[s].sched.due), phases: null, xp: S.xp, xpOn: S.xpOn };
  });
  ok(w.last === 'rehat', 'quick pupil reaches Rehat (last: ' + w.last + ')');
  ok(st.secured === 13 && st.total === 13, 'all 13 chapter skills secured today (' + st.secured + '/' + st.total + ')');
  ok(st.pre === st.preTotal && st.preTotal === 8, 'all 8 prerequisites checked (' + st.pre + '/' + st.preTotal + ')');
  ok(st.runSecured === 13, 'Rehat lists 13 skills secured this session (' + st.runSecured + ')');
  ok(!st.more, 'no "5 minit lagi" once the chapter is done');
  const rk = await p.page.evaluate(() => { const i = document.querySelector('#run-main .rehat-ck'), y = document.querySelector('#run-main .ck-say'); return { src: i && i.getAttribute('src'), say: y && y.textContent }; });
  ok(rk.src === 'img/cikgu-doa.webp' && rk.say === 'Alhamdulillah.', 'the day\'s work done: Rehat shows Cikgu in the doa pose with "Alhamdulillah." (D9, Murid only) (' + JSON.stringify(rk) + ')');
  ok(!st.xpOn && !st.xp, 'XP is off by default and nothing is counted');
  ok(st.seen.leak === 0, 'no open step shows its working before the attempt (' + st.seen.leak + ')');
  ok(st.seen.gloss > 0, 'glossary terms can be tapped on question screens (' + st.seen.gloss + ')');
  /* content v0.4.1: a skill's first worked example has the plainest numbers; where a lesson plan marks the family's
   * example explain, it asks "Kenapa langkah ini betul?" with three reasons, the step's say hidden until the choice */
  const want = await p.page.evaluate(() => CT.chapter.skills.map((s) => s.families.filter((f) => CT.hasRung(f, 'R0'))[0]).filter((f) => f && CT.r0Flags(f).explain).sort());
  const gotWhy = Object.keys(st.seen.whyFams).sort();
  ok(st.seen.r0first === 13 && st.seen.r0simple === 13, 'the first worked example of each skill is marked simple (' + st.seen.r0simple + '/' + st.seen.r0first + ')');
  ok(want.length >= 10 && gotWhy.join(',') === want.join(','), 'explanation prompt on the first example of every family a plan marks explain (' + gotWhy.length + '/' + want.length + ')');
  ok(st.seen.whySay === 0, 'the step\'s say stays hidden until a reason is chosen (' + st.seen.whySay + ' shown early)');
  ok(st.seen.whyFoil > 0, 'a true rule that is not the reason gets its own feedback (' + st.seen.whyFoil + ')');
  const wlog = await p.page.evaluate(() => { const L = window.MU.state().log.why || {}; return Object.keys(L).reduce((a, k) => ({ n: a.n + L[k].n, r: a.r + L[k].right }), { n: 0, r: 0 }); });
  ok(wlog.n === st.seen.why && wlog.r === st.seen.why - st.seen.whyFoil, 'each prompt is logged on the phone with the reason chosen, never scored (' + wlog.r + '/' + wlog.n + ' right)');
  ok(st.due.every((d) => d === iso(T0 + 2 * DAY)), 'every skill secured today is due in 2 days (' + [...new Set(st.due)].join(',') + ')');
  const c = counts(w.log);
  head('   ' + w.log.length + ' actions: ' + JSON.stringify(c));
  ['teka', 'kenal', 'teroka', 'contoh-reveal', 'mula-check', 'biasa-check', 'spm1', 'apa'].forEach((k) => ok(c[k] > 0, 'module seen in the walk: ' + k));
  ok((c.silap || 0) + (c.skrip || 0) > 0 || c.apa > 1, 'one variant (Cari Silap, Skrip Belum Lengkap or Apa Diminta) closes the session');
  /* badges (P18): the record badges in the order of the route; Asas sedia only during card 3 */
  const K4 = ['t4b01.k1', 't4b01.k2', 't4b01.k3', 't4b01.k4'];
  const bg = await p.page.evaluate(() => { const S = window.MU.state(), R = window.MU.run(); return { run: R.badges.slice(), dates: [...new Set(Object.values(S.badges))],
    rehat: [...document.querySelectorAll('#run-main .bg-rehat .bg.on')].map((x) => x.dataset.badge) }; });
  ok(bg.run.join() === [K4[0] + '.sec', K4[1] + '.sec', 'asas', K4[2] + '.sec', K4[3] + '.sec', 'bab.sec'].join(), 'badges in one session: Kad 1, Kad 2, Asas sedia (during card 3), Kad 3, Kad 4, Bab 1 Dikuasai (' + bg.run.join(',') + ')');
  ok(bg.rehat.join() === bg.run.join(), 'Rehat shows the new badges (' + bg.rehat.length + ')');
  ok(bg.dates.length === 1 && bg.dates[0] === iso(T0), 'each badge dated today (' + bg.dates.join(',') + ')');
  await bgSound(p.page, 'quick pupil');
  await shot(p.page, 'm-rehat');
  await p.page.click('#run-main [data-act="stop"]');
  for (const tb of ['utama', 'bab', 'latih', 'formula', 'saya']) {
    await tab(p.page, tb);
    await noHScroll(p.page, 'murid tab ' + tb);
    await shot(p.page, 'm-' + tb + '-done', true);
  }
  const sched = await p.page.evaluate(() => document.querySelectorAll('#main .skill-rows .row').length);
  ok(sched >= 8, 'Saya lists the coming reviews (' + sched + ' rows)');
  const sy = await p.page.evaluate(() => {
    const c = document.querySelector('#main .bg-card'), r = c.querySelector('.bg.on').getBoundingClientRect(), q = c.getBoundingClientRect();
    return { head: c.querySelector('.sec-h small').textContent, on: c.querySelectorAll('.bg.on').length, next: [...c.querySelectorAll('.bg.next')].map((x) => x.dataset.badge),
      rule: (c.querySelector('.bg.next small') || {}).textContent || '', all: c.querySelectorAll('.bg-all li').length, allOn: c.querySelectorAll('.bg-all li.on').length,
      inside: r.left >= q.left && r.right <= q.right, h: Math.round(q.height) };
  });
  ok(sy.head === '6 daripada 13' && sy.on === 6 && sy.all === 13 && sy.allOn === 6, 'Saya: 6 of 13 badges earned, all 13 listed with their rules (' + sy.head + ', ' + sy.on + ' tiles, ' + sy.allOn + '/' + sy.all + ')');
  ok(sy.next.join() === 'silap,ingat' && /cubaan pertama/.test(sy.rule), 'Saya: the two next badges, outlined, with their rule (' + sy.next.join(',') + ')');
  ok(sy.inside && sy.h < 700, 'Saya: badge tiles inside their card at 390 px; the card stays short (' + sy.h + ' px)');

  head('2. Murid, reviews over the next weeks');
  const d2 = await session(p.page, T0 + 2 * DAY, {}, 'day 2');
  ok(d2.first.phase === 'ulang' && d2.first.mode === 'review', 'the session opens with Ulang kaji (' + JSON.stringify(d2.first) + ')');
  ok(d2.reviews.length === 4 && d2.reviews.every((r) => r.n === 2 && r.c === 2 && r.result === 'pass'), 'at most 4 skills a session, 2 first-try items each, all passed (' + d2.reviews.map((r) => r.c + '/' + r.n).join(' ') + ')');
  ok(d2.reviews.every((r) => r.due === iso(T0 + 7 * DAY)), 'a pass moves the skill to the 7-day offset (' + [...new Set(d2.reviews.map((r) => r.due))].join(',') + ')');
  ok(/^ulang,(sambung,)?(var,)?rehat$/.test(d2.w.phases.join(',')), 'phases in order (' + d2.w.phases.join(',') + ')');
  const ig = await p.page.evaluate(() => window.MU.state().badges.ingat);
  ok(d2.badges.indexOf('ingat') >= 0 && d2.rehatBg.indexOf('ingat') >= 0 && ig === iso(T0 + 2 * DAY), 'day 2: a review passed on a later day gives Ingat semula, shown at Rehat (' + d2.badges.join(',') + ', ' + ig + ')');
  for (const d of [3, 4, 5]) await session(p.page, T0 + d * DAY, {}, 'day ' + d);
  const d7 = await session(p.page, T0 + 7 * DAY, {}, 'day 7');
  ok(d7.mastered.length >= 1, 'two clean reviews on different days, with an R3a item: mastered (' + d7.mastered.join(',') + ')');
  await bgSound(p.page, 'day 7');
  const mast = await p.page.evaluate(() => { const S = window.MU.state(); return Object.keys(S.skills).filter((k) => S.skills[k].mastered).length; });
  await tab(p.page, 'bab');
  const star = await p.page.evaluate(() => document.querySelectorAll('#main .rung-dots.star').length);
  ok(mast >= 1 && star === mast, 'Bab marks mastered skills with a star (' + star + '/' + mast + ')');
  await shot(p.page, 'm-bab-mastered', true);
  /* a bad day: wrong first tries are relearned in the session; a skill that runs out of tries falls back */
  const d9 = await session(p.page, T0 + 9 * DAY, { opts: { wrong: 0.6, wrong2: 0.6 }, seed: 3 }, 'day 9 (many wrong)');
  ok(d9.seen.relearn > 0, 'a wrong review item is relearned before the session moves on (' + d9.seen.relearn + ' relearning items)');
  ok(d9.seen.misRetry === 0, 'no retry after a known misconception (' + d9.seen.misEnd + ' items ended with the full step)');
  ok(d9.reviews.some((r) => r.result !== 'pass'), 'reviews with wrong first tries hold or fail (' + d9.reviews.map((r) => r.result).join(',') + ')');
  const kept = await p.page.evaluate(() => { const S = window.MU.state(); return { held: Object.keys(S.badges), lost: CT.chapter.skills.filter((x) => S.skills[x.id] && !S.skills[x.id].sec).length }; });
  ok(['asas', 'bab.sec', 't4b01.k1.sec', 't4b01.k2.sec', 't4b01.k3.sec', 't4b01.k4.sec', 'ingat'].every((id) => kept.held.indexOf(id) >= 0), 'a bad day takes no badge away (' + kept.lost + ' skills not secured now, ' + kept.held.length + ' badges kept)');
  await bgSound(p.page, 'day 9');
  if (d9.fell.length) {
    const d10 = await session(p.page, T0 + 10 * DAY, {}, 'day 10');
    ok(d10.first.mode === 'warm' && d10.first.rung === 'R1' && d9.fell.indexOf(d10.first.sid) >= 0, 'a skill that fell back opens the next session with one Mula item (' + JSON.stringify(d10.first) + ')');
  } else head('   (no skill ran out of relearning tries on day 9)');
  /* Untuk guru: a summary sheet on the phone, and a counts file only when the pupil saves it */
  await tab(p.page, 'saya');
  await p.page.click('[data-go="summary"]');
  const sum = await p.page.evaluate(() => ({ rows: document.querySelectorAll('#sheet .sum-list li, #sheet .sum-list tr, #sheet .sum-list > *').length, text: document.getElementById('sheet').innerText }));
  ok(sum.rows >= 13 && /\d+\/\d+/.test(sum.text), 'teacher summary lists each skill with first-try counts (' + sum.rows + ' rows)');
  await shot(p.page, 'm-guru-summary');
  await p.page.keyboard.press('Escape');
  const dl = p.page.waitForEvent('download');
  await p.page.click('[data-go="export"]');
  const file = await dl, saved = JSON.parse(fs.readFileSync(await file.path(), 'utf8'));
  ok(saved.kind === 'murid-counts' && Object.keys(saved.skills).length >= 13 && saved.reviews.length > 0, 'counts file holds skill status, items and reviews (' + file.suggestedFilename() + ')');
  ok(saved.why && Object.keys(saved.why).length > 0, 'counts file holds the explanation prompts (reason chosen, right or not) (' + Object.keys(saved.why || {}).length + ')');
  ok(!/"(name|nama|ic|phone|email)"/i.test(JSON.stringify(saved)), 'counts file holds no name or contact field');
  const keys = await p.page.evaluate(() => { const o = []; for (let i = 0; i < localStorage.length; i++) o.push(localStorage.key(i)); return o.sort(); });
  ok(keys.join(',') === 'mspm.murid.v1' || keys.join(',') === 'mspm.murid.v1,mspm.prefs', 'the phone keeps only its own state (' + keys.join(',') + ')');
  clean(p, 'murid quick pupil');
  await p.ctx.close();

  head('3. Murid, struggling pupil, running clock');
  const q = await open('index.html', { time: T0 });
  await auto(q.page);
  await q.page.evaluate(() => AUTO.reseed(7));
  await q.page.click('[data-go="start"]');
  const w3 = await walk(q.page, { clock: true, opts: { wrong: 0.3, wrong2: 0.3, script: { mula: [2, 1] } } });
  const s3 = await q.page.evaluate(() => {
    const S = window.MU.state(), R = window.MU.run();
    return { el: (Date.now() - R.t0) / 60000, seen: AUTO.seen, remedy: (S.remedy || []).length, secured: R.secured.length,
      more: !!document.querySelector('#run-main [data-act="more"]'), detours: Object.keys(S.skills).filter((s) => S.skills[s].seen && S.skills[s].seen.R0 > 1).length };
  });
  head('   ' + w3.log.length + ' actions, ' + s3.el.toFixed(1) + ' min, phases ' + w3.phases.join(',') + ', seen ' + JSON.stringify(s3.seen) + ', remedy ' + s3.remedy);
  ok(w3.last === 'rehat', 'struggling pupil reaches Rehat (last: ' + w3.last + ')');
  ok(s3.el >= 9 && s3.el <= 13, 'the session stops near 10 minutes (' + s3.el.toFixed(1) + ' min)');
  ok(/^(ulang,)?sambung,(var,)?rehat$/.test(w3.phases.join(',')), 'phases in order (' + w3.phases.join(',') + ')');
  ok(s3.seen.mis + s3.seen.worked > 0, 'feedback on wrong answers: a misconception or the worked solution (' + s3.seen.mis + ', ' + s3.seen.worked + ')');
  ok(s3.more, '"5 minit lagi" offered while the chapter is not done');
  await shot(q.page, 'm-rehat-struggle');
  await q.page.click('#run-main [data-act="more"]');
  const w4 = await walk(q.page, { t: w3.t, clock: true, opts: { wrong: 0.3, wrong2: 0.3 } });
  const s4 = await q.page.evaluate(() => { const S = window.MU.state(), R = window.MU.run(); return { el: (Date.now() - R.t0) / 60000, sessions: S.sessions.length, min: S.sessions[S.sessions.length - 1].min }; });
  ok(w4.last === 'rehat', 'extra 5 minutes end at Rehat');
  ok(s4.el - s3.el >= 5 && s4.el - s3.el <= 9, 'extra time is about 5 minutes (' + (s4.el - s3.el).toFixed(1) + ')');
  ok(s4.sessions === 1 && s4.min >= 14, 'one session logged with its full length (' + s4.sessions + ' sessions, ' + s4.min + ' min)');
  await q.page.click('#run-main [data-act="stop"]');

  /* Latih: Biasa with scripted outcomes (two misses, a misconception, an unmatched wrong, a hint on demand, a
   * bottom-out), then Gaya SPM K1, then the three variant tasks; XP on */
  await tab(q.page, 'saya');
  await q.page.check('[data-set="xp"]');
  await tab(q.page, 'latih');
  await q.page.click('[data-lat-card="t4b01.k2"]');
  const sid = await q.page.evaluate(() => CT.cards['t4b01.k2'].skills.filter((s) => CT.skills[s].families.some((f) => CT.hasRung(f, 'R2') && CT.fam(f).distractors))[0]);
  await q.page.click('[data-lat-skill="' + sid + '"]');
  await q.page.click('[data-lat-rung="R2"]');
  await q.page.click('[data-go="practice"]');
  const wp = await walk(q.page, { clock: true, t: w4.t, opts: { script: { biasa: [2, 1, 'h', 'H', 'b'] } } });
  const sp = await q.page.evaluate(() => ({ seen: Object.assign({}, AUTO.seen), remedy: (window.MU.state().remedy || []).length, items: window.MU.run().items, xp: window.MU.state().xp, flags: window.MU.state().log.flags }));
  if (process.env.VERBOSE) console.log(wp.log.join(' | '));
  ok(wp.last === 'rehat' && sp.items === 7, 'Latih Biasa runs 5 items, the similar item a known misconception queues and the isomorph a bottom-out queues (' + sp.items + ')');
  ok(sp.seen.mis > s3.seen.mis, 'misconception feedback for a distractor answer');
  ok(sp.seen.hint > s3.seen.hint, 'an unmatched wrong answer opens the next hint');
  ok(sp.seen.hintOpen > 0, 'a hint opened on demand (' + sp.seen.hintOpen + ')');
  ok(sp.seen.bottom > 0 && sp.seen.leak === 0, 'bottom-out: the worked solution with its last line open, completed by the pupil (' + sp.seen.bottom + ')');
  ok(sp.seen.whyBottom > 0 && sp.seen.whySay === 0, 'after the completed bottom-out line, "Kenapa langkah ini betul?" with three reasons (' + sp.seen.whyBottom + ')');
  ok(sp.seen.worked > s3.seen.worked, 'answer and worked solution shown after two misses');
  ok(sp.seen.misEnd > 0 && sp.seen.misRetry === 0, 'after a known misconception: its sentence, the correct step in full and the answer, with no retry (' + sp.seen.misEnd + ')');
  const bl = await q.page.evaluate(() => {
    const said = { id: 'roots', say: { ms: 'Maka punca-puncanya ialah $x = -5$ dan $x = 2$.', en: 'So the roots are $x = -5$ and $x = 2$.' },
      blank: { slots: [{ k: 'x1', type: 'int' }, { k: 'x2', type: 'int' }], answer: { x1: -5, x2: 2 } } };
    const guarded = MU.openLine(said, 'P').say === 'P', withGoal = MU.openLine(Object.assign({ goal: { ms: 'Pilih', en: 'Choose' } }, said), 'P').goal !== undefined;
    let real = 0, kept = 0;
    for (let k = 0; k < 60; k++) {
      const it = CT.item('t4b01.f07', 'R2', 'e' + k), s = it.bottom.steps.filter((x) => x.open)[0];
      real++; if (MU.bottomLine(s) === s) kept++;
    }
    return { guarded, withGoal, real, kept };
  });
  ok(bl.guarded && bl.withGoal && bl.kept === bl.real, 'bottom-out and Cari Silap: an open line whose sentence states the whole answer shows a plain prompt; a goal or a safe rule is kept (f07: ' + bl.kept + '/' + bl.real + ' kept)');
  ok(sp.remedy > 0, 'remedy item queued for the next review (' + sp.remedy + ')');
  ok(sp.xp > 0, 'XP counted when the pupil turns it on (' + sp.xp + ')');
  await shot(q.page, 'm-latih-rehat');
  await q.page.click('#run-main [data-act="stop"]');
  await q.page.click('[data-lat-rung="R3a"]');
  await q.page.click('[data-go="practice"]');
  const m0 = sp.seen.mis;
  const wq = await walk(q.page, { opts: { script: { spm1: [1, 1, 0, 0, 0] } } });
  const m1 = await q.page.evaluate(() => AUTO.seen.mis);
  ok(wq.last === 'rehat' && m1 > m0, 'Gaya SPM K1: a wrong option shows its misconception (' + (m1 - m0) + ')');
  ok(await q.page.evaluate(() => AUTO.seen.exam > 0), 'Gaya SPM items show the Malay stem with the English beneath (exam layout)');
  await q.page.click('#run-main [data-act="stop"]');
  /* Gaya SPM K2 in parts (f10: (a) and (b) answered here, (c) a sketch on paper), first part wrong */
  for (const [card, skill] of [['t4b01.k4', 't4b01.s10'], ['t4b01.k4', 't4b01.s12']]) {
    await tab(q.page, 'utama'); await tab(q.page, 'latih');
    await q.page.click('[data-lat-card="' + card + '"]');
    const sk = await q.page.evaluate((card) => CT.cards[card].skills, card);
    const sid2 = await q.page.evaluate(([card, skill]) => CT.cards[card].skills.indexOf(skill) >= 0 ? skill : CT.cards[card].skills.filter((s) => CT.skills[s].families.some((f) => CT.hasRung(f, 'R3b') && CT.item(f, 'R3b', 'p').parts))[0], [card, skill]);
    if (!ok(!!sid2, 'a skill of ' + card + ' has a Paper 2 item in parts (' + sk.join(',') + ')')) continue;
    await q.page.click('[data-lat-skill="' + sid2 + '"]');
    await q.page.click('[data-lat-rung="R3b"]');
    await q.page.click('[data-go="practice"]');
    const b0 = await q.page.evaluate(() => Object.assign({}, AUTO.seen));
    const one = await q.page.evaluate(() => document.querySelectorAll('#run-main .exam-blk').length);
    const wk = await walk(q.page, { opts: { script: { spm2: [1] } } });
    const b1 = await q.page.evaluate(() => Object.assign({}, AUTO.seen));
    const fam = await q.page.evaluate((s) => CT.skills[s].families.filter((f) => CT.hasRung(f, 'R3b'))[0], sid2);
    const parts = await q.page.evaluate((f) => CT.item(f, 'R3b', 'p').parts.map((x) => x.id + (x.paperOnly ? '*' : '')).join(''), fam);
    ok(wk.last === 'rehat' && one === 1 && b1.parts > b0.parts && b1.partEarly === 0, 'Paper 2 ' + fam + ' (' + parts + '): one part at a time, each opened after the last was answered and its right result shown (' + wk.log.join(' | ').slice(0, 120) + ')');
    if (/\*/.test(parts)) ok(b1.paperPart > b0.paperPart, 'a part done on paper is self-marked from its scheme (' + fam + ')');
    await shot(q.page, 'm-latih-k2-' + fam.split('.')[1], true);
    await q.page.click('#run-main [data-act="stop"]');
  }
  /* the variant tasks: Apa Diminta is open; Cari Silap and Skrip Belum Lengkap open once a skill is secured */
  await q.page.evaluate(() => { const S = window.MU.state(); ['t4b01.s05', 't4b01.s06', 't4b01.s07'].forEach((s) => LD.secureSkill(S, s, UI.today())); });
  for (const [card, task, seenKey] of [['t4b01.k3', 'silap', 'silap'], ['t4b01.k3', 'skrip', 'skrip'], ['t4b01.k4', 'apa', 'apa']]) {
    await tab(q.page, 'utama'); await tab(q.page, 'latih');
    await q.page.click('[data-lat-card="' + card + '"]');
    const skill = await q.page.evaluate(([card, task]) => {
      const test = { silap: (f) => CT.canVariant('cari-silap', f), skrip: (f) => CT.canVariant('skrip-belum-lengkap', f), apa: (f) => CT.canVariant('apa-diminta', f) }[task];
      /* for Cari Silap, a skill whose variant asks for the corrected line (some planted lines are statements only) */
      const fixes = (s) => { const f = CT.skills[s].families.filter(test)[0]; const v = f && CT.variant('cari-silap', f, 'probe'); return !!(v && v.fix && v.fix.blank); };
      return CT.cards[card].skills.filter((s) => CT.skills[s].families.some(test) && (task === 'apa' || window.MU.state().skills[s] && window.MU.state().skills[s].sec) && (task !== 'silap' || fixes(s)))[0];
    }, [card, task]);
    if (!ok(!!skill, 'a skill offers ' + task)) continue;
    await q.page.click('[data-lat-skill="' + skill + '"]');
    const open = await q.page.evaluate((task) => { const b = document.querySelector('[data-lat-rung="' + task + '"]'); return b && !b.disabled; }, task);
    if (!ok(open, 'Latih offers ' + task + ' for ' + skill)) continue;
    await q.page.click('[data-lat-rung="' + task + '"]');
    await q.page.click('[data-go="practice"]');
    const before = await q.page.evaluate((k) => AUTO.seen[k], seenKey);
    const wv = await walk(q.page, { opts: {} });
    const after = await q.page.evaluate((k) => ({ n: AUTO.seen[k], fix: AUTO.seen.fix }), seenKey);
    ok(wv.last === 'rehat' && after.n > before, 'Latih ' + task + ' runs (' + wv.log.join(' | ').slice(0, 160) + ')');
    if (task === 'silap') ok(after.fix > 0, 'Cari Silap asks for the corrected line');
    await shot(q.page, 'm-latih-' + task);
    await q.page.click('#run-main [data-act="stop"]');
  }
  /* next day: the remedy item for a misconception met before comes first */
  await q.page.clock.setFixedTime(T0 + DAY);
  await q.page.goto(base + 'index.html');
  await auto(q.page);
  await q.page.click('[data-go="start"]');
  const r1 = await q.page.evaluate(() => { const R = window.MU.run(); return { mode: R.cur && R.cur.mode, kind: R.cur && R.cur.kind }; });
  ok(r1.mode === 'remedy', 'next day opens with a remedy item for a misconception met before (' + JSON.stringify(r1) + ')');
  const w5 = await walk(q.page, { t: T0 + DAY, clock: true, opts: { wrong: 0.2 } });
  ok(w5.last === 'rehat', 'next-day session reaches Rehat');
  await bgSound(q.page, 'struggling pupil');
  clean(q, 'murid struggling pupil');
  await q.ctx.close();

  /* Belajar dari silap (P18): only the similar item after a known misconception, right on the first try, unhinted */
  const z = await open('index.html', { time: T0 });
  await auto(z.page);
  /* a typed-answer skill (as in Latih above), so that a wrong answer can also be one the pack does not know */
  const zs = await z.page.evaluate(() => CT.cards['t4b01.k2'].skills.filter((x) => CT.skills[x].families.some((f) => CT.hasRung(f, 'R2') && CT.fam(f).distractors))[0]);
  for (const [script, want, label] of [[[0], false, 'an item right first try'], [['b', 0], false, 'the isomorph after a bottom-out'], [[1, 'H'], false, 'the similar item after a hint'],
    [[1, 1], false, 'the similar item wrong again'], [[1, 0], true, 'the similar item right first try']]) {
    await z.page.evaluate((sid) => {
      const S = window.MU.state(), f = CT.skills[sid].families.filter((x) => CT.hasRung(x, 'R2') && CT.fam(x).distractors)[0];
      delete S.badges.silap; AUTO.used = {}; document.getElementById('toast').innerHTML = '';
      window.MU.play([{ kind: 'biasa', sid: sid, fid: f, rung: 'R2', seed: LD.seedOf(S, sid, 'R2'), mode: 'practice' }]);
    }, zs);
    const s0 = await z.page.evaluate(() => Object.assign({}, AUTO.seen));
    const wz = await walk(z.page, { opts: { script: { biasa: script } } });
    const r = await z.page.evaluate(() => ({ held: window.MU.state().badges.silap || null, run: window.MU.run().badges.slice(), tile: !!document.querySelector('#run-main .bg-rehat [data-badge="silap"]'),
      toast: document.getElementById('toast').textContent, acts: window.MU.run().done, misEnd: AUTO.seen.misEnd, bottom: AUTO.seen.bottom }));
    const how = script[0] === 1 ? r.misEnd > s0.misEnd : script[0] === 'b' ? r.bottom > s0.bottom : true;      /* the first item went the way the label says */
    ok(wz.last === 'rehat' && how && !!r.held === want && (!want || (r.held === iso(T0) && r.run.join() === 'silap' && r.tile && /Badge baharu: Belajar dari silap/.test(r.toast))),
      'Belajar dari silap ' + (want ? 'given' : 'not given') + ' for ' + label + ' (' + r.acts + ' items, ' + JSON.stringify(r) + ')');
    await z.page.click('#run-main [data-act="stop"]');
  }
  const tj = await z.page.evaluate(() => { const el = document.getElementById('toast'); UI.toast('A'); UI.toast('B', true); const a = el.innerHTML; UI.toast('C'); return [a, el.innerHTML]; });
  ok(tj[0] === 'A<br>B' && tj[1] === 'C', 'a badge toast joins the message still showing; the next message replaces both (' + tj.join(' | ') + ')');
  clean(z, 'murid Belajar dari silap');
  await z.ctx.close();
}

/* what the projector shows now, read from the page */
function probe() {
  const K = KL.state(), s = K.segs[K.si].sc[K.k], st = document.getElementById('stage');
  const main = st.querySelector('.k-ask, .k-body, .k-intro h1, .k-dec h1, .k-kenal h1');
  const q = (sel) => st.querySelectorAll(sel).length;
  return { type: s.type, mod: s.mod || '', key: s.key, rv: K.rv, over: st.scrollHeight - st.clientHeight, fs: main ? parseFloat(getComputedStyle(main).fontSize) : null,
    right: q('.right'), boxOn: q('.k-box.on, .k-ch.on'), errs: q('.k-errs'), rsteps: q('.k-right .k-steps .step'), steps: q('.k-steps .step'), planted: q('.step.planted'),
    openMath: q('.step.open .st-math'), open: q('.step.open'), end: s.type === 'end', fit: +st.style.getPropertyValue('--fit') || 1, carry: s.mod === 'carry' ? s.carry : null,
    d: s.type === 'dec' ? s.d : null, team: !!s.team, hinge: !!s.hinge, hinge2: !!s.hinge2, n: K.segs[K.si].sc.length,
    key4: s.it && s.it.options ? s.it.options.findIndex((o) => o.correct) : -1, unfinished: s.v && s.v.steps ? s.v.steps.length : 0,
    whyStep: q('.step.why'), whySay: q('.step.why .st-say'), whyOpts: q('.step.why .k-why .k-opt'), whyRight: q('.k-why .right'),
    nparts: s.it && s.it.parts ? s.it.parts.length : 0, partsOn: q('.k-part'), partsDone: q('.k-part-done'), confirm: q('.k-right .k-fb'), schemeR: q('.k-right .k-steps .step'),
    exam: q('.k-ask.exam .bi-en'), ck: [...st.querySelectorAll('img.cikgu')].map((i) => i.getAttribute('src')), seg: s.type === 'seg' ? K.segs[K.si].seg.seg : null,
    relig: /Bismillah|Alhamdulillah|Assalamualaikum/i.test(document.body.innerText) };
}
/* an answer, or the working that gives it, must not be on the projector before the teacher reveals it */
function leak(i) {
  if (i.rv !== 0) return null;
  switch (i.type) {
    case 'r2': case 'mis': return i.boxOn || i.errs || i.rsteps ? 'answer, errors or steps before reveal' : null;
    case 'r3a': case 'hook': case 'kcheck': case 'apa': return i.right ? 'right option marked before reveal' : null;
    case 'exit': return i.right || i.boxOn ? 'exit answers before reveal' : null;
    case 'silap': return i.right || i.planted ? 'planted line or reason marked before reveal' : null;
    case 'r1': return i.openMath ? 'open Mula step shows its working' : null;
    case 'skrip': return i.openMath || i.steps !== i.unfinished + 1 ? 'missing line shown before reveal' : null;
    case 'r3b': return i.rsteps ? 'marking scheme before reveal' : null;
    case 'r0': return i.steps ? 'worked steps before reveal' : null;
    default: return null;
  }
}
async function kelas() {
  head('4. Kelas: every lesson at 1280 x 720');
  const p = await open('kelas.html', { viewport: { width: 1280, height: 720 }, time: T0 });
  await shot(p.page, 'k-setup', true);
  const CODE = 'UJI7', SIZE = 30;
  const LESSONS = await p.page.evaluate(() => CT.chapter.cards.flatMap((c) => CT.lessons(c.id).map((n) => [c.id, n])));
  ok(LESSONS.length === 6, 'six lessons in the pack plan (' + LESSONS.map((x) => x.join('/')).join(' ') + ')');
  await p.page.fill('#k-code', CODE);
  await p.page.fill('#k-size', String(SIZE));
  await p.page.dispatchEvent('#k-size', 'change');
  const set = await p.page.evaluate(() => ({ size: KL.store().size, code: KL.store().code, teams: document.querySelector('.kl-opts').innerText }));
  ok(set.size === SIZE && set.code === CODE && /8 pasukan/.test(set.teams), 'class size 30 gives 8 teams of four, set code kept (' + JSON.stringify(set) + ')');
  const ckOpts = await p.page.evaluate(() => [...document.querySelectorAll('.kl-opts .cpk')].map((b) => b.dataset.ck + ':' + b.getAttribute('aria-checked')).join());
  ok(ckOpts === 'p:true,l:false' && (await p.page.evaluate(() => KL.store().cikgu)) === 'p', 'set-up: Cikgu perempuan by default, lelaki to choose (' + ckOpts + ')');
  const SEGP = { ulang: 'fikir', ajar: 'tunjuk', latih: 'tulis', semak: 'satu' };
  let carried = null, prevTeam = false, li = 0; const recs = [];
  for (const [cid, lesson] of LESSONS) {
    li++;
    const what = cid + '/' + lesson;
    await p.page.click(`[data-card="${cid}"][data-lesson="${lesson}"]`);
    const plan = await p.page.evaluate(() => [...document.querySelectorAll('.kl-plan tr')].map((r) => r.textContent));
    ok(plan.length === 4 && /Ulang/.test(plan[0]) && /Semak/.test(plan[3]), what + ': plan table shows the four segments (' + plan.length + ' rows)');
    if (carried) ok(plan[0].includes('tiket keluar lepas'), what + ': plan shows the skill carried from the last exit ticket');
    /* lessons 4-6 with Cikgu lelaki, chosen on the set-up screen; the code and class size stay */
    const ckSet = li >= 4 ? 'l' : 'p';
    if (li === 4) {
      await p.page.click('.kl-opts .cpk[data-ck="l"]');
      const kept = await p.page.evaluate(() => ({ ck: KL.store().cikgu, code: KL.store().code, size: KL.store().size, on: document.querySelector('.cpk[data-ck="l"]').getAttribute('aria-checked') }));
      ok(kept.ck === 'l' && kept.on === 'true' && kept.code === CODE && kept.size === SIZE, 'set-up: Cikgu lelaki chosen, code and class size kept (' + JSON.stringify(kept) + ')');
    }
    await p.page.click('[data-k="start"]');
    const seen = {}, bad = [], small = [], over = [], overR = [], fitted = [], did = {}, badWhy = [], badPart = [], ckBad = [];
    let n = 0, teamItems = 0, carryShown = null, whys = 0, partScreens = 0, examK2 = 0, whyTally = null;
    for (; n < 700; n++) {
      const info = await p.page.evaluate(probe);
      /* Cikgu (D9): one neutral pose on the segment and end screens, none on the item screens, no religious phrase */
      const want = info.type === 'seg' ? SEGP[info.seg] : info.type === 'end' ? 'tepuk' : null, pre = ckSet === 'l' ? 'img/cikgu-l-' : 'img/cikgu-';
      if (want ? info.ck.length !== 1 || info.ck[0] !== pre + want + '.webp' : info.ck.length) ckBad.push(info.key + ' ' + info.type + ': ' + info.ck.join(','));
      if (info.ck.some((x) => !/^img\/cikgu-(l-)?(tunjuk|fikir|tulis|satu|tepuk|bagus)\.webp$/.test(x)) || info.relig) ckBad.push(info.key + ' ' + info.type + ': not neutral');
      if (info.rv === 0) {
        seen[info.type] = (seen[info.type] || 0) + 1;
        const l = leak(info); if (l) bad.push(info.key + ' ' + info.type + ': ' + l);
        if (info.fs && info.fs < 27.5) small.push(info.type + ':' + info.fs);
        if (info.over > 4) over.push(info.key + ' ' + info.type + ':' + info.over);
        if (SHOTS && seen[info.type] === 1) await shot(p.page, `k-${cid}-${lesson}-${info.type}`);
        if (info.carry) carryShown = info.carry;
      } else if (info.over > 4) overR.push(info.key + ' ' + info.type + '/' + info.rv + ':' + info.over);
      if (info.fit < 1) fitted.push(info.key + '/' + info.rv + ':' + info.fit);
      /* "Kenapa?": the step's maths and three reasons, its say and the right reason only at the next reveal */
      if (info.whyStep) {
        whys++;
        if (info.whySay || info.whyRight || info.whyOpts !== 3) badWhy.push(info.key + '/' + info.rv);
        if (whyTally === null) {
          await p.page.keyboard.press('t');
          whyTally = await p.page.evaluate(() => document.querySelectorAll('#ov .k-trow').length);
          await p.page.keyboard.press('Escape');
        }
      }
      /* Paper 2 in parts: a part opens without its result or scheme; one part on the right at a time */
      if (info.type === 'r3b') {
        if (info.rv === 0 && info.exam) examK2++;
        if (info.nparts) {
          partScreens++;
          const opened = Math.floor(info.rv / 2) + 1;
          if (info.partsOn !== 1 || info.partsDone !== opened - 1 || (info.rv % 2 === 0 && (info.confirm || info.schemeR))) badPart.push(info.key + '/' + info.rv);
        }
      }
      /* Engsel: the teacher counts the A-D cards with Kira Kelas; 18 of 30 right is below 4 in 5 */
      if (info.hinge && !info.hinge2 && info.rv === 0) {
        await p.page.keyboard.press('t');
        const L = 'abcd';
        for (let k = 0; k < 18; k++) await p.page.keyboard.press(L[info.key4]);
        for (let k = 0; k < 12; k++) await p.page.keyboard.press(L[(info.key4 + 1 + (k % 3)) % 4]);
        await p.page.keyboard.press('Escape');
        did.hingeTally = await p.page.evaluate(() => { const K = KL.state(); return K.tally[K.segs[K.si].sc[K.k].key].join(','); });
      }
      /* Pasukan: after the reveal, the teacher enters how many members of each team are right */
      if (info.team && info.rv === 1) {
        teamItems++;
        await p.page.keyboard.press('s');
        const sizes = await p.page.evaluate(() => KL.state().sizes);
        for (let i = 0; i < sizes.length; i++) await p.page.click(`[data-mark="${i}:${Math.min(sizes[i], (i + teamItems + li) % (sizes[i] + 1))}"]`);
        await p.page.keyboard.press('Escape');
      }
      if (info.d === 'd1') {
        for (let k = 0; k < 11; k++) await p.page.click('#stage [data-cnt$="|1"]');
        const add = await p.page.$('#stage [data-add*="|baiki|"]');
        if (add) { await add.click(); const a = await p.page.evaluate(() => { const K = KL.state(), sc = K.segs[K.si].sc; return sc.slice(K.k + 1, K.k + 5).map((s) => s.type).join(','); }); did.d1 = a; }
        else did.d1 = 'no button at 11 of 30';
      }
      if (info.d === 'd2') {
        const pre = await p.page.evaluate(() => { const K = KL.state(), s = K.segs[K.si].sc[K.k]; return K.dec[s.key] && K.dec[s.key].right; });
        did.d2pre = pre;
        const add = await p.page.$('#stage [data-add*="|d2|"]');
        if (add) { await add.click(); did.d2 = await p.page.evaluate(() => { const K = KL.state(), sc = K.segs[K.si].sc; return sc.slice(K.k + 1, K.k + 3).map((s) => s.type + (s.hinge2 ? '2' : '')).join(','); }); }
        else did.d2 = 'no button';
      }
      if (info.d === 'd3') {
        const add = await p.page.$('#stage [data-add*="|mis|"]');
        if (add) { await add.click(); did.d3 = await p.page.evaluate(() => { const K = KL.state(), sc = K.segs[K.si].sc; return sc[K.k + 1] && sc[K.k + 1].type; }); }
        else did.d3 = 'no button';
      }
      if (info.d === 'd4') {
        await p.page.click('#stage [data-carry]');
        did.d4 = await p.page.evaluate(() => Object.keys(KL.store().carry).join(','));
      }
      if (info.end) break;
      await p.page.keyboard.press('ArrowRight');
    }
    const end = await p.page.evaluate(() => ({ text: document.getElementById('stage').innerText, scores: document.querySelectorAll('#stage .k-sc').length,
      rows: [...document.querySelectorAll('#stage .k-sc')].map((r) => ({ p: parseInt((r.querySelector(':scope > b') || {}).textContent, 10),
        prev: (/kali lepas (\d+)%/.exec(r.querySelector('small').textContent) || [])[1], best: (r.querySelector('.k-best') || {}).textContent || '' })) }));
    head('   ' + what + ': ' + n + ' steps, screens ' + JSON.stringify(seen) + (fitted.length ? ', shrunk to fit ' + fitted.length + 'x' : '') + (overR.length ? ', scrolls after reveal: ' + overR.join(' ') : ''));
    ok(seen.end === 1, what + ': end screen reached');
    ok(bad.length === 0, what + ': nothing revealed early ' + bad.slice(0, 4).join('; '));
    ok(small.length === 0, what + ': main text under 28 px ' + small.slice(0, 5).join(' '));
    ok(over.length === 0, what + ': stage scrolls before any reveal ' + over.slice(0, 5).join(' '));
    ok(seen.seg === 4, what + ': four segment screens (' + seen.seg + ')');
    ok(ckBad.length === 0, what + ': Cikgu ' + (ckSet === 'l' ? 'lelaki' : 'perempuan') + ' on the segment and end screens only, neutral poses (' + ckBad.slice(0, 4).join('; ') + ')');
    ok(whys > 0 && badWhy.length === 0, what + ': "Kenapa?" on the marked worked example, say and right reason held to the next reveal (' + whys + ' screens' + (badWhy.length ? ', bad ' + badWhy.join(' ') : '') + ')');
    if (whyTally !== null && li === 1) ok(whyTally === 3, what + ': Kira Kelas counts the three reasons (' + whyTally + ' rows)');
    if (partScreens) ok(badPart.length === 0, what + ': Paper 2 parts open one at a time, each result revealed before the next part (' + partScreens + ' reveals' + (badPart.length ? ', bad ' + badPart.join(' ') : '') + ')');
    if (seen.r3b) ok(examK2 === seen.r3b, what + ': Gaya SPM Kertas 2 in the exam layout, Malay with the English beneath (' + examK2 + '/' + seen.r3b + ')');
    if (seen.dec) ok(seen.dec >= 3, what + ': decision screens (' + seen.dec + ')');
    if (did.d1 !== undefined) ok(did.d1 === 'baiki-intro,r0,r2,r2', what + ': d1 over 1 in 3 adds a Baiki: intro, worked example, two items (' + did.d1 + ')');
    if (did.hingeTally) ok(did.d2pre === 18, what + ': d2 takes the right count from the hinge tally (' + did.hingeTally + ' -> ' + did.d2pre + ')');
    if (did.d2 !== undefined) ok(did.d2 === 'r0,r3a2', what + ': d2 below 4 in 5 adds a worked example and a second hinge (' + did.d2 + ')');
    if (did.d3 !== undefined) ok(did.d3 === 'mis', what + ': d3 adds a solve-together screen (' + did.d3 + ')');
    if (did.d4 !== undefined) ok(did.d4.length > 0, what + ': d4 carries the skill into the next lesson (' + did.d4 + ')');
    if (carried) ok(carryShown === carried, what + ': Ulang reviews the skill carried from the last lesson (' + carried + ' -> ' + carryShown + ')');
    if (teamItems) {
      ok(end.scores === 8, what + ': team scores on the end screen, one row per team (' + end.scores + ')');
      if (prevTeam) ok(/kali lepas/.test(end.text), what + ': each team sees its own previous score');
      ok(!/kedudukan|ranking|pantas/i.test(end.text), what + ': no ranking or speed in the team scores');
      /* the team badge (P18): "Rekod baharu pasukan" exactly for a team above its own last score, counted per team */
      const off = end.rows.filter((r) => !!r.best !== (r.prev != null && r.p > +r.prev));
      ok(!off.length, what + ': "Rekod baharu pasukan" exactly for the teams above their own last score (' + end.rows.filter((r) => r.best).length + ' teams' + (off.length ? ', wrong ' + JSON.stringify(off) : '') + ')');
      end.rows.forEach((r, i) => { if (!r.best) return; recs[i] = (recs[i] || 0) + 1; if (recs[i] > 1) ok(r.best.indexOf('kali ke-' + recs[i]) >= 0, what + ': team ' + (i + 1) + ' sees its record count (' + r.best + ')'); });
    }
    await shot(p.page, `k-${cid}-${lesson}-end`);
    await p.page.click('#stage [data-k="setup"]');
    if (teamItems) {
      const tr = await p.page.evaluate(() => ({ rec: Array.from(KL.store().teamRec, (r) => r ? r.n + '@' + r.d : '-'), line: (document.querySelector('.kl-setup .k-recs') || {}).textContent || '' }));
      const want = Array.from({ length: Math.max(tr.rec.length, recs.length) }, (x, i) => recs[i] ? recs[i] + '@' + iso(T0) : '-');
      ok(tr.rec.join() === want.join(), what + ': each team\'s records kept with the team scores, counted and dated (' + tr.rec.join(',') + ')');
      ok(recs.some(Boolean) ? recs.every((n, i) => !n || tr.line.indexOf('Pasukan ' + (i + 1) + ': ' + n + ' kali') >= 0) : !tr.line, what + ': set-up lists the team records so far (' + (tr.line || 'none yet') + ')');
      if (li === LESSONS.length) await shot(p.page, 'k-setup-records', true);
    }
    carried = did.d4 ? did.d4.split(',').filter((s) => s !== (carried || ''))[0] || null : null;
    prevTeam = prevTeam || teamItems > 0;
  }

  /* Kira Kelas: counts per option, the misconception behind each wrong choice, and the most chosen */
  await p.page.click('[data-card="t4b01.k2"][data-lesson="1"]');
  await p.page.click('[data-k="start"]');
  await p.page.evaluate(() => { const K = KL.state(); for (let si = 0; si < K.segs.length; si++) { const k = K.segs[si].sc.findIndex((s) => s.type === 'r3a'); if (k >= 0) { K.si = si; K.k = k; K.rv = 0; break; } } });
  await p.page.keyboard.press('ArrowRight'); await p.page.keyboard.press('ArrowLeft');
  await p.page.keyboard.press('t');
  for (const k of ['a', 'a', 'b', 'c', 'c', 'c', 'd', 'd']) await p.page.keyboard.press(k);
  await p.page.keyboard.press('Shift+D');
  const tal = await p.page.evaluate(() => { const K = KL.state(), s = K.segs[K.si].sc[K.k]; return K.tally[s.key]; });
  ok(JSON.stringify(tal) === '[2,1,3,1]', 'Kira Kelas counts A-D keys, Shift takes one off (' + JSON.stringify(tal) + ')');
  await p.page.click('[data-k="tallyshow"]');
  const tv = await p.page.evaluate(() => ({ text: document.getElementById('ov').innerText, mis: document.querySelectorAll('#ov .k-tmis small b').length }));
  ok(/ramai memilih C/.test(tv.text) && tv.mis >= 2, 'Kira Kelas names the most chosen option and the misconception behind wrong choices (' + tv.mis + ')');
  await shot(p.page, 'k-tally');
  await p.page.keyboard.press('Escape');

  /* late warning: 12 minutes into a segment planned for 8 */
  await p.page.evaluate(() => { const K = KL.state(); K.si = 0; K.k = 0; K.rv = 0; });
  await p.page.keyboard.press('ArrowRight'); await p.page.keyboard.press('ArrowLeft');
  await p.page.clock.setFixedTime(T0 + 12 * MIN);
  await p.page.waitForTimeout(1300);
  ok(await p.page.evaluate(() => !!document.querySelector('.kl-line .seg-chip.on.late')), 'the current segment chip warns when the lesson runs late');
  await p.page.keyboard.press('p');
  const panel = await p.page.evaluate(() => { const el = document.getElementById('panel'); return { shown: !el.hidden, h3: el.querySelectorAll('h3').length, dec: /d1/.test(el.innerText) }; });
  ok(panel.shown && panel.h3 >= 6 && panel.dec, 'teacher panel shows the segment, its decision point, the four headings and talk stems (' + JSON.stringify(panel) + ')');
  await shot(p.page, 'k-panel');
  await p.page.keyboard.press('p');

  /* resume: "Keluar" mid-lesson keeps the place for next period */
  for (let i = 0; i < 6; i++) await p.page.keyboard.press('ArrowRight');
  const at = await p.page.evaluate(() => { const K = KL.state(); return K.si + '.' + K.k; });
  await p.page.click('[data-k="exit"]');
  ok(await p.page.$('[data-k="resume"]') !== null, 'set-up offers "Sambung" after leaving mid-lesson');
  await p.page.click('[data-k="resume"]');
  const back = await p.page.evaluate(() => { const K = KL.state(); return K.si + '.' + K.k; });
  ok(back === at, 'Sambung returns to the same screen (' + at + ' -> ' + back + ')');
  await p.page.click('[data-k="exit"]');

  /* class tallies leave the laptop only when the teacher saves the file; counts only */
  const dl = p.page.waitForEvent('download');
  await p.page.click('[data-k="export"]');
  const file = await dl;
  const saved = JSON.parse(fs.readFileSync(await file.path(), 'utf8'));
  ok(file.suggestedFilename().startsWith('mspm-kelas-') && saved.kind === 'kelas-tallies' && saved.lessons.length >= 6, 'export saves the class tallies of each lesson (' + file.suggestedFilename() + ', ' + saved.lessons.length + ' lessons)');
  const nums = JSON.stringify(saved.lessons).match(/"tally":\[[^\]]*\]/g) || [];
  ok(nums.length > 0 && nums.every((x) => /^"tally":\[(\d+,?)+\]$/.test(x)), 'tallies are counts only (' + nums.length + ')');

  /* nothing about pupils is stored: the class's place, set code, size, carried skills, team scores and tallies */
  const keys = await p.page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; });
  ok(Object.keys(keys).sort().join(',') === 'mspm.kelas.v1', 'Kelas stores one key (' + Object.keys(keys).join(',') + ')');
  const kv = JSON.parse(keys['mspm.kelas.v1'] || '{}');
  ok(Object.keys(kv).sort().join(',') === 'carry,cid,cikgu,code,last,lesson,log,place,size,teamOn,teamPrev,teamRec', 'Kelas store holds only class settings and counts (' + Object.keys(kv).sort().join(',') + ')');
  ok(recs.some((n) => n > 1), 'over six lessons some team beats its own record more than once (' + recs.map((n) => n || 0).join(',') + ')');
  clean(p, 'kelas');
  await p.ctx.close();
}

/* the printed sheets and key are the projector's items for the same set code, lesson and carried skills */
async function cetak() {
  head('5. Cetak: printed sheets match the projector');
  const CODE = 'UJI7';
  const c = await open('kelas.html', { viewport: { width: 1000, height: 1400 } });
  /* the last exit ticket carried s01 into the next lessons' Ulang (as d4 would) */
  await c.page.evaluate(() => { const s = JSON.parse(localStorage.getItem('mspm.kelas.v1') || '{}'); s.carry = { 't4b01.s01': { from: 't4b01.k1/1', d: '2027-01-11' } }; localStorage.setItem('mspm.kelas.v1', JSON.stringify(s)); });
  await c.page.reload();
  const LESSONS = await c.page.evaluate(() => CT.chapter.cards.flatMap((x) => CT.lessons(x.id).map((n) => [x.id, n])));
  const txt = (html) => { const d = document.createElement('div'); d.innerHTML = html; return d.textContent.replace(/\s+/g, ' ').trim(); };
  for (const [cid, lesson] of LESSONS) {
    const what = cid + '/' + lesson;
    await c.page.goto(base + 'kelas.html');
    await c.page.fill('#k-code', CODE);
    await c.page.click(`[data-card="${cid}"][data-lesson="${lesson}"]`);
    await c.page.click('[data-k="start"]');
    const want = await c.page.evaluate((src) => {
      const T = new Function('return ' + src)(), K = KL.state(), all = [].concat(...K.segs.map((g) => g.sc));
      const ask = (it) => T(UI.R(it.ask));
      return { sheet: all.filter((s) => s.type === 'sheet').flatMap((s) => s.items.map(ask)), exit: all.filter((s) => s.type === 'exit').flatMap((s) => s.items.map(ask)),
        k2: all.filter((s) => s.type === 'r3b').flatMap((s) => (s.it.parts ? [s.it.stem.ms].concat(s.it.parts.map((x) => x.ask.ms)) : [s.it.ask.ms]).map((x) => T(TX.rich(x)))),
        k2mk: all.filter((s) => s.type === 'r3b').reduce((a, s) => a + (s.it.parts ? s.it.parts.length : 1), 0),
        why: all.filter((s) => s.type === 'r0' && s.it.explain).length, carry: all.filter((s) => s.mod === 'carry').length,
        entries: all.reduce((a, s) => a + (/^(r2|r3a|r0|r1|r3b|silap|skrip|apa|hook|kcheck)$/.test(s.type) ? 1 : s.type === 'exit' ? s.items.length : 0), 0) };
    }, txt.toString());
    await c.page.click('[data-k="exit"]');
    const href = await c.page.getAttribute('a[href^="cetak.html"]', 'href');
    ok(href.includes('kod=' + CODE) && href.includes('kad=' + encodeURIComponent(cid)) && href.includes('p=' + lesson), what + ': print link carries card, lesson and set code (' + href + ')');
    await c.page.goto(base + href);
    const got = await c.page.evaluate(() => {
      const T = (el) => el.textContent.replace(/\s+/g, ' ').trim();
      const slip = document.querySelector('.slip');
      return { sheet: [...document.querySelectorAll('.p-sheet .p-item .p-ask')].map(T), exit: slip ? [...slip.querySelectorAll('.p-ask')].map(T) : [],
        k2: [...document.querySelectorAll('.p-k2 .p-ask')].map((el) => T(el.querySelector('.bi-ms') || el.querySelector('.exam-q') || el)),
        k2en: document.querySelectorAll('.p-k2 .p-ask .bi-en').length, k2mk: document.querySelectorAll('.p-k2 .p-ask .bi-mk').length,
        why: [...document.querySelectorAll('.page.key .p-errs')].filter((e) => /Kenapa\?/.test(e.textContent)).length, entries: document.querySelectorAll('.page.key .k-list > li').length,
        carry: /dari tiket keluar lepas/.test(document.querySelector('.page.key').textContent), code: (document.querySelector('.p-sheet .p-code') || { textContent: '' }).textContent };
    });
    ok(want.sheet.length >= 4 && JSON.stringify(got.sheet) === JSON.stringify(want.sheet) && got.code.includes(CODE), what + ': worksheet = the Biasa items on the projector, with the set code (' + got.sheet.length + '/' + want.sheet.length + ')');
    ok(want.exit.length === 2 && JSON.stringify(got.exit.slice(0, -1)) === JSON.stringify(want.exit) && got.exit.length === 3, what + ': exit slips = the projector exit ticket plus the confidence scale (' + got.exit.length + ')');
    ok(JSON.stringify(got.k2) === JSON.stringify(want.k2), what + ': Paper 2 page = the projector K2 items, stem and parts (' + got.k2.length + '/' + want.k2.length + ')');
    if (want.k2.length) ok(got.k2en === want.k2.length && got.k2mk === want.k2mk, what + ': Paper 2 page in the exam layout: English beneath each Malay text, marks in both languages (' + got.k2en + ', ' + got.k2mk + ')');
    ok(got.why === want.why, what + ': key gives the right reason of each "Kenapa?" prompt (' + got.why + '/' + want.why + ')');
    ok(got.entries === want.entries, what + ': answer key has one entry per item on the projector (' + got.entries + '/' + want.entries + ')');
    ok(!want.carry === !got.carry, what + ': key includes the carried item when Ulang has one (' + want.carry + ')');
  }
  await c.page.goto(base + `cetak.html?kad=t4b01.k3&p=1&kod=${CODE}&lang=ms`);
  await shot(c.page, 'cetak-k3-1', true);
  const pdf = await c.page.pdf({ format: 'A4', printBackground: true });
  const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  ok(pages >= 3 && pages <= 9, 'A4 print of one lesson is a few pages (' + pages + ')');
  if (SHOTS) fs.writeFileSync(path.join(SHOTS, 'cetak-k3-1.pdf'), pdf);
  await c.page.goto(base + `cetak.html?kad=t4b01.k4&p=2&kod=${CODE}&lang=en`);
  const en = await c.page.evaluate(() => ({ lang: document.documentElement.lang, head: document.querySelector('.p-bar b').textContent }));
  ok(en.lang === 'en' && /Print/.test(en.head), 'print page follows lang=en (' + JSON.stringify(en) + ')');
  clean(c, 'cetak');
  await c.ctx.close();
}

/* rz-settings-buttons: four 30 x 30 buttons, AA cycle, Shift+click, tooltips in both languages, persistence */
async function prefs() {
  head('6. Settings buttons');
  const cases = [['index.html', { width: 390, height: 844 }, 'mspm.prefs'], ['kelas.html', { width: 1280, height: 720 }, 'mspm.kelas.prefs'], ['index.html', { width: 1440, height: 900 }, 'mspm.prefs']];
  for (const [url, vp, key] of cases) {
    for (const dark of [false, true]) {
      const p = await open(url, { viewport: vp, dark });
      const what = url + ' ' + vp.width + (dark ? ' dark' : ' light');
      const box = await p.page.evaluate(() => ['btn-lang', 'btn-theme', 'btn-font', 'btn-info'].map((id) => { const r = document.getElementById(id).getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; }));
      ok(box.every((b) => b[0] === 30 && b[1] === 30), what + ': four buttons 30 x 30 (' + JSON.stringify(box) + ')');
      const order = await p.page.evaluate(() => [...document.querySelector('.prefs').children].map((b) => b.id).join(','));
      ok(order === 'btn-lang,btn-theme,btn-font,btn-info', what + ': order language, theme, text size, guide (' + order + ')');
      const theme = await p.page.evaluate(() => document.documentElement.dataset.theme);
      ok(theme === (dark ? 'dark' : 'light'), what + ': theme follows the system until chosen (' + theme + ')');
      const h0 = await p.page.evaluate(() => document.querySelector('header').getBoundingClientRect().height);
      const seq = [];
      for (let i = 0; i < 4; i++) { await p.page.click('#btn-font'); seq.push(await p.page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--font-scale').trim())); }
      ok(seq.join(' ') === '1.15 1.3 0.9 1', what + ': AA cycles 115, 130, 90, 100 (' + seq.join(' ') + ')');
      await p.page.click('#btn-font'); await p.page.click('#btn-font');
      const h130 = await p.page.evaluate(() => document.querySelector('header').getBoundingClientRect().height);
      ok(Math.abs(h130 - h0) < 1, what + ': header height unchanged at 130% (' + h0 + ' -> ' + h130 + ')');
      await p.page.click('#btn-font', { modifiers: ['Shift'] });
      const down = await p.page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--font-scale').trim());
      ok(down === '1.15', what + ': Shift+click goes one step down (' + down + ')');
      const tipMs = await p.page.getAttribute('#btn-font', 'title');
      ok(tipMs === 'Saiz teks 115% (klik: 130%)', what + ': BM tooltip (' + tipMs + ')');
      const dots = await p.page.evaluate(() => document.querySelectorAll('#btn-font .lvl i.on').length);
      ok(dots === 3, what + ': dots show the step (' + dots + ')');
      ok(await p.page.textContent('#btn-lang') === 'EN' && await p.page.getAttribute('#btn-lang', 'title') === 'Language', what + ': language button shows the target language');
      await p.page.click('#btn-lang');
      ok(await p.page.textContent('#btn-lang') === 'BM' && await p.page.getAttribute('#btn-lang', 'title') === 'Bahasa', what + ': after switch it offers BM');
      ok(await p.page.getAttribute('#btn-font', 'title') === 'Text size 115% (click: 130%)', what + ': EN tooltip');
      ok(await p.page.evaluate(() => document.documentElement.lang) === 'en', what + ': html lang follows');
      await p.page.click('#btn-theme');
      const t2 = await p.page.evaluate(() => document.documentElement.dataset.theme);
      ok(t2 === (dark ? 'light' : 'dark'), what + ': theme button switches');
      await shot(p.page, 'prefs-' + url.replace('.html', '') + '-' + vp.width + (dark ? '-dark' : '-light'));
      await p.page.reload();
      const kept = await p.page.evaluate((k) => ({ s: JSON.parse(localStorage.getItem(k) || '{}'), lang: document.documentElement.lang, theme: document.documentElement.dataset.theme, font: getComputedStyle(document.documentElement).getPropertyValue('--font-scale').trim() }), key);
      ok(kept.lang === 'en' && kept.theme === t2 && kept.font === '1.15', what + ': choices survive a reload (' + JSON.stringify(kept) + ')');
      const words = await p.page.evaluate(() => [...document.querySelectorAll('.mu-tabs a, .kl-setup h1, .kl-go .btn')].map((x) => x.textContent.trim()).join('|'));
      ok(/^Home\|Chapter\|Practise\|Formulas\|Me$|^Set up the lesson\|Start the lesson\|/.test(words), what + ': the first screen after a reload is in the language chosen (' + words.slice(0, 80) + ')');
      /* keyboard: Tab reaches the buttons and the focus ring shows */
      await p.page.evaluate(() => document.activeElement && document.activeElement.blur());
      const reached = new Set();
      for (let i = 0; i < 12; i++) { await p.page.keyboard.press('Tab'); const id = await p.page.evaluate(() => document.activeElement && document.activeElement.id); if (id) reached.add(id); if (reached.size === 4) break; }
      ok(['btn-lang', 'btn-theme', 'btn-font', 'btn-info'].every((id) => reached.has(id)), what + ': Tab reaches every settings button (' + [...reached].join(',') + ')');
      const ring = await p.page.evaluate(() => { const s = getComputedStyle(document.activeElement); return s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0 || s.boxShadow !== 'none'; });
      ok(ring, what + ': focus ring visible');
      clean(p, what);
      await p.ctx.close();
    }
  }
  /* an old stored value that is not a step */
  const o = await open('index.html', { init: () => { try { localStorage.setItem('mspm.prefs', JSON.stringify({ lang: 'ms', theme: 'light', font: 0.85 })); } catch (e) { /* none */ } } });
  const d0 = await o.page.evaluate(() => document.querySelectorAll('#btn-font .lvl i.on').length);
  await o.page.click('#btn-font');
  const f1 = await o.page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--font-scale').trim());
  ok(d0 === 1 && f1 === '0.9', 'old value 0.85 shows as 90% and moves to 90% on the first click (' + d0 + ' dots, ' + f1 + ')');
  clean(o, 'old font value');
  await o.ctx.close();
}

async function robust() {
  head('7. Blocked storage, screen sizes, offline');
  const block = () => { Object.defineProperty(window, 'localStorage', { configurable: true, get() { throw new DOMException('The operation is insecure.', 'SecurityError'); } }); };
  const quota = () => { Storage.prototype.setItem = function () { throw new DOMException('Quota exceeded', 'QuotaExceededError'); }; };
  for (const [name, init] of [['blocked', block], ['full', quota]]) {
    const p = await open('index.html#saya', { init, time: T0 });
    const warn = await p.page.evaluate(() => document.getElementById('main').innerText);
    ok(/menyekat storan|blocks storage/.test(warn), 'storage ' + name + ': Saya warns that progress will not be kept');
    await p.page.click('.mu-tabs [data-tab="utama"]');
    await auto(p.page);
    await p.page.click('[data-go="start"]');
    const w = await walk(p.page, { max: 40 });
    ok(!w.last.startsWith('ERR') && !w.last.startsWith('stuck'), 'storage ' + name + ': Murid session runs (' + w.last + ')');
    const k = await open('kelas.html', { init, viewport: { width: 1280, height: 720 }, ctx: p.ctx });
    await k.page.click('[data-k="start"]');
    for (let i = 0; i < 5; i++) await k.page.keyboard.press('ArrowRight');
    ok(await k.page.evaluate(() => !!KL.state()), 'storage ' + name + ': Kelas lesson runs');
    clean(p, 'storage ' + name + ' murid'); clean(k, 'storage ' + name + ' kelas');
    await p.ctx.close();
  }
  for (const vp of [{ width: 360, height: 640 }, { width: 320, height: 568 }]) {
    const p = await open('index.html', { viewport: vp, time: T0 });
    for (const tab of ['utama', 'bab', 'latih', 'formula', 'saya']) { await p.page.click('.mu-tabs [data-tab="' + tab + '"]'); await noHScroll(p.page, 'murid ' + vp.width + ' ' + tab); }
    await p.page.click('.mu-tabs [data-tab="utama"]');
    await auto(p.page);
    await p.page.click('[data-go="start"]');
    const w = await walk(p.page, { max: 160, sample: 4, what: 'murid ' + vp.width });
    ok(!w.last.startsWith('ERR') && !w.last.startsWith('stuck'), 'murid ' + vp.width + ': walk runs (' + w.last + ')');
    const foot = await p.page.evaluate(() => { const f = document.querySelector('#run-main .run-foot'); if (!f) return true; const r = f.getBoundingClientRect(); return r.bottom <= window.innerHeight + 1; });
    ok(foot, 'murid ' + vp.width + ': action buttons stay on screen');
    await shot(p.page, 'm-run-' + vp.width);
    clean(p, 'murid ' + vp.width);
    await p.ctx.close();
  }
  for (const vp of [{ width: 1024, height: 768 }, { width: 1920, height: 1080 }, { width: 1366, height: 768 }]) {
    const p = await open('kelas.html', { viewport: vp, time: T0 });
    await noHScroll(p.page, 'kelas setup ' + vp.width);
    await p.page.click('[data-card="t4b01.k3"][data-lesson="1"]');
    await p.page.click('[data-k="start"]');
    let worst = 0;
    for (let i = 0; i < 60; i++) {
      const r = await p.page.evaluate(() => {
        const f = document.querySelector('.kl-foot').getBoundingClientRect(), top = document.querySelector('.kl-top');
        return { foot: f.bottom <= window.innerHeight + 1, sw: document.documentElement.scrollWidth - window.innerWidth, topH: top.scrollHeight - top.clientHeight, fs: parseFloat(getComputedStyle(document.body).fontSize) };
      });
      worst = Math.max(worst, r.sw);
      if (!r.foot || r.topH > 2) { ok(false, 'kelas ' + vp.width + ': footer or top bar clipped at screen ' + i); break; }
      if (i === 0) ok(r.fs >= (vp.width >= 1280 ? 27.5 : 22), 'kelas ' + vp.width + ': body text ' + r.fs + ' px');
      await p.page.keyboard.press('ArrowRight');
    }
    ok(worst <= 1, 'kelas ' + vp.width + ': no sideways scroll (' + worst + ')');
    await shot(p.page, 'k-' + vp.width);
    clean(p, 'kelas ' + vp.width);
    await p.ctx.close();
  }

  /* graph labels with the real fonts: the placement uses Inter's widths; here Chrome measures the text */
  {
    const p = await open('kelas.html', { viewport: { width: 1280, height: 720 }, time: T0 });
    const r = await p.page.evaluate(async () => {
      await document.fonts.ready;
      const host = document.createElement('div'); host.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden'; document.body.appendChild(host);
      const hit = (a, b) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1, out = {};
      for (const [nm, w, h, fs, cls] of [['phone', 320, 240, 12.5, ''], ['projector', 420, 300, 15, 'k-fig'], ['print', 260, 182, 12.5, 'p-fig']]) {
        const o = out[nm] = { n: 0, bad: [], wider: 0 };
        host.className = cls;
        for (const fid of F.order) {
          if (!F.get(fid).figure) continue;
          for (const rung of ['R0', 'R1', 'R2', 'R3a', 'R3b']) {
            if (!CT.hasRung(fid, rung)) continue;
            for (let k = 0; k < 80; k++) {
              const g = CT.item(fid, rung, 'g' + k).figure;
              if (!g || g.type !== 'parabola') continue;
              host.innerHTML = FG.parabola(g.a, g.b, g.c, { w, h, labels: true, fs });
              const svg = host.firstChild; svg.setAttribute('width', w); svg.setAttribute('height', h);
              const labs = [...svg.querySelectorAll('.fg-lab')].map((t) => {
                const bb = t.getBBox(), y = +t.getAttribute('y'), size = parseFloat(getComputedStyle(t).fontSize);
                o.wider = Math.max(o.wider, bb.width - FG.textW(t.textContent, fs));
                if (Math.abs(size - fs) > 0.01) o.bad.push(fid + ' label size ' + size);
                return { s: t.textContent, x0: bb.x, x1: bb.x + bb.width, y0: y - 0.8 * fs, y1: y + 0.22 * fs };
              });
              const dots = [...svg.querySelectorAll('.fg-dot')].map((c) => ({ x0: +c.getAttribute('cx') - 4.5, x1: +c.getAttribute('cx') + 4.5, y0: +c.getAttribute('cy') - 4.5, y1: +c.getAttribute('cy') + 4.5 }));
              labs.forEach((L, i) => {
                if (L.x0 < 0 || L.x1 > w || L.y0 < 0 || L.y1 > h || labs.slice(i + 1).some((M) => hit(L, M)) || dots.some((d) => hit(L, d))) o.bad.push(fid + '/' + rung + '#' + k + ' ' + L.s);
              });
              o.n++;
            }
          }
        }
      }
      host.remove(); return out;
    });
    for (const nm of Object.keys(r)) {
      ok(r[nm].n > 150 && !r[nm].bad.length, 'graph labels at ' + nm + ' size: ' + r[nm].n + ' graphs, labels inside and clear of labels and points' + (r[nm].bad.length ? ' (' + r[nm].bad.slice(0, 3).join('; ') + ')' : ''));
      ok(r[nm].wider <= 0.5, 'graph labels at ' + nm + ' size: real text no wider than the placement assumed (' + r[nm].wider.toFixed(2) + ' px)');
    }
    clean(p, 'graph labels');
    await p.ctx.close();
  }

  /* service worker: installs the whole file list, keeps other apps' caches, works offline */
  const sw = fs.readFileSync(path.join(APP, 'sw.js'), 'utf8'), CACHE = /const CACHE = '([^']+)'/.exec(sw)[1];
  const files = JSON.parse(/const FILES = (\[[\s\S]*?\]);/.exec(sw)[1]);
  files.forEach((f) => ok(f === './' || fs.existsSync(path.join(APP, f)), 'sw.js lists a file that exists: ' + f));
  const p = await open('index.html', { time: T0 });
  await p.page.evaluate(async () => { await (await caches.open('jejak-v34')).put('/x', new Response('sejarah')); await caches.open('mspm-0000000000'); });
  await p.page.evaluate(async () => { await navigator.serviceWorker.register('sw.js'); await navigator.serviceWorker.ready; });
  await p.page.waitForTimeout(500);
  const names = await p.page.evaluate(async () => (await caches.keys()).sort());
  ok(names.includes(CACHE) && names.includes('jejak-v34') && !names.includes('mspm-0000000000'), 'service worker caches ' + CACHE + ', keeps jejak-v34, drops its own old cache (' + names.join(',') + ')');
  const n = await p.page.evaluate(async (c) => (await (await caches.open(c)).keys()).length, CACHE);
  ok(n === files.length, 'all ' + files.length + ' files cached (' + n + ')');
  await p.ctx.setOffline(true);
  for (const u of ['index.html', 'kelas.html', 'cetak.html?kad=t4b01.k1&p=1&kod=ABCD&lang=ms']) {
    await p.page.goto(base + u);
    const okPage = await p.page.evaluate(() => document.body.innerText.length > 100);
    ok(okPage, 'offline: ' + u + ' opens from the cache');
  }
  await p.ctx.setOffline(false);
  p.errs = p.errs.filter((e) => !/ERR_INTERNET_DISCONNECTED/.test(e));
  clean(p, 'service worker');
  await p.ctx.close();
}

/* 8. Cikgu (D3, D4, D9) and Tanya Cikgu offline (D5) */
async function cikgu() {
  head('8. Cikgu and Tanya Cikgu (offline)');
  const p = await open('index.html', { time: T0 }), pg = p.page;
  const loaded = () => pg.waitForFunction(() => [...document.querySelectorAll('img.cikgu')].every((i) => i.complete));
  const srcs = (sel) => pg.evaluate((q) => [...document.querySelectorAll(q)].map((i) => i.getAttribute('src') + (i.complete && i.naturalWidth > 0 ? '' : ' (not loaded)')), sel);
  await loaded();
  ok((await srcs('#main .hero .cikgu')).join() === 'img/cikgu-tunjuk.webp', 'Utama: Cikgu perempuan, the default, points to today\'s work (' + (await srcs('#main .hero .cikgu')).join() + ')');
  const hh = await pg.evaluate(() => {
    const hero = document.querySelector('#main .hero'), ck = hero.querySelector('.cikgu'), a = hero.getBoundingClientRect().height;
    ck.style.display = 'none'; const b = hero.getBoundingClientRect().height; ck.style.display = '';
    const r = ck.getBoundingClientRect(), t = hero.querySelector('.hero-txt').getBoundingClientRect();
    return { a: Math.round(a), b: Math.round(b), overlap: r.left < t.right - 1 };
  });
  ok(hh.a - hh.b <= 24 && !hh.overlap, 'Utama: Cikgu beside the text, the hero ' + hh.a + ' px tall (' + hh.b + ' px without her)');
  await shot(pg, 'ck-utama');
  await pg.click('#main [data-teka-i="0"]');
  const tk = await pg.evaluate(() => { const b = document.querySelector('[data-teka]'), i = b.querySelector('.teka-out .fb-ck .cikgu'); return { src: i && i.getAttribute('src'), right: CT.cards[b.dataset.teka].hook.ans === 0 }; });
  ok(tk.src === 'img/cikgu-' + (tk.right ? 'bagus' : 'fikir') + '.webp', 'Teka dulu: thumbs up when right, thinking when not (' + tk.src + ')');
  /* Saya: the choice, kept on the phone and through "Padam semua data" */
  await tab(pg, 'saya');
  const radios = () => pg.evaluate(() => [...document.querySelectorAll('#main .cpk')].map((b) => b.dataset.ck + ':' + b.getAttribute('aria-checked') + ':' + b.getAttribute('role')).join());
  ok((await radios()) === 'p:true:radio,l:false:radio', 'Saya: two Cikgu to choose, perempuan by default (' + (await radios()) + ')');
  await pg.click('#main .cpk[data-ck="l"]');
  const after = await pg.evaluate(() => ({ s: MU.state().cikgu, f: document.activeElement && document.activeElement.dataset.ck }));
  ok((await radios()) === 'p:false:radio,l:true:radio' && after.s === 'l' && after.f === 'l', 'Saya: Cikgu lelaki chosen, focus stays on the choice (' + JSON.stringify(after) + ')');
  await pg.reload(); await tab(pg, 'utama'); await loaded();
  ok((await srcs('#main .hero .cikgu')).join() === 'img/cikgu-l-tunjuk.webp', 'the choice survives a reload (' + (await srcs('#main .hero .cikgu')).join() + ')');
  await tab(pg, 'saya');
  await pg.click('#main [data-go="reset"]'); await pg.click('#sheet [data-reset]');
  ok((await pg.evaluate(() => MU.state().cikgu)) === 'l', '"Padam semua data" clears the progress, not the Cikgu chosen');
  /* the day's first session opens with "Bismillah" (BM, D9); the male set has no prayer pose, so he waves */
  await tab(pg, 'utama');
  await pg.evaluate(() => { document.getElementById('toast').innerHTML = ''; });
  await pg.click('[data-go="start"]');
  const t1 = await pg.evaluate(() => document.getElementById('toast').innerHTML);
  ok(/Bismillah/.test(t1) && /img\/cikgu-l-satu\.webp/.test(t1), 'first session of the day: "Bismillah", Cikgu lelaki waving (' + t1.replace(/<[^>]+>/g, ' ').trim().slice(0, 60) + ')');
  await pg.click('.run-x'); await pg.click('#run-main [data-act="stop"]');
  await pg.evaluate(() => { document.getElementById('toast').innerHTML = ''; });
  await pg.click('[data-go="start"]');
  ok(!/Bismillah/.test(await pg.evaluate(() => document.getElementById('toast').innerHTML)), 'a second session the same day starts without it');
  await pg.click('.run-x'); await pg.click('#run-main [data-act="stop"]');
  /* Tanya in a task, female set again */
  await tab(pg, 'saya'); await pg.click('#main .cpk[data-ck="p"]');
  await auto(pg);
  const F8 = { kind: 'biasa', sid: 't4b01.s08', fid: 't4b01.f08a', rung: 'R2', mode: 'practice' };
  await pg.evaluate((a) => MU.play([Object.assign({ seed: 21 }, a), Object.assign({ seed: 22 }, a)]), F8);
  await loaded();
  const pill = () => pg.evaluate(() => { const b = document.querySelector('.tq-pill'); return { shown: !b.hidden, locked: b.classList.contains('locked'), text: b.textContent.trim(), label: b.getAttribute('aria-label'), face: b.querySelector('.cikgu').getAttribute('src'), h: Math.round(b.getBoundingClientRect().height) }; });
  let pl = await pill();
  ok(pl.shown && !pl.locked && pl.text === 'Tanya' && pl.face === 'img/cikgu-phone.webp' && pl.h >= 44, 'Tanya button in the task, Cikgu with the phone, 44 px (' + JSON.stringify(pl) + ')');
  await noHScroll(pg, 'runner with the Tanya button');
  await pg.click('.tq-pill');
  const sh = await pg.evaluate(() => { const s = document.getElementById('sheet'); return { title: s.querySelector('#sheet-title').textContent, off: (s.querySelector('.tq-off') || {}).textContent, from: (s.querySelector('.tq-from') || {}).textContent,
    hello: (s.querySelector('.tq-say .bubble') || {}).textContent, chips: s.querySelectorAll('.tq-chip').length, input: !!s.querySelector('#tq-q'), note: (s.querySelector('.tq-note') || {}).textContent, modal: !document.getElementById('modal').hidden }; });
  ok(sh.modal && sh.title === 'Tanya Cikgu' && sh.off === 'Luar talian' && /Aras Biasa/.test(sh.from), 'Tanya Cikgu opens: "Luar talian", where the pupil came from (' + sh.from + ')');
  ok(/^Assalamualaikum\./.test(sh.hello) && /bukan beri jawapan/.test(sh.hello), 'the greeting of the mockup (BM)');
  ok(sh.chips === 3 && sh.input && /belum diaktifkan/.test(sh.note) && /tidak disimpan atau dihantar/.test(sh.note), 'three ready questions, a box to type, and the note that Cikgu online is off and nothing typed is kept or sent');
  await shot(pg, 'ck-tanya');
  const chipsText = async () => {
    const n = await pg.evaluate(() => document.querySelectorAll('#sheet .tq-chip').length);
    for (let i = 0; i < n; i++) await pg.click('#sheet .tq-chip[data-tq="' + i + '"]');
    return pg.evaluate(() => ({ text: document.querySelector('#sheet .tq-log').innerText, kinds: [...document.querySelectorAll('#sheet .tq-log .tq-tag')].map((x) => x.textContent) }));
  };
  const A = await chipsText();
  ok(A.kinds.includes('Nota') && A.kinds.includes('Peraturan') && A.kinds.includes('Silap biasa'), 'the ready questions answer from the card\'s notes, the family\'s rules and its common slips (' + [...new Set(A.kinds)].join(', ') + ')');
  ok((await pg.evaluate(() => MU.run().helped)) === true, 'notes read before the first attempt are marked as help (P19)');
  await pg.fill('#tq-q', 'apa itu punca'); await pg.press('#tq-q', 'Enter');
  const q1 = await pg.evaluate(() => { const L = document.querySelectorAll('#sheet .tq-log > *'); return { me: L[L.length - 2].textContent, found: L[L.length - 1].querySelectorAll('.tq-e').length, inp: document.getElementById('tq-q').value, focus: document.activeElement.id }; });
  ok(q1.me === 'apa itu punca' && q1.found >= 1 && q1.inp === '' && q1.focus === 'tq-q', 'a typed question finds notes by its words (' + q1.found + ' found), the box empties for the next one');
  await pg.fill('#tq-q', 'qwzx plorf'); await pg.press('#tq-q', 'Enter');
  const q2 = await pg.evaluate(() => { const L = document.querySelectorAll('#sheet .tq-log > *'); return L[L.length - 1].textContent; });
  ok(/tidak jumpa/.test(q2), 'nothing found: Cikgu says so and suggests a Maths word or the teacher (' + q2.slice(0, 50) + ')');
  const kept = await pg.evaluate(() => JSON.stringify(localStorage).indexOf('plorf') >= 0 || JSON.stringify(MU.state()).indexOf('plorf') >= 0);
  ok(!kept, 'what the pupil typed is not stored');
  await pg.keyboard.press('Escape');
  ok((await pg.evaluate(() => document.getElementById('modal').hidden)) && (await pg.evaluate(() => document.activeElement.classList.contains('tq-pill'))), 'Escape closes Tanya, focus back on the button');
  let r = await pg.evaluate(() => AUTO.step({})); r += ' ' + await pg.evaluate(() => AUTO.step({}));
  /* the second item: Tanya after the attempt, so it is not help; the same family with other numbers shows the same texts */
  r += ' ' + await pg.evaluate(() => AUTO.step({}));
  await pg.click('.tq-pill');
  const B = await chipsText();
  ok(A.text.length > 200 && B.text === A.text, 'Tanya shows the same texts for another item of the family: no number, hint, step or answer of the item reaches it (' + A.text.length + ' chars)');
  await pg.keyboard.press('Escape');
  r += ' ' + await pg.evaluate(() => AUTO.step({}));
  const lg = await pg.evaluate(() => MU.state().log.items['t4b01.f08a|R2']);
  ok(lg && lg.n === 2 && lg.first === 1, 'P19: the item helped before its first attempt is not counted, the other is (' + JSON.stringify(lg && { n: lg.n, first: lg.first }) + '; ' + r + ')');
  ok((await pg.evaluate(() => AUTO.step({}))) === 'rehat', 'practice ends at Rehat');
  const rh = await pg.evaluate(() => ({ src: document.querySelector('#run-main .rehat-ck').getAttribute('src'), say: (document.querySelector('#run-main .ck-say') || {}).textContent }));
  ok(rh.src === 'img/cikgu-tepuk.webp' && rh.say === 'Syabas!', 'Rehat after work: Cikgu claps, "Syabas!" (' + JSON.stringify(rh) + ')');
  ok((await pill()).shown === false, 'no Tanya button on Rehat');
  await pg.click('#run-main [data-act="stop"]');
  /* one-try work: closed until the answer (a review item, then Gaya SPM Kertas 1) */
  await pg.evaluate((a) => MU.play([Object.assign({}, a, { seed: 23, mode: 'review' }), Object.assign({}, a, { kind: 'spm1', rung: 'R3a', seed: 5 })]), F8);
  await loaded();
  pl = await pill();
  ok(pl.shown && pl.locked && pl.face === 'img/cikgu-satu.webp' && pl.label === 'Tanya (selepas kamu jawab)', 'review item: Tanya waits for the answer (' + JSON.stringify(pl) + ')');
  await pg.click('.tq-pill');
  const lk = await pg.evaluate(() => { const s = document.getElementById('sheet'); return { say: s.querySelector('.tq-say .bubble').textContent, chips: s.querySelectorAll('.tq-chip').length, input: !!s.querySelector('#tq-q') }; });
  ok(/sendiri dulu/.test(lk.say) && !lk.chips && !lk.input, 'locked: "Jawab soalan ini sendiri dulu", no notes and no box (' + lk.say.slice(0, 40) + ')');
  await pg.keyboard.press('Escape');
  await pg.evaluate(() => AUTO.step({}));
  pl = await pill();
  ok(!pl.locked && pl.face === 'img/cikgu-phone.webp', 'once the review item is checked, Tanya opens');
  await pg.evaluate(() => AUTO.step({}));
  ok((await pg.evaluate(() => MU.run().cur.kind)) === 'spm1' && (await pill()).locked, 'Gaya SPM Kertas 1: closed until an option is picked');
  await pg.evaluate(() => AUTO.step({}));
  ok(!(await pill()).locked, 'Gaya SPM Kertas 1: open after the pick');
  /* feedback faces in a task: a misconception gets the thinking face */
  await pg.evaluate(() => AUTO.step({})); await pg.click('#run-main [data-act="stop"]').catch(() => {});
  clean(p, 'cikgu BM');
  await p.ctx.close();
  /* English and dark: the same Cikgu, no Malay greetings */
  const e = await open('index.html', { time: T0, dark: true, init: () => { try { localStorage.setItem('mspm.prefs', JSON.stringify({ lang: 'en', theme: 'dark' })); } catch (x) { /* blocked */ } } });
  const eg = e.page;
  const rel = await eg.evaluate(() => ({ en: Object.keys(UI.S.en).filter((k) => /Bismillah|Alhamdulillah|Assalamualaikum/i.test(UI.S.en[k])), ms: Object.keys(UI.S.ms).filter((k) => /Bismillah|Alhamdulillah|Assalamualaikum/i.test(UI.S.ms[k])).sort() }));
  ok(!rel.en.length && rel.ms.join() === 'ck.begin,ck.done,tq.hello', 'the Malay greetings in the Malay strings only (' + rel.ms.join() + '), none in English');
  await eg.evaluate(() => { document.getElementById('toast').innerHTML = ''; });
  await eg.click('[data-go="start"]');
  const t2 = await eg.evaluate(() => document.getElementById('toast').innerHTML);
  ok(/Let's begin\./.test(t2) && /img\/cikgu-doa\.webp/.test(t2), 'English: the first session starts with "Let\'s begin." (' + t2.replace(/<[^>]+>/g, '').slice(0, 30) + ')');
  await eg.click('.run-x'); await eg.click('#run-main [data-act="stop"]');
  await eg.evaluate((a) => MU.play([Object.assign({ seed: 31 }, a)]), F8);
  await eg.click('.tq-pill');
  const es = await eg.evaluate(() => ({ title: document.getElementById('sheet-title').textContent, hello: document.querySelector('#sheet .tq-say .bubble').textContent, pill: document.querySelector('.tq-pill').textContent.trim() }));
  ok(es.title === 'Ask Cikgu' && /^Hello\./.test(es.hello) && es.pill === 'Ask', 'English: "Ask Cikgu", greeting "Hello." (' + es.hello.slice(0, 20) + ')');
  await shot(eg, 'ck-tanya-en-dark');
  clean(e, 'cikgu EN');
  await e.ctx.close();
}

(async () => {
  const t0 = Date.now();
  const srv = await start(0);
  base = 'http://127.0.0.1:' + srv.address().port + '/';
  const exe = process.env.CHROME || (fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined);
  browser = await chromium.launch(exe ? { executablePath: exe } : {});
  const only = process.argv[2];
  try {
    if (!only || only === 'murid') await murid();
    if (!only || only === 'kelas') await kelas();
    if (!only || only === 'cetak') await cetak();
    if (!only || only === 'prefs') await prefs();
    if (!only || only === 'robust') await robust();
    if (!only || only === 'cikgu') await cikgu();
  } catch (e) { fails++; console.log('  FAIL crashed: ' + (e.stack || e)); }
  await browser.close(); srv.close();
  console.log((fails ? 'FAILED ' + fails + ' of ' : 'ok ') + checks + ' browser checks in ' + ((Date.now() - t0) / 1000).toFixed(0) + ' s');
  process.exit(fails ? 1 : 0);
})();
