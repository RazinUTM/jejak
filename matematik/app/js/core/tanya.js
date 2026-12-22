/* SPDX-License-Identifier: MIT
 * Copyright (c) 2026 Ahmad Razin Zainal Abidin
 *
 * tanya: "Tanya Cikgu" with no network (the author's decision D5 of 21 Dec 2026: a Tanya button inside each task;
 * Cikgu online, GURU-AI for Math, comes after the pilot trial with its own Worker entry, E1). It looks only in what
 * the app already holds: the cards' notes (kenal), the rules the families use (pack principles, by used_by), the
 * slips the families are known for (pack misconceptions: name, what the pupil does, the general feedback, which
 * the pack validator keeps free of the items' numbers) and the glossary. It is given a skill, a family or a card,
 * never the item on screen, so no number, hint, step or answer of the question can reach it. A typed question is
 * matched by its words against those texts in both languages; nothing typed is kept or sent anywhere.
 */
(function (root) {
  'use strict';
  var CT = root.CT, F = root.F;
  var STOP = {};
  ('yang dan dari ini itu apa apakah bagaimana macam mana kenapa mengapa ialah adalah untuk dengan saya aku kita kami awak kamu ' +
    'nak hendak mahu boleh tak tidak ada atau juga pun lagi sudah dah cikgu tolong soalan jawapan sahaja hanya dalam pada oleh jika ' +
    'kalau bila maka sebab kerana perlu harus cara buat sini situ the and are was were what which how why for you this that with can ' +
    'could please teacher question answer about from not then when there here does did get find work out into its our your ' +
    'salah betul faham tahu wrong right correct understand know'
  ).split(' ').forEach(function (w) { STOP[w] = 1; });
  var ORDER = { note: 0, rule: 1, slip: 2, word: 3 };

  /* the words of a text: maths and TeX out, hyphenated words joined (pintasan-x, x-intercept), short and common words
   * out; matching later lets a word inside a longer one count (faktor, pemfaktoran) */
  function words(s) {
    return String(s || '').replace(/\$[^$]*\$/g, ' ').replace(/\\[a-zA-Z]+/g, ' ').toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/([a-z])-([a-z])/g, '$1$2')
      .split(/[^a-z]+/).filter(function (w) { return w.length >= 3 && !STOP[w]; });
  }
  function uniq(a) { var seen = {}; return a.filter(function (x) { if (seen[x]) return false; seen[x] = 1; return true; }); }
  function both(x) { return x ? (typeof x === 'string' ? x : (x.ms || '') + ' ' + (x.en || '')) : ''; }
  function hit(w, list) {
    for (var i = 0; i < list.length; i++) {
      var x = list[i];
      if (x === w || (w.length >= 4 && x.length >= 4 && (x.indexOf(w) >= 0 || w.indexOf(x) >= 0))) return true;
    }
    return false;
  }

  var INDEX = null;
  function entry(kind, id, title, body, extra) {
    var e = { kind: kind, id: id, title: title, body: body };
    Object.keys(extra || {}).forEach(function (k) { e[k] = extra[k]; });
    e.tw = uniq(words(both(title))); e.bw = uniq(words(both(body)));
    return e;
  }
  /* every text Tanya may show, built once */
  function index() {
    if (INDEX) return INDEX;
    var ch = CT.chapter, list = [];
    ch.cards.forEach(function (c) {
      (CT.cards[c.id].kenal || []).forEach(function (n, i) { list.push(entry('note', c.id + '#' + i, n.title, n.body, { cid: c.id, figure: n.figure || null })); });
    });
    (ch.principles || []).forEach(function (p) { list.push(entry('rule', p.id, null, p.rule, { fids: p.used_by || [] })); });
    Object.keys(CT.mis).forEach(function (id) {
      var m = CT.mis[id];
      list.push(entry('slip', id, m.name, { ms: both(m.does && m.does.ms) + ' ' + both(m.feedback && m.feedback.ms), en: both(m.does && m.does.en) + ' ' + both(m.feedback && m.feedback.en) },
        { does: m.does, fb: m.feedback }));
    });
    (ch.glossary || []).forEach(function (g, i) { list.push(entry('word', 'g' + i, { ms: g.ms, en: g.en }, null, { ms: words(g.ms), en: words(g.en) })); });
    INDEX = list;
    return list;
  }

  /* what belongs to the task: the card's notes, and the rules and slips of the family (else of the skill's
   * families), and the glossary terms in the skill's name */
  function context(sid, fid, cid) {
    var sk = (sid && CT.skills[sid]) || null, all = index();
    cid = cid || (sk && sk.card) || null;
    var fams = fid ? [fid] : sk ? sk.families.slice() : [], slips = {};
    fams.forEach(function (f) { (F && F.familyMis ? F.familyMis(f) : []).forEach(function (id) { if (CT.mis[id]) slips[id] = 1; }); });
    var tms = sk ? words(sk.title.ms) : [], ten = sk ? words(sk.title.en) : [];
    function inTitle(list, tw) { return list.length > 0 && list.every(function (w) { return tw.indexOf(w) >= 0; }); }
    return {
      sid: sid || null, fid: fid || null, cid: cid,
      notes: all.filter(function (e) { return e.kind === 'note' && e.cid === cid; }),
      rules: all.filter(function (e) { return e.kind === 'rule' && e.fids.some(function (f) { return fams.indexOf(f) >= 0; }); }),
      slips: all.filter(function (e) { return e.kind === 'slip' && slips[e.id]; }),
      words: all.filter(function (e) { return e.kind === 'word' && (inTitle(e.ms, tms) || inTitle(e.en, ten)); })
    };
  }
  /* up to three ready questions, as in the mockup: notes, rules, slips; the terms when one of those is empty */
  function chips(c) {
    var out = [];
    if (c.notes.length) out.push({ key: 'notes', list: c.notes });
    if (c.rules.length) out.push({ key: 'rules', list: c.rules });
    if (c.slips.length) out.push({ key: 'slips', list: c.slips.slice(0, 4) });
    if (out.length < 3 && c.words.length) out.push({ key: 'words', list: c.words });
    return out.slice(0, 3);
  }
  /* a typed question: the texts sharing most of its words (a word in a title counts twice), the task's own first */
  function search(q, c, n) {
    var qw = uniq(words(q)); if (!qw.length) return [];
    var own = {};
    if (c) ['notes', 'rules', 'slips', 'words'].forEach(function (k) { c[k].forEach(function (e) { own[e.kind + ':' + e.id] = 1; }); });
    return index().map(function (e, i) {
      var s = 0;
      qw.forEach(function (w) { s += hit(w, e.tw) ? 2 : hit(w, e.bw) ? 1 : 0; });
      if (s && own[e.kind + ':' + e.id]) s += 0.5;
      return { e: e, s: s, i: i };
    }).filter(function (x) { return x.s >= 1; })
      .sort(function (a, b) { return b.s - a.s || ORDER[a.e.kind] - ORDER[b.e.kind] || a.i - b.i; })
      .slice(0, n || 3).map(function (x) { return x.e; });
  }
  root.TQ = { words: words, index: index, context: context, chips: chips, search: search };
})(typeof window !== 'undefined' ? window : globalThis);
