/* SPDX-License-Identifier: MIT
   Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia

   JEJAK Matematik — exercise generators of Form 4 Chapter 2, Number Bases
   (Part B of the Exercises tab: new numbers at every attempt, or the numbers of a class set code).
   Each spec: { sp, tp, marks, title, gen(r) -> P, text(P), fields[], sets?, hints[], solution(P) }.
   The questions are written from the mathematics, in the style of the SPM paper; none is taken from a textbook
   or from a past paper. sp is the DSKP learning standard the question practises (the codes are still to be checked
   against the official DSKP before release); tp is the performance level it is pitched at. The marks are
   suggestions and are not yet checked by an SPM teacher.
   Every answer is a whole number, with atol = rtol = 0: the engine's default tolerance of 1 % would accept a wrong
   numeral. The flags of a field tell the engine how a pupil may type it, and which keyboard to offer:
   - base(P): the field holds a numeral in that base. The key is its digits read as a base-ten integer (the number
     101101 for 101101₂), and show(P) is the numeral with its base, for the answer key.
   - int: true: a whole number in base ten, which may also be typed in groups of three digits (2,193 or 2 193). On a
     field that also has base(P), it applies only when base(P) is 10: the second field of B7 is a numeral of base c in
     one variant and a value in base ten in the other, and the digits of a numeral of another base are never grouped.
   - pow: true: a place value, which may also be typed as a power (6^2, 6**2 or 6²): only the place value of B1.
   Every base subscript carries a visually hidden word, so that a screen reader says "2304 base 5" (as the notes do).
   The conversions between bases are done in this file and not in core.js, so that the numbers behind Chapter 1's
   class set codes cannot drift.
   Tested in Node by src/tests/test_generators.js, against JavaScript's own parseInt(s, b) and toString(b), and by
   reading each question back from its text, one language at a time. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("./core.js")); else root.JMGEN_T4B02 = factory(root.JMCORE);
})(typeof self !== "undefined" ? self : this, function (K) {
  "use strict";
  var bi = K.bi, mth = K.mth, eqn = K.eqn;
  var SOLH = "<h5>" + bi("Solution with these numbers", "Penyelesaian dengan nombor ini") + "</h5>";
  var OK = " ✓", OR = " &nbsp; " + bi("or", "atau") + " &nbsp; ";
  var EN = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"],
    MS = ["sifar", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "lapan", "sembilan", "sepuluh"],
    ORD = [["first", "pertama"], ["second", "kedua"], ["third", "ketiga"], ["fourth", "keempat"], ["fifth", "kelima"], ["sixth", "keenam"], ["seventh", "ketujuh"]];
  function p_(h) { return "<p>" + h + "</p>"; }
  function and(a, w) { return a.length === 1 ? String(a[0]) : a.slice(0, -1).join(", ") + " " + w + " " + a[a.length - 1]; }
  function zeros(k) { var z = ""; while (z.length < k) z += "0"; return z; }
  function cap(t) { return t.charAt(0).toUpperCase() + t.slice(1); }

  /* ---- whole numbers in base b, from 2 to 10: a numeral is a string of digits, the most significant first ---- */
  function toB(v, b) { var s = ""; do { s = (v % b) + s; v = Math.floor(v / b); } while (v > 0); return s; }
  function fromB(s, b) { var v = 0; for (var i = 0; i < s.length; i++) v = v * b + (s.charCodeAt(i) - 48); return v; }
  function dg(s, p) { return p < s.length ? s.charCodeAt(s.length - 1 - p) - 48 : 0; }   /* the digit in the place b^p (p = 0 on the right) */
  function pow(b, p) { var v = 1; while (p-- > 0) v *= b; return v; }
  function numeral(r, b, len) { var s = String(K.ri(r, 1, b - 1)); while (s.length < len) s += K.ri(r, 0, b - 1); return s; }   /* no leading 0 */
  function each(s, f) { var t = []; for (var p = s.length - 1; p >= 0; p--) t.push(f(dg(s, p), p)); return t; }   /* digit by digit, from the left */
  /* one digit then zeros (100₇, 30₈, 2000₄): too easy to be worth an item, so the generators draw again */
  function round(s) { return /^[1-9]0+$/.test(s); }

  /* ---- writing ---- */
  var VHB = '<span class="vh">' + bi(" base ", " asas ") + "</span>";   /* heard, not seen: "2304 base 5" */
  function sub(b) { return "<sub>" + VHB + b + "</sub>"; }        /* the base of a numeral */
  function nb(s, b) { return s + sub(b); }                        /* 2304<sub>5</sub> */
  function nm(s, b) { return mth(nb(s, b)); }                   /* the same inside a sentence */
  function bp(b, p) { return b + "<sup>" + p + "</sup>"; }      /* 5<sup>3</sup> */
  function tm(d, x) { return d + "&nbsp;×&nbsp;" + x; }         /* one term, d × x, that a long line never splits */
  function expd(s, b) { return each(s, function (d, p) { return tm(d, bp(b, p)); }).join(" + "); }   /* 2 × 5³ + 3 × 5² + 0 × 5¹ + 4 × 5⁰ */
  function pvf(s, b) { return each(s, function (d, p) { return tm(d, pow(b, p)); }).join(" + "); }   /* 2 × 125 + 3 × 25 + 0 × 5 + 4 × 1 */
  function dvals(s, b) { return each(s, function (d, p) { return d * pow(b, p); }).join(" + "); }         /* 250 + 75 + 0 + 4 */
  /* the value in base ten as two lines of working: the expanded form, then the digit values and their sum */
  function tenLines(s, b) { return eqn(nb(s, b) + " = " + expd(s, b)) + eqn("= " + dvals(s, b) + " = " + nb(fromB(s, b), 10)); }
  /* the same in one line, with the non-zero digit values only: 243₅ = 50 + 20 + 3 = 73 */
  function tenShort(s, b) { var t = each(s, function (d, p) { return d * pow(b, p); }).filter(Boolean); return nb(s, b) + " = " + (t.length > 1 ? t.join(" + ") + " = " : "") + fromB(s, b); }
  /* a check by converting back: every digit in bases 3 to 9, the digits 1 only in base 2 */
  /* the non-zero digits only, each as digit × place value (in base 2 the place value alone): 2200₄ = 2 × 64 + 2 × 16 = 160 */
  function tenTerms(s, b) { var t = each(s, function (d, p) { return !d ? "" : b === 2 || p === 0 ? String(d * pow(b, p)) : tm(d, pow(b, p)); }).filter(Boolean);
    return nb(s, b) + " = " + (t.length > 1 || t[0].indexOf("×") > 0 ? t.join(" + ") + " = " : "") + fromB(s, b); }
  function tenCheck(s, b) { return b === 2 ? tenShort(s, 2) : nb(s, b) + " = " + pvf(s, b) + " = " + dvals(s, b) + " = " + fromB(s, b); }
  /* the zeros put in front of a group: lighter than the digits, in the colour the notes use for them (4.5:1 or more) */
  function faint(t) { return t ? '<span class="muted">' + t + "</span>" : ""; }

  /* a small table: each row is [heading, cell, cell, …]; with head, the first row is a row of headings. A cell never
     breaks inside (4 + 2 + 1 = 7 stays on one line): on a narrow phone the table scrolls sideways in its box instead. */
  var TBL = '<div class="tbl"><table style="width:auto;margin:4px 0 8px .6em">', PAD = "padding:4px 6px", NOWRAP = ";white-space:nowrap";
  function tbl(rows, head) {
    var pad = rows[0].length > 5 ? "padding:4px" : PAD;   /* a little tighter when there are many columns, so that it fits a phone */
    return TBL + rows.map(function (r, i) {
      var tag = head && i === 0 ? "th" : "td";
      return '<tr><th style="' + pad + '">' + r[0] + "</th>" + r.slice(1).map(function (c) { return "<" + tag + ' style="' + pad + ';text-align:center' + NOWRAP + '">' + c + "</" + tag + ">"; }).join("") + "</tr>"; }).join("") + "</table></div>";
  }
  function ul(items) { return '<ul style="margin:2px 0 8px;padding-left:1.4em">' + items.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>"; }
  /* repeated division of v by b as a small table; s is the remainders read from the bottom up */
  function ladder(v, b) {
    var R = '<td style="' + PAD + ';text-align:right">', h = TBL + '<tr><th style="' + PAD + '"></th><th style="' + PAD + ';text-align:right">' + bi("quotient", "hasil bahagi") + '</th><th style="' + PAD + ';text-align:right">' + bi("remainder", "baki") + " ↑</th></tr>", s = "";
    do { var q = Math.floor(v / b), rm = v % b; h += '<tr><td style="' + PAD + NOWRAP + '">' + v + " ÷ " + b + "</td>" + R + q + "</td>" + R + "<b>" + rm + "</b></td></tr>"; s = rm + s; v = q; } while (v > 0);
    return { h: h + "</table></div>", s: s };
  }
  var UP = bi("Read the remainders from the bottom up: ", "Baca baki dari bawah ke atas: ");

  /* column form: rows of digits lined up on the right, the small regrouping row on top, the answer under a rule */
  var TD = "border:0;padding:0 5px;text-align:center", SMALL = ";font-size:.78em;line-height:1.2;color:var(--accent)", RULE = ";border-top:1.5px solid currentColor";
  function cform(rows, W, b) {
    var h = '<div class="tbl"><table style="width:auto;margin:4px 0 8px 1.2em;font-family:var(--font-read);font-size:1.08em">';
    rows.forEach(function (rw) {
      var st = rw.top ? SMALL : rw.ans ? RULE : "", c = rw.cells.slice();
      while (c.length < W) c.unshift("");
      h += "<tr>" + [rw.sign || ""].concat(c, [rw.top ? "" : sub(b)]).map(function (x) { return '<td style="' + TD + st + '">' + x + "</td>"; }).join("") + "</tr>";
    });
    return h + "</table></div>";
  }
  /* addition column by column: the sum, the 1 regrouped into each column, and one step per column */
  function addCols(A, B, b) {
    var w = Math.max(A.length, B.length), c = 0, out = "", cin = [], st = [];
    for (var p = 0; p < w; p++) {
      var xs = [];
      if (p < A.length) xs.push(dg(A, p)); if (p < B.length) xs.push(dg(B, p));
      var one = xs.length === 1 && !c; if (c) xs.push(1);
      var t = 0; xs.forEach(function (x) { t += x; });
      cin[p] = c; st.push({ p: p, xs: xs, t: t, one: one }); out = (t % b) + out; c = t >= b ? 1 : 0;
    }
    if (c) { cin[w] = 1; out = "1" + out; st.push({ p: w, last: true }); }
    return { sum: out, cin: cin, steps: st };
  }
  function addTable(A, B, ad, b) {
    var W = ad.sum.length, top = [];
    for (var p = W - 1; p >= 0; p--) top.push(ad.cin[p] ? "1" : "");
    return cform([{ top: true, cells: top }, { cells: A.split("") }, { sign: "+", cells: B.split("") }, { ans: true, cells: ad.sum.split("") }], W, b);
  }
  function addLine(x, b) {
    var col = bp(b, x.p), e = x.xs ? x.xs.join(" + ") : "";
    if (x.last) return bi("Column " + col + ": only the regrouped 1, so write 1.", "Lajur " + col + ": hanya 1 yang dikumpul semula, maka tulis 1.");
    if (x.one) return bi("Column " + col + ": nothing to add, so write " + x.t + ".", "Lajur " + col + ": tiada yang perlu ditambah, maka tulis " + x.t + ".");
    if (x.t >= b) return bi("Column " + col + ": " + e + " = " + x.t + " = " + nb(toB(x.t, b), b) + ", so write " + (x.t - b) + " and regroup 1 to column " + bp(b, x.p + 1) + ".",
      "Lajur " + col + ": " + e + " = " + x.t + " = " + nb(toB(x.t, b), b) + ", maka tulis " + (x.t - b) + " dan kumpul semula 1 ke lajur " + bp(b, x.p + 1) + ".");
    return bi("Column " + col + ": " + e + " = " + x.t + ", so write " + x.t + ".", "Lajur " + col + ": " + e + " = " + x.t + ", maka tulis " + x.t + ".");
  }
  /* subtraction column by column (C > D): the difference, the value each column holds when it is subtracted, one step per column */
  function subCols(C, D, b) {
    var L = C.length, cur = [], st = [], res = [], p, k;
    for (p = 0; p < L; p++) cur[p] = dg(C, p);
    for (p = 0; p < L; p++) {
      var x = cur[p], y = p < D.length ? dg(D, p) : -1, o = { p: p, x: x, y: y, changed: x !== dg(C, p) };
      if (y > x) {
        var j = p + 1; while (j < L - 1 && cur[j] === 0) j++;
        o.j = j; o.from = cur[j]; cur[j] -= 1; o.to = cur[j]; o.zeros = [];
        for (k = p + 1; k < j; k++) { o.zeros.push(k); cur[k] = b - 1; }
        cur[p] = x + b;
      }
      o.v = cur[p]; o.out = cur[p] - Math.max(y, 0); res[p] = o.out; st.push(o);
    }
    for (p = L - 1; p > 0 && res[p] === 0; p--) st[p].front = true;
    var s = ""; for (p = L - 1; p >= 0; p--) s += res[p];
    return { diff: s.replace(/^0+(?=\d)/, ""), used: st.map(function (o) { return o.v; }), steps: st };
  }
  function subTable(C, D, sb, b) {
    var L = C.length, top = [], row = [];
    for (var p = L - 1; p >= 0; p--) { var ch = sb.used[p] !== dg(C, p); top.push(ch ? String(sb.used[p]) : ""); row.push(ch ? "<s>" + dg(C, p) + "</s>" : String(dg(C, p))); }
    return cform([{ top: true, cells: top }, { cells: row }, { sign: "−", cells: D.split("") }, { ans: true, cells: sb.diff.split("") }], L, b);
  }
  function subLine(o, b) {
    var col = bp(b, o.p), x = o.x, y = o.y, v = o.v, en, ms;
    var pre = o.changed ? ["after regrouping it is " + x + "; ", "selepas dikumpul semula, nilainya " + x + "; "] : ["", ""];
    if (y < 0 && (o.changed || o.front)) {   /* a digit of C with no digit of D below it */
      en = "after regrouping it is " + x + (o.front ? "" : ", so write " + x); ms = "selepas dikumpul semula, nilainya " + x + (o.front ? "" : ", maka tulis " + x); }
    else if (y < 0) { en = "nothing to subtract, so write " + x; ms = "tiada yang perlu ditolak, maka tulis " + x; }
    else if (o.j == null) { en = pre[0] + x + " − " + y + " = " + o.out; ms = pre[1] + x + " − " + y + " = " + o.out; }
    else {
      var src = "column " + bp(b, o.j) + " (" + o.from + " becomes " + o.to + ")", srm = "lajur " + bp(b, o.j) + " (" + o.from + " menjadi " + o.to + ")", tail = [x + " + " + b + " = " + v + ", and " + v + " − " + y + " = " + o.out, x + " + " + b + " = " + v + ", dan " + v + " − " + y + " = " + o.out];
      if (!o.zeros.length) { en = pre[0] + x + " is less than " + y + ", so regroup 1 from " + src + ": " + tail[0]; ms = pre[1] + x + " kurang daripada " + y + ", maka kumpul semula 1 daripada " + srm + ": " + tail[1]; }
      else {
        var zs = o.zeros.map(function (q) { return bp(b, q); }), many = zs.length > 1;
        en = pre[0] + x + " is less than " + y + ". " + (many ? "Columns " + and(zs, "and") + " hold" : "Column " + zs[0] + " holds") + " 0, so regroup 1 from " + src + ": " + (many ? "each 0 gets " : "the 0 gets ") + b + ", passes 1 on and keeps " + (b - 1) + ". Then " + tail[0];
        ms = pre[1] + x + " kurang daripada " + y + ". Lajur " + and(zs, "dan") + " mempunyai 0, maka kumpul semula 1 daripada " + srm + ": " + (many ? "setiap 0 menerima " : "0 itu menerima ") + b + ", memberi 1 ke kanan dan tinggal " + (b - 1) + ". Kemudian " + tail[1];
      }
    }
    if (o.front) { en += ". A 0 at the front of the answer is not written"; ms += ". Sifar di hadapan jawapan tidak ditulis"; }
    return bi("Column " + col + ": " + en + ".", "Lajur " + col + ": " + ms + ".");
  }

  /* ---- answer fields: every one is exact (the flags are explained at the top of the file) ---- */
  function ext(f, o) { if (o) Object.keys(o).forEach(function (k) { f[k] = o[k]; }); return f; }
  /* a whole number in base ten with no base in its label: a place value, a digit value, k or n */
  function fld(id, label, fn, o) { return ext({ id: id, label: label, fn: fn, atol: 0, rtol: 0, int: true }, o); }
  /* a field that holds a numeral: the pupil types its digits; the key is the digits read as a base-ten integer */
  function nfld(id, label, digits, base, o) {
    return ext({ id: id, atol: 0, rtol: 0, base: base,
      label: function (P) { var l = typeof label === "function" ? label(P) : label, b = base(P); return [l[0] + ", in base " + b, l[1] + ", dalam asas " + b]; },
      fn: function (P) { return Number(digits(P)); },
      show: function (P) { return nb(digits(P), base(P)); } }, o);
  }
  var INT = { int: true };   /* on a numeral field: a value in base ten, which may be typed in groups of three digits */
  function TEN() { return 10; }
  function BASE(P) { return P.b; }
  var S = {};

  /* ---- B1 · the place value and the digit value of one digit, and the value of the number (SP 2.1.1) ---- */
  function under(P) { var i = P.s.length - 1 - P.u; return P.s.slice(0, i) + "<u>" + P.s.charAt(i) + "</u>" + P.s.slice(i + 1); }
  /* the underline is only seen: a screen reader hears which digit it marks, counted from the left so that the words
     do not give its place value away (the hints count from the right, as the place values do) */
  function underSaid(P) { var i = P.s.length - 1 - P.u, d = P.s.charAt(i);
    return ['<span class="vh"> (the underlined digit is the ' + ORD[i][0] + " digit from the left, which is " + d + ")</span>",
      '<span class="vh"> (digit yang bergaris ialah digit ' + ORD[i][1] + " dari kiri, iaitu " + d + ")</span>"]; }
  S.b1 = {
    sp: "2.1.1", tp: 2, marks: 3, title: ["Place value and digit value", "Nilai tempat dan nilai digit"],
    gen: function (r) {
      var b = K.ri(r, 2, 9), len = b === 2 ? K.ri(r, 4, 7) : b <= 6 ? K.ri(r, 3, 5) : K.ri(r, 3, 4), s, c = [];
      do { s = numeral(r, b, len); } while (round(s));   /* 3000₆: the digit value would be the value of the number */
      for (var p = 1; p < len; p++) if (dg(s, p) > 1) c.push(p);
      if (!c.length) for (p = 1; p < len; p++) if (dg(s, p)) c.push(p);   /* a 1 only when there is no other digit (always in base two) */
      return { b: b, s: s, u: K.pick(r, c) };   /* u: the place of the underlined digit, never the units, never a 0; a digit
        of 2 or more where there is one, so that its digit value is not its place value, which hint 2 gives */
    },
    text: function (P) {
      var x = mth(nb(under(P), P.b)), w = underSaid(P);
      return bi("For the number " + x + w[0] + ", state the place value and the digit value of the underlined digit. Then find the value of the number in base ten.",
        "Bagi nombor " + x + w[1] + ", nyatakan nilai tempat dan nilai digit bagi digit yang bergaris. Kemudian, hitung nilai nombor itu dalam asas sepuluh.");
    },
    fields: [
      fld("pv", ["place value", "nilai tempat"], function (P) { return pow(P.b, P.u); }, { pow: true }),
      fld("dv", ["digit value", "nilai digit"], function (P) { return dg(P.s, P.u) * pow(P.b, P.u); }),
      nfld("val", ["value of the number", "nilai nombor itu"], function (P) { return String(fromB(P.s, P.b)); }, TEN, INT)
    ],
    hints: [
      function (P) { return bi("The place values in base " + EN[P.b] + " are powers of " + P.b + ". From the right: " + mth(bp(P.b, 0) + " = 1") + ", then " + mth(bp(P.b, 1)) + ", " + mth(bp(P.b, 2)) + " and so on.",
        "Nilai tempat dalam asas " + MS[P.b] + " ialah kuasa " + P.b + ". Dari kanan: " + mth(bp(P.b, 0) + " = 1") + ", kemudian " + mth(bp(P.b, 1)) + ", " + mth(bp(P.b, 2)) + " dan seterusnya."); },
      /* the place value in both forms, the power and its value, so that a pupil may type either (pow: true) */
      function (P) { var d = dg(P.s, P.u), pv = mth(bp(P.b, P.u) + " = " + pow(P.b, P.u));
        return bi("The underlined " + d + " is the " + ORD[P.u][0] + " digit from the right, so its place value is " + pv + ". Its digit value is " + d + " × its place value.",
          "Digit " + d + " yang bergaris ialah digit " + ORD[P.u][1] + " dari kanan, maka nilai tempatnya ialah " + pv + ". Nilai digitnya ialah " + d + " × nilai tempatnya."); },
      function (P) { return bi("The value of the number is the sum of the digit values of all its digits:", "Nilai nombor itu ialah hasil tambah nilai digit bagi semua digitnya:") + eqn(expd(P.s, P.b)); }
    ],
    solution: function (P) {
      var b = P.b, s = P.s, d = dg(s, P.u), pv = pow(b, P.u), V = fromB(s, b), lad = ladder(V, b);
      return SOLH + p_(bi("The place values in base " + EN[b] + ", from the right, are powers of " + b + ":", "Nilai tempat dalam asas " + MS[b] + ", dari kanan, ialah kuasa " + b + ":")) +
        tbl([[bi("power", "kuasa")].concat(each(s, function (x, p) { return bp(b, p); })),
          [bi("place value", "nilai tempat")].concat(each(s, function (x, p) { return String(pow(b, p)); })),
          [bi("digit", "digit")].concat(each(s, function (x, p) { return p === P.u ? "<u>" + x + "</u>" : String(x); })),
          [bi("digit value", "nilai digit")].concat(each(s, function (x, p) { return String(x * pow(b, p)); }))]) +
        p_(bi("The underlined digit " + d + " is in the " + mth(bp(b, P.u)) + " place, so its place value is " + mth(bp(b, P.u) + " = " + pv) + " and its digit value is " + mth(d + " × " + pv + " = " + d * pv) + ".",
          "Digit " + d + " yang bergaris berada di tempat " + mth(bp(b, P.u)) + ", maka nilai tempatnya ialah " + mth(bp(b, P.u) + " = " + pv) + " dan nilai digitnya ialah " + mth(d + " × " + pv + " = " + d * pv) + ".")) +
        p_(bi("The value of the number is the sum of the digit values:", "Nilai nombor itu ialah hasil tambah nilai digit:") + tenLines(s, b)) +
        p_(bi("Check: convert " + V + " back to base " + EN[b] + " by repeated division.", "Semak: tukarkan " + V + " kembali kepada asas " + MS[b] + " dengan pembahagian berulang.")) + lad.h +
        p_(UP + nm(lad.s, b) + OK);
    }
  };

  /* ---- B2 · from a sum of digit × place value to a numeral: a missing place value is a 0 (SP 2.1.1) ---- */
  function term(d, p, b) { var x = p === 1 ? String(b) : bp(b, p); return p === 0 ? String(d) : d === 1 ? x : d + " × " + x; }   /* as the SPM paper writes it */
  function b2expr(P) { return P.ord.map(function (p) { return term(dg(P.s, p), p, P.b); }).join(" + "); }
  S.b2 = {
    sp: "2.1.1", tp: 3, marks: 3, title: ["From place values to a numeral", "Daripada nilai tempat kepada angka"],
    gen: function (r) {
      var b = K.ri(r, 2, 9), H = b === 2 ? K.ri(r, 3, 4) : b <= 6 ? K.ri(r, 2, 4) : K.ri(r, 2, 3), s;
      do { s = numeral(r, b, H + 1); } while (s.slice(1).indexOf("0") < 0 || !/[1-9]/.test(s.slice(1)));   /* a missing power, and not a single term */
      var pw = []; for (var p = H; p >= 0; p--) if (dg(s, p)) pw.push(p);
      var ord = pw;
      if (K.ri(r, 0, 2) === 0) { ord = K.shuffle(r, pw); if (ord.join() === pw.join()) ord = ord.slice(1).concat([ord[0]]); }   /* sometimes not in order */
      return { b: b, s: s, ord: ord };
    },
    text: function (P) {
      var e = mth(b2expr(P));
      return bi("Express " + e + " as a number in base " + EN[P.b] + ". Then find its value in base ten.",
        "Ungkapkan " + e + " sebagai nombor dalam asas " + MS[P.b] + ". Kemudian, hitung nilainya dalam asas sepuluh.");
    },
    fields: [
      nfld("num", ["the number", "nombor itu"], function (P) { return P.s; }, BASE),
      nfld("val", ["its value", "nilainya"], function (P) { return String(fromB(P.s, P.b)); }, TEN, INT)
    ],
    hints: [
      function (P) { var H = P.s.length - 1, all = []; for (var p = H; p >= 0; p--) all.push(mth(bp(P.b, p)));
        return bi("Each term is a digit × a place value of base " + EN[P.b] + ". The highest place value here is " + mth(bp(P.b, H)) + ", so the number has one digit for each of " + and(all, "and") + ".",
          "Setiap sebutan ialah satu digit × nilai tempat dalam asas " + MS[P.b] + ". Nilai tempat yang tertinggi di sini ialah " + mth(bp(P.b, H)) + ", maka nombor itu mempunyai satu digit bagi setiap " + and(all, "dan") + "."); },
      function (P) { var b = P.b, one = P.ord.filter(function (p) { return p > 0 && dg(P.s, p) === 1; })[0], inOrder = P.ord.join() === P.ord.slice().sort(function (x, y) { return y - x; }).join();
        var x = one == null ? "" : mth(term(1, one, b));
        return bi("A place value that is missing from the expression has the digit 0: do not leave it out." + (one == null ? "" : " A term with no digit in front, such as " + x + ", means " + mth("1 × " + bp(b, one)) + ".") + (inOrder ? "" : " Put the terms in order first, from the highest power down."),
          "Nilai tempat yang tiada dalam ungkapan itu mempunyai digit 0: jangan tinggalkannya." + (one == null ? "" : " Sebutan tanpa digit di hadapannya, seperti " + x + ", bermaksud " + mth("1 × " + bp(b, one)) + ".") + (inOrder ? "" : " Susun sebutan mengikut tertib dahulu, daripada kuasa yang tertinggi.")); },
      function (P) { var H = P.s.length - 1, d = dg(P.s, H), pv = pow(P.b, H), e = mth((d === 1 ? "" : d + " × ") + bp(P.b, H) + " = " + (d === 1 ? "" : d + " × " + pv + " = ") + d * pv);
        return bi("For the value in base ten, work out each term and add. For example, " + e + ".", "Untuk nilai dalam asas sepuluh, hitung setiap sebutan dan tambahkan. Contohnya, " + e + "."); }
    ],
    solution: function (P) {
      var b = P.b, s = P.s, H = s.length - 1, V = fromB(s, b), lad = ladder(V, b), inOrder = P.ord.join() === P.ord.slice().sort(function (x, y) { return y - x; }).join();
      var ds = each(s, function (d) { return d; });
      return SOLH + p_((inOrder ? bi("Write every place value from " + mth(bp(b, H)) + " down to " + mth(bp(b, 0)) + "; a place value that is missing gets the digit 0:",
            "Tulis setiap nilai tempat dari " + mth(bp(b, H)) + " hingga " + mth(bp(b, 0)) + "; nilai tempat yang tiada diberi digit 0:")
          : bi("Put the terms in order, from the highest power down, and write every place value from " + mth(bp(b, H)) + " to " + mth(bp(b, 0)) + "; a place value that is missing gets the digit 0:",
            "Susun sebutan mengikut tertib, daripada kuasa yang tertinggi, dan tulis setiap nilai tempat dari " + mth(bp(b, H)) + " hingga " + mth(bp(b, 0)) + "; nilai tempat yang tiada diberi digit 0:")) +
          eqn(b2expr(P) + " = " + expd(s, b))) +
        p_(bi("The digits, from " + mth(bp(b, H)) + " down to " + mth(bp(b, 0)) + ", are " + and(ds, "and") + ", so the number is " + nm(s, b) + ".",
          "Digit-digitnya, dari " + mth(bp(b, H)) + " hingga " + mth(bp(b, 0)) + ", ialah " + and(ds, "dan") + ", maka nombor itu ialah " + nm(s, b) + ".")) +
        p_(bi("Its value in base ten:", "Nilainya dalam asas sepuluh:") + eqn(nb(s, b) + " = " + pvf(s, b)) + eqn("= " + dvals(s, b) + " = " + nb(V, 10))) +
        p_(bi("Check: divide " + V + " by " + b + " repeatedly.", "Semak: bahagikan " + V + " dengan " + b + " secara berulang.")) + lad.h +
        p_(UP + nm(lad.s, b) + OK);
    }
  };

  /* ---- B3 · base ten to base n by repeated division (SP 2.1.2) ---- */
  S.b3 = {
    sp: "2.1.2", tp: 3, marks: 3, title: ["Base ten to base <i>n</i>", "Asas sepuluh kepada asas <i>n</i>"],
    gen: function (r) {   /* at least 3 digits in base b, and not an answer such as 100₇ */
      var b = K.ri(r, 2, 9), N; do { N = K.ri(r, Math.max(20, b * b), b === 2 ? 255 : 400); } while (round(toB(N, b)));
      return { b: b, N: N };
    },
    text: function (P) { var x = nm(String(P.N), 10); return bi("Convert " + x + " to a number in base " + EN[P.b] + ".", "Tukarkan " + x + " kepada nombor dalam asas " + MS[P.b] + "."); },
    fields: [nfld("num", function (P) { var x = nb(String(P.N), 10); return [x, x]; }, function (P) { return toB(P.N, P.b); }, BASE)],
    hints: [
      function (P) { var q = Math.floor(P.N / P.b), e = mth(P.N + " ÷ " + P.b + " = " + q); return bi("Use repeated division by " + P.b + ". The first step is " + e + ", remainder " + (P.N % P.b) + ".", "Gunakan pembahagian berulang dengan " + P.b + ". Langkah pertama: " + e + ", baki " + (P.N % P.b) + "."); },
      function (P) { return bi("Divide each quotient by " + P.b + " again, until the quotient is 0. Every remainder is less than " + P.b + ".", "Bahagikan setiap hasil bahagi dengan " + P.b + " sekali lagi, sehingga hasil bahagi menjadi 0. Setiap baki kurang daripada " + P.b + "."); },
      function (P) { var L = toB(P.N, P.b).length; return bi("Read the remainders from the bottom up: the last remainder is the first digit. Your answer should have " + L + " digits.", "Baca baki dari bawah ke atas: baki yang terakhir ialah digit pertama. Jawapan anda sepatutnya mempunyai " + L + " digit."); }
    ],
    solution: function (P) {
      var b = P.b, lad = ladder(P.N, b), rev = lad.s.split("").reverse().join("");
      return SOLH + p_(bi("Repeated division by " + b + ":", "Pembahagian berulang dengan " + b + ":")) + lad.h +
        p_(UP + mth(nb(String(P.N), 10) + " = " + nb(lad.s, b)) + ".") +
        p_(bi("Check: convert the answer back to base ten.", "Semak: tukarkan jawapan itu kembali kepada asas sepuluh.") + eqn(tenCheck(lad.s, b) + OK)) +
        (rev !== lad.s && rev.charAt(0) !== "0" ? p_('<span class="slipnote">' + bi("A common slip is to read the remainders from the top down: that gives " + nm(rev, b) + ", which is " + fromB(rev, b) + ", not " + P.N + ".",
          "Kesilapan biasa ialah membaca baki dari atas ke bawah: jawapannya menjadi " + nm(rev, b) + ", iaitu " + fromB(rev, b) + ", bukan " + P.N + ".") + "</span>") : "");
    }
  };

  /* ---- B4 · from base m to base n through base ten (SP 2.1.2); the pairs of B5 are left out ---- */
  var B5PAIRS = ["24", "28", "48", "39"];
  S.b4 = {
    sp: "2.1.2", tp: 3, marks: 3, title: ["Through base ten", "Melalui asas sepuluh"],
    gen: function (r) {
      var m, n, V; do { m = K.ri(r, 2, 9); n = K.ri(r, 2, 9); } while (m === n || B5PAIRS.indexOf(Math.min(m, n) + "" + Math.max(m, n)) >= 0);
      do { V = K.ri(r, Math.max(20, m * m, n * n), 300); } while (round(toB(V, m)) || round(toB(V, n)));   /* at least 3 digits in both bases, neither one such as 200₅ */
      return { m: m, n: n, s: toB(V, m) };
    },
    text: function (P) { var x = nm(P.s, P.m); return bi("Convert " + x + " to a number in base ten. Then convert your answer to a number in base " + EN[P.n] + ".", "Tukarkan " + x + " kepada nombor dalam asas sepuluh. Kemudian, tukarkan jawapan anda kepada nombor dalam asas " + MS[P.n] + "."); },
    fields: [
      nfld("ten", function (P) { var x = nb(P.s, P.m); return [x, x]; }, function (P) { return String(fromB(P.s, P.m)); }, TEN, INT),
      nfld("num", function (P) { var x = nb(P.s, P.m); return [x, x]; }, function (P) { return toB(fromB(P.s, P.m), P.n); }, function (P) { return P.n; })
    ],
    hints: [
      function (P) { var pv = each(P.s, function (d, p) { return pow(P.m, p); }); return bi("First change " + nm(P.s, P.m) + " to base ten: multiply each digit by its place value in base " + EN[P.m] + " (" + and(pv, "and") + ") and add.", "Mula-mula, tukarkan " + nm(P.s, P.m) + " kepada asas sepuluh: darab setiap digit dengan nilai tempatnya dalam asas " + MS[P.m] + " (" + and(pv, "dan") + "), kemudian tambahkan."); },
      function (P) { return bi("Then divide the number in base ten by " + P.n + " again and again, until the quotient is 0, and write down every remainder.", "Kemudian, bahagikan nombor dalam asas sepuluh itu dengan " + P.n + " berulang kali sehingga hasil bahagi menjadi 0, dan catat setiap baki."); },
      function (P) { var L = toB(fromB(P.s, P.m), P.n).length; return bi("Read the remainders from the bottom up. Every digit in base " + EN[P.n] + " is less than " + P.n + ", and your answer should have " + L + " digits.", "Baca baki dari bawah ke atas. Setiap digit dalam asas " + MS[P.n] + " kurang daripada " + P.n + ", dan jawapan anda sepatutnya mempunyai " + L + " digit."); }
    ],
    solution: function (P) {
      var V = fromB(P.s, P.m), lad = ladder(V, P.n);
      return SOLH + p_(bi("Step 1 · base " + EN[P.m] + " to base ten:", "Langkah 1 · asas " + MS[P.m] + " kepada asas sepuluh:") + tenLines(P.s, P.m)) +
        p_(bi("Step 2 · base ten to base " + EN[P.n] + ", by repeated division by " + P.n + ":", "Langkah 2 · asas sepuluh kepada asas " + MS[P.n] + ", melalui pembahagian berulang dengan " + P.n + ":")) + lad.h +
        p_(UP + mth(nb(String(V), 10) + " = " + nb(lad.s, P.n)) + bi(", so ", ", maka ") + mth(nb(P.s, P.m) + " = " + nb(lad.s, P.n)) + ".") +
        p_(bi("Check: convert the answer back to base ten.", "Semak: tukarkan jawapan itu kembali kepada asas sepuluh.") + eqn(tenCheck(lad.s, P.n) + OK));
    }
  };

  /* ---- B5 · base 2 ↔ base 8 in groups of three, base 2 ↔ base 4 in pairs (SP 2.1.2) ---- */
  function groups(s, k) { var pad = (k - s.length % k) % k, t = zeros(pad) + s, g = []; for (var i = 0; i < t.length; i += k) g.push(t.slice(i, i + k)); return { pad: pad, g: g }; }
  function gcells(G) { return G.g.map(function (x, i) { return i === 0 && G.pad ? faint(x.slice(0, G.pad)) + x.slice(G.pad) : x; }); }
  function gsum(g) { var t = []; for (var i = 0; i < g.length; i++) if (g.charAt(i) === "1") t.push(pow(2, g.length - 1 - i)); return t.length ? t.join(" + ") : "0"; }   /* 101 → 4 + 1 */
  function gval(g) { var t = gsum(g); return t.indexOf("+") > 0 ? t + " = " + fromB(g, 2) : t; }                                                                       /* 101 → 4 + 1 = 5 */
  function b5from(P) { return P.v === 0 ? 2 : 8; }
  function b5to(P) { return P.v === 0 ? 8 : 2; }
  function b5lab(P) { var x = nb(P.s, b5from(P)); return [x, x]; }
  S.b5 = {
    sp: "2.1.2", tp: 3, marks: 4, title: ["Base two, four and eight", "Asas dua, empat dan lapan"],
    gen: function (r) {   /* never a numeral such as 40₈ or 100000₂ */
      var s;
      if (K.ri(r, 0, 1) === 0) { do { s = numeral(r, 2, K.pick(r, [6, 7, 7, 8, 8, 9, 10, 10])); } while (round(s)); return { v: 0, s: s }; }   /* a length that is often not a multiple of 3 */
      do { s = numeral(r, 8, K.ri(r, 2, 3)); } while (round(s));
      return { v: 1, s: s };
    },
    text: function (P) { var x = nm(P.s, b5from(P)), t = b5to(P); return bi("Convert " + x + " to a number in base " + EN[t] + " and to a number in base four.", "Tukarkan " + x + " kepada nombor dalam asas " + MS[t] + " dan kepada nombor dalam asas empat."); },
    fields: [
      nfld("n1", b5lab, function (P) { return toB(fromB(P.s, b5from(P)), b5to(P)); }, b5to),
      nfld("n2", b5lab, function (P) { return toB(fromB(P.s, b5from(P)), 4); }, function () { return 4; })
    ],
    hints: [
      function (P) { var x = nm(P.s, b5from(P)); return P.v === 0 ? bi("8 = 2<sup>3</sup>, so one digit in base eight stands for three digits in base two. Group the digits of " + x + " in threes, starting from the right.", "8 = 2<sup>3</sup>, maka satu digit dalam asas lapan mewakili tiga digit dalam asas dua. Kumpulkan <span style='white-space:nowrap'>tiga-tiga</span> digit bagi " + x + ", bermula dari kanan.")
        : bi("8 = 2<sup>3</sup>: write each digit of " + x + " as three digits in base two, with the place values 4, 2 and 1.", "8 = 2<sup>3</sup>: tulis setiap digit bagi " + x + " sebagai tiga digit dalam asas dua, dengan nilai tempat 4, 2 dan 1."); },
      function (P) { if (P.v === 1) return bi("Keep three digits in every group, zeros included: for example, 1 is written 001 and 2 is written 010. Only the zeros at the very front of the whole number may be dropped.", "Kekalkan tiga digit dalam setiap kumpulan, termasuk sifar: contohnya, 1 ditulis 001 dan 2 ditulis 010. Hanya sifar di bahagian paling hadapan nombor itu boleh digugurkan.");
        var G = groups(P.s, 3), k = 3 - G.pad;
        return G.pad ? bi("The group on the left has only " + k + " digit" + (k > 1 ? "s" : "") + ": write it with zeros in front, as " + G.g[0] + ". In every group of three the place values are 4, 2 and 1.", "Kumpulan paling kiri hanya ada " + k + " digit: tambahkan sifar di hadapannya supaya menjadi " + G.g[0] + ". Dalam setiap kumpulan tiga digit, nilai tempatnya ialah 4, 2 dan 1.")
          : bi("Here every group has three digits. In every group of three the place values are 4, 2 and 1.", "Di sini setiap kumpulan ada tiga digit. Dalam setiap kumpulan tiga digit, nilai tempatnya ialah 4, 2 dan 1."); },
      function (P) { var pad = toB(fromB(P.s, b5from(P)), 2).length % 2 === 1;   /* the pair on the left has one digit */
        return bi("For base four, 4 = 2<sup>2</sup>: group the digits in base two in pairs from the right" + (pad ? ", with a 0 in front of the pair on the left" : "") + ". In every pair the place values are 2 and 1.",
          "Untuk asas empat, 4 = 2<sup>2</sup>: kumpulkan <span style='white-space:nowrap'>dua-dua</span> digit dalam asas dua dari kanan" + (pad ? ", dengan 0 di hadapan pasangan paling kiri" : "") + ". Dalam setiap pasangan, nilai tempatnya ialah 2 dan 1."); }
    ],
    solution: function (P) {
      var s = P.s, V = fromB(s, b5from(P)), bin = toB(V, 2), G2 = groups(bin, 2), q = G2.g.map(function (g) { return fromB(g, 2); }).join("").replace(/^0+(?=\d)/, ""), h = SOLH, x = nm(s, b5from(P));
      var four = p_(bi("Base four · 4 = 2<sup>2</sup>, so group the digits in base two in pairs from the right" + (G2.pad ? "; the pair on the left gets a 0 in front (shown faint)" : "") + ":",
          "Asas empat · 4 = 2<sup>2</sup>, maka kumpulkan <span style='white-space:nowrap'>dua-dua</span> digit dalam asas dua dari kanan" + (G2.pad ? "; pasangan paling kiri diberi 0 di hadapan (ditunjukkan pudar)" : "") + ":")) +
        tbl([[bi("pair", "pasangan")].concat(gcells(G2)), [bi("base four", "asas empat")].concat(G2.g.map(gval))]) +
        p_(bi("So ", "Maka ") + x + " = " + nm(q, 4) + ".");
      if (P.v === 0) {
        var G3 = groups(s, 3), o = G3.g.map(function (g) { return fromB(g, 2); }).join("").replace(/^0+(?=\d)/, "");
        h += p_(bi("Base eight · 8 = 2<sup>3</sup>, so group the digits in threes from the right" + (G3.pad ? "; the group on the left gets zeros in front (shown faint)" : "") + ":",
            "Asas lapan · 8 = 2<sup>3</sup>, maka kumpulkan <span style='white-space:nowrap'>tiga-tiga</span> digit dari kanan" + (G3.pad ? "; kumpulan paling kiri diberi sifar di hadapan (ditunjukkan pudar)" : "") + ":")) +
          tbl([[bi("group", "kumpulan")].concat(gcells(G3)), [bi("base eight", "asas lapan")].concat(G3.g.map(gval))]) +
          p_(bi("So ", "Maka ") + x + " = " + nm(o, 8) + ".") + four +
          p_(bi("Check through base ten:", "Semak melalui asas sepuluh:") + eqn(tenTerms(s, 2)) + eqn(tenTerms(o, 8)) + eqn(tenTerms(q, 4) + OK));
        return h;
      }
      var trip = s.split("").map(function (d, i) { var t = toB(+d, 2), z = zeros(3 - t.length); return i === 0 ? faint(z) + t : z + t; }), joined = s.split("").map(function (d) { var t = toB(+d, 2); return zeros(3 - t.length) + t; }).join("").replace(/^0+(?=\d)/, "");
      return h + p_(bi("Base two · 8 = 2<sup>3</sup>, so write each digit of " + x + " as three digits in base two, with the place values 4, 2 and 1:", "Asas dua · 8 = 2<sup>3</sup>, maka tulis setiap digit bagi " + x + " sebagai tiga digit dalam asas dua, dengan nilai tempat 4, 2 dan 1:")) +
        tbl([[bi("base eight", "asas lapan")].concat(s.split(""))].concat(/[3567]/.test(s) ? [[bi("as 4,&nbsp;2,&nbsp;1", "sebagai 4,&nbsp;2,&nbsp;1")].concat(s.split("").map(function (d) { var t = toB(+d, 2); return gsum(zeros(3 - t.length) + t); }))] : [],   /* the split only where a digit needs two or three place values; a
            narrow screen breaks its heading after "as", never inside the list 4, 2, 1 */
          [[bi("base two", "asas dua")].concat(trip)])) +
        p_((+s.charAt(0) < 4 ? bi("Put the groups side by side and drop the zeros at the front: ", "Gabungkan kumpulan-kumpulan itu dan gugurkan sifar di hadapan: ")   /* 1, 2 and 3 are 001, 010 and 011 */
          : bi("Put the groups side by side: ", "Gabungkan kumpulan-kumpulan itu: ")) + x + " = " + nm(joined, 2) + ".") + four +
        p_(bi("Check through base ten:", "Semak melalui asas sepuluh:") + eqn(tenTerms(s, 8)) + eqn(tenTerms(joined, 2)) + eqn(tenTerms(q, 4) + OK));
    }
  };

  /* ---- B6 · addition and subtraction in base b, both with regrouping (SP 2.1.3) ---- */
  function regroupsAdd(A, B, b) { for (var p = 0; p < Math.max(A.length, B.length); p++) if (dg(A, p) + dg(B, p) >= b) return true; return false; }
  function regroupsSub(C, D) { for (var p = 0; p < D.length; p++) if (dg(C, p) < dg(D, p)) return true; return false; }
  function b6sum(P) { return nb(P.A, P.b) + " + " + nb(P.B, P.b); }
  function b6dif(P) { return nb(P.C, P.b) + " − " + nb(P.D, P.b); }
  /* the first column of A + B that regroups (no 1 comes into it, as the columns on its right do not regroup), and the
     first column of C − D whose top digit is less than the one below it (nothing has been taken from it yet) */
  function b6addCol(P) { var w = Math.max(P.A.length, P.B.length), p = 0; while (p < w && dg(P.A, p) + dg(P.B, p) < P.b) p++; return p; }
  function b6subCol(P) { var p = 0; while (p < P.D.length && dg(P.C, p) >= dg(P.D, p)) p++; return p; }
  /* the numbers of two digits or more that the hints print (column totals, 10 in base b, the values in base ten) */
  function b6shown(P) {
    var b = P.b, p = b6addCol(P), q = b6subCol(P), t = dg(P.A, p) + dg(P.B, p), a = fromB(P.A, b), c = fromB(P.B, b), e = fromB(P.C, b), f = fromB(P.D, b);
    return [b, 10, t, toB(t, b), dg(P.C, q) + b - dg(P.D, q), a, c, e, f, a + c, e - f].map(String);
  }
  S.b6 = {
    sp: "2.1.3", tp: 3, marks: 4, title: ["Add and subtract", "Tambah dan tolak"],
    gen: function (r) {
      var b = K.ri(r, 2, 9), lo = b === 2 ? 4 : 3, hi = b === 2 ? 6 : 4, A, B, C, D, e;
      do { A = numeral(r, b, K.ri(r, lo, hi)); B = numeral(r, b, K.ri(r, lo, hi)); } while (!regroupsAdd(A, B, b) || A === B);
      var sum = toB(fromB(A, b) + fromB(B, b), b), P;
      /* neither answer is one of the four numbers of the question or a number that a hint prints, and the two answers
         differ: a pupil must not be shown an answer, nor think that a slip gave the same number twice */
      do { C = numeral(r, b, K.ri(r, lo, hi)); D = numeral(r, b, K.ri(r, lo, hi)); e = fromB(C, b) - fromB(D, b); P = { b: b, A: A, B: B, C: C, D: D }; }
      while (e < b || !regroupsSub(C, D) || [A, B, C, D, sum].concat(b6shown(P)).indexOf(toB(e, b)) >= 0 || [C, D].concat(b6shown(P)).indexOf(sum) >= 0);
      return P;
    },
    text: function (P) {
      var a = mth(b6sum(P)), d = mth(b6dif(P));
      return bi("Calculate " + a + " and " + d + ". Give each answer as a number in base " + EN[P.b] + ".", "Hitung " + a + " dan " + d + ". Berikan setiap jawapan sebagai nombor dalam asas " + MS[P.b] + ".");
    },
    fields: [
      nfld("sum", function (P) { var x = b6sum(P); return [x, x]; }, function (P) { return toB(fromB(P.A, P.b) + fromB(P.B, P.b), P.b); }, BASE),
      nfld("diff", function (P) { var x = b6dif(P); return [x, x]; }, function (P) { return toB(fromB(P.C, P.b) - fromB(P.D, P.b), P.b); }, BASE)
    ],
    hints: [
      function (P) { var b = P.b, w = Math.max(P.A.length, P.B.length), p = b6addCol(P), ten = nb("10", b);
        var head = ["Use column form, from the right. In base " + EN[b] + " a column total of " + b + " or more is regrouped, because " + mth(b + " = " + ten) + ".",
          "Gunakan bentuk lazim, dari kanan. Dalam asas " + MS[b] + ", jumlah lajur " + b + " atau lebih dikumpul semula, kerana " + mth(b + " = " + ten) + "."];
        if (p === w) return bi(head[0], head[1]);   /* not reached: gen makes the addition regroup */
        var x = dg(P.A, p), y = dg(P.B, p), t = x + y, e = mth(x + " + " + y + " = " + t + " = " + nb(toB(t, b), b)), col = mth(bp(b, p)), nx = mth(bp(b, p + 1));
        return bi(head[0] + " In the addition the first regrouping is in column " + col + ": " + e + ", so write " + (t - b) + " and regroup 1 to column " + nx + ".",
          head[1] + " Dalam penambahan, pengumpulan semula yang pertama berlaku di lajur " + col + ": " + e + ", maka tulis " + (t - b) + " dan kumpul semula 1 ke lajur " + nx + "."); },
      function (P) { var b = P.b, p = b6subCol(P);
        if (p === P.D.length) return bi("In the subtraction, where a top digit is less than the digit below it, regroup 1 from the column on its left: that 1 is worth " + b + " in this column, not ten.",
          "Dalam penolakan, apabila digit atas kurang daripada digit di bawahnya, kumpul semula 1 daripada lajur di sebelah kirinya: nilai 1 itu ialah " + b + " dalam lajur ini, bukan sepuluh.");   /* not reached: gen makes the subtraction regroup */
        var x = dg(P.C, p), y = dg(P.D, p), col = mth(bp(b, p)), e = mth(x + " + " + b + " − " + y + " = " + (x + b - y));
        var q = p + 1; while (q < P.C.length - 1 && dg(P.C, q) === 0) q++;   /* the column the 1 really comes from, past the 0s on the left */
        var zs = []; for (var j = p + 1; j < q; j++) zs.push(mth(bp(b, j)));
        var en = "", ms = "";
        if (zs.length === 1) { en = " The column on its left holds 0, so that column must first regroup 1 from the column on its own left."; ms = " Lajur di sebelah kirinya mempunyai 0, maka lajur itu perlu mengumpul semula 1 daripada lajur di sebelah kirinya dahulu."; }
        else if (zs.length > 1) {
          en = " Columns " + and(zs, "and") + " on its left hold 0, so first regroup 1 from column " + mth(bp(b, q)) + ": each 0 on the way gets " + b + ", passes 1 on and keeps " + (b - 1) + ".";
          ms = " Lajur " + and(zs, "dan") + " di sebelah kirinya mempunyai 0, maka kumpul semula 1 daripada lajur " + mth(bp(b, q)) + " dahulu: setiap 0 di antaranya menerima " + b + ", memberi 1 ke kanan dan tinggal " + (b - 1) + "."; }
        return bi("In the subtraction the first column that needs regrouping is column " + col + ": " + x + " is less than " + y + ", so regroup 1 from the column on its left. That 1 is worth " + b + " in this column, not ten: " + e + "." + en,
          "Dalam penolakan, lajur pertama yang memerlukan pengumpulan semula ialah lajur " + col + ": " + x + " kurang daripada " + y + ", maka kumpul semula 1 daripada lajur di sebelah kirinya. Nilai 1 itu ialah " + b + " dalam lajur ini, bukan sepuluh: " + e + "." + ms); },
      function (P) { var b = P.b, a = fromB(P.A, b), c = fromB(P.B, b), e = fromB(P.C, b), f = fromB(P.D, b);
        return bi("To check, convert everything to base ten: " + and([nm(P.A, b) + mth(" = " + a), nm(P.B, b) + mth(" = " + c), nm(P.C, b) + mth(" = " + e), nm(P.D, b) + mth(" = " + f)], "and") + ". Your answers must be worth " + mth(a + " + " + c + " = " + (a + c)) + " and " + mth(e + " − " + f + " = " + (e - f)) + ".",
          "Untuk menyemak, tukarkan semuanya kepada asas sepuluh: " + and([nm(P.A, b) + mth(" = " + a), nm(P.B, b) + mth(" = " + c), nm(P.C, b) + mth(" = " + e), nm(P.D, b) + mth(" = " + f)], "dan") + ". Jawapan anda mesti bernilai " + mth(a + " + " + c + " = " + (a + c)) + " dan " + mth(e + " − " + f + " = " + (e - f)) + "."); }
    ],
    solution: function (P) {
      var b = P.b, ad = addCols(P.A, P.B, b), sb = subCols(P.C, P.D, b), a = fromB(P.A, b), c = fromB(P.B, b), e = fromB(P.C, b), f = fromB(P.D, b);
      return SOLH + p_(bi("Addition in column form, from the right; the regrouped 1s are written small above the columns:", "Penambahan dalam bentuk lazim, dari kanan; 1 yang dikumpul semula ditulis kecil di atas lajur:")) +
        addTable(P.A, P.B, ad, b) + ul(ad.steps.map(function (x) { return addLine(x, b); })) +
        p_(bi("So ", "Maka ") + mth(b6sum(P) + " = " + nb(ad.sum, b)) + ".") +
        p_(bi("Subtraction in column form, from the right; the value of a column after regrouping is written small above it:", "Penolakan dalam bentuk lazim, dari kanan; nilai lajur selepas dikumpul semula ditulis kecil di atasnya:")) +
        subTable(P.C, P.D, sb, b) + ul(sb.steps.map(function (x) { return subLine(x, b); })) +
        p_(bi("So ", "Maka ") + mth(b6dif(P) + " = " + nb(sb.diff, b)) + ".") +
        p_(bi("Check through base ten:", "Semak melalui asas sepuluh:") +
          eqn(tenShort(P.A, b) + ", &nbsp; " + tenShort(P.B, b)) + eqn(a + " + " + c + " = " + (a + c) + ", &nbsp; " + tenShort(ad.sum, b) + OK) +
          eqn(tenShort(P.C, b) + ", &nbsp; " + tenShort(P.D, b)) + eqn(e + " − " + f + " = " + (e - f) + ", &nbsp; " + tenShort(sb.diff, b) + OK));
    }
  };

  /* ---- B7 · an unknown digit k, or an unknown base n (SP 2.1.4) ---- */
  var KV = "<i>k</i>", NV = "<i>n</i>";
  function withK(s, p) { var i = s.length - 1 - p; return s.slice(0, i) + KV + s.slice(i + 1); }
  function b7num(P) { return P.v === 1 ? nb(withK(P.s, P.p), P.b) : nb(P.s, NV); }   /* 2k3₅, or 213ₙ */
  function b7V(P) { return fromB(P.s, P.v === 1 ? P.b : P.n); }
  function kexp(P) { return each(P.s, function (d, q) { return tm(q === P.p ? KV : d, bp(P.b, q)); }).join(" + "); }                        /* 2 × 5² + k × 5¹ + 3 × 5⁰ */
  function kval(P) { return each(P.s, function (d, q) { var w = pow(P.b, q); return q === P.p ? (w === 1 ? KV : w + KV) : d * w; }).join(" + "); }   /* 50 + 5k + 3 */
  function npow(q) { return NV + "<sup>" + q + "</sup>"; }
  function nexp(s) { return each(s, function (d, q) { return tm(d, npow(q)); }).join(" + "); }                                             /* 2 × n² + 1 × n¹ + 3 × n⁰ */
  /* the unknown base: a2 n² + a1 n + a0 = V, that is (n − n0)(a2 n + m) = 0 with m = a1 + a2 n0; g is the common factor
     of a2, a1 and V − a0 (it divides m too), taken out before factorising */
  function b7quad(P) { var a2 = dg(P.s, 2), a1 = dg(P.s, 1), a0 = dg(P.s, 0), V = fromB(P.s, P.n);
    return { a2: a2, a1: a1, a0: a0, V: V, m: a1 + a2 * P.n, g: K.gcd(K.gcd(a2, a1), V - a0), big: Math.max(a2, a1, a0) }; }
  S.b7 = {
    sp: "2.1.4", tp: 4, marks: 5, title: ["Unknown digit or base", "Digit atau asas yang tidak diketahui"],
    gen: function (r) {
      if (K.ri(r, 0, 1) === 0) {
        var b = K.ri(r, 3, 9), len = b <= 5 ? K.ri(r, 3, 4) : 3, s = numeral(r, b, len), p = K.ri(r, 0, len - 1), c;
        do { c = K.ri(r, 2, 9); } while (c === b || round(toB(fromB(s, b), c)));   /* not an answer such as 200₃ */
        return { v: 1, b: b, s: s, p: p, c: c };   /* the digit in the place b^p is the unknown k; then V in base c */
      }
      var n = K.ri(r, 4, 9), s2 = "", t;
      while (s2.length < 3) s2 += K.ri(r, 1, n - 1);   /* every digit at least 1, so the equation in n is a true quadratic */
      do { t = numeral(r, n, n <= 6 ? K.ri(r, 3, 4) : 3); } while (t === s2 || round(t) || String(fromB(t, n)) === s2);   /* not 300ₙ, which is only 3n², and its value is not the digits of the numeral given */
      return { v: 2, n: n, s: s2, t: t };
    },
    text: function (P) {
      var x = mth(b7num(P) + " = " + nb(String(b7V(P)), 10)), y = mth(b7num(P));
      if (P.v === 1) return bi("Given that " + x + ", find the value of " + KV + ". Hence, express " + y + " as a number in base " + EN[P.c] + ".", "Diberi bahawa " + x + ", cari nilai " + KV + ". Seterusnya, ungkapkan " + y + " sebagai nombor dalam asas " + MS[P.c] + ".");
      var z = mth(nb(P.t, NV));
      return bi("Given that " + x + ", find the value of " + NV + ". Hence, find the value of " + z + " in base ten.", "Diberi bahawa " + x + ", cari nilai " + NV + ". Seterusnya, hitung nilai " + z + " dalam asas sepuluh.");
    },
    fields: [
      fld("unk", function (P) { return P.v === 1 ? [KV, KV] : [NV, NV]; }, function (P) { return P.v === 1 ? dg(P.s, P.p) : P.n; }),
      nfld("second", function (P) { var x = P.v === 1 ? b7num(P) : nb(P.t, NV); return [x, x]; },
        function (P) { return P.v === 1 ? toB(b7V(P), P.c) : String(fromB(P.t, P.n)); }, function (P) { return P.v === 1 ? P.c : 10; }, INT)
    ],
    hints: [
      function (P) { if (P.v === 1) return bi("Write " + mth(b7num(P)) + " as the sum of its digit values:", "Tulis " + mth(b7num(P)) + " sebagai hasil tambah nilai digitnya:") + eqn(b7num(P) + " = " + kexp(P));
        return bi("The place values of base " + NV + " are " + mth(npow(2)) + ", " + mth(npow(1)) + " and " + mth(npow(0) + " = 1") + ". Write " + mth(b7num(P)) + " as the sum of its digit values and make it equal to " + b7V(P) + ".",
          "Nilai tempat dalam asas " + NV + " ialah " + mth(npow(2)) + ", " + mth(npow(1)) + " dan " + mth(npow(0) + " = 1") + ". Tulis " + mth(b7num(P)) + " sebagai hasil tambah nilai digitnya dan samakan dengan " + b7V(P) + "."); },
      function (P) {
        if (P.v === 1) { var lead = P.p === P.s.length - 1;
          return bi("So " + mth(kval(P) + " = " + b7V(P)) + ". Solve this equation: " + KV + " must be a digit of base " + EN[P.b] + ", a whole number from " + (lead ? 1 : 0) + " to " + (P.b - 1) + (lead ? " (a number never starts with 0)" : "") + ".",
            "Maka " + mth(kval(P) + " = " + b7V(P)) + ". Selesaikan persamaan ini: " + KV + " mestilah satu digit dalam asas " + MS[P.b] + ", iaitu nombor bulat dari " + (lead ? 1 : 0) + " hingga " + (P.b - 1) + (lead ? " (nombor tidak bermula dengan 0)" : "") + "."); }
        var Q = b7quad(P), e = mth(K.poly(Q.a2, Q.a1, Q.a0, "n") + " = " + Q.V);
        return bi("The equation is " + e + ". Subtract " + Q.V + " from both sides" + (Q.g > 1 ? ", divide by the common factor " + Q.g : "") + " and factorise, or try whole numbers for " + NV + ". " + NV + " is a whole number greater than every digit (here greater than " + Q.big + "), so only one root can be the base.",
          "Persamaannya ialah " + e + ". Tolak " + Q.V + " daripada <span style='white-space:nowrap'>kedua-dua</span> belah persamaan" + (Q.g > 1 ? ", bahagikan dengan faktor sepunya " + Q.g : "") + " dan faktorkan, atau cuba nombor bulat bagi " + NV + ". " + NV + " ialah nombor bulat yang lebih besar daripada setiap digit (di sini lebih besar daripada " + Q.big + "), maka hanya satu punca boleh menjadi asas."); },
      function (P) { if (P.v === 1) return bi("For base " + EN[P.c] + ", divide " + b7V(P) + " by " + P.c + " again and again until the quotient is 0, then read the remainders from the bottom up.", "Untuk asas " + MS[P.c] + ", bahagikan " + b7V(P) + " dengan " + P.c + " berulang kali sehingga hasil bahagi menjadi 0, kemudian baca baki dari bawah ke atas.");
        var z = mth(nb(P.t, NV));
        return bi("With your value of " + NV + ", work out " + z + " as the sum of its digit values:", "Dengan nilai " + NV + " anda, hitung " + z + " sebagai hasil tambah nilai digitnya:") + eqn(nexp(P.t)); }
    ],
    solution: function (P) {
      var V = b7V(P);
      if (P.v === 1) {
        var b = P.b, k = dg(P.s, P.p), w = pow(b, P.p), S0 = V - k * w, kw = w === 1 ? KV : w + KV, lad = ladder(V, P.c), lead = P.p === P.s.length - 1;
        return SOLH + p_(bi("Write the number as the sum of its digit values:", "Tulis nombor itu sebagai hasil tambah nilai digitnya:") + eqn(b7num(P) + " = " + kexp(P)) + eqn("= " + kval(P))) +
          p_(bi("So", "Maka") + eqn(kval(P) + " = " + V) + eqn(kw + " = " + V + " − " + S0 + " = " + (V - S0)) + (w === 1 ? "" : eqn(KV + " = " + (V - S0) + " ÷ " + w + " = " + k))) +
          p_(mth(KV + " = " + k) + (lead ? bi(" is less than " + b + " and is not 0, so " + k + " can be the first digit of a number in base " + EN[b] + OK + ".", " kurang daripada " + b + " dan bukan 0, maka " + k + " boleh menjadi digit pertama nombor dalam asas " + MS[b] + OK + ".")
            : bi(" is less than " + b + ", so " + k + " is a digit of base " + EN[b] + OK + ".", " kurang daripada " + b + ", maka " + k + " ialah satu digit dalam asas " + MS[b] + OK + ".")) +
            bi(" The number is " + nm(P.s, b) + ".", " Nombor itu ialah " + nm(P.s, b) + ".")) +
          p_(bi("Base " + EN[P.c] + ": divide " + V + " by " + P.c + " repeatedly.", "Asas " + MS[P.c] + ": bahagikan " + V + " dengan " + P.c + " secara berulang.")) + lad.h +
          p_(UP + mth(nb(String(V), 10) + " = " + nb(lad.s, P.c)) + bi(", so ", ", maka ") + mth(b7num(P) + " = " + nb(lad.s, P.c)) + ".") +
          p_(bi("Check:", "Semak:") + eqn(tenCheck(P.s, b) + OK) + eqn(tenCheck(lad.s, P.c) + OK));
      }
      var s = P.s, Q = b7quad(P), a2 = Q.a2, a1 = Q.a1, a0 = Q.a0, n0 = P.n, big = Q.big, g = Q.g, m = Q.m;
      /* the factorised equation and its roots, after the common factor g is taken out (G16) */
      var fac = eqn(K.factor(1, -n0, "n") + K.factor(a2 / g, m / g, "n") + " = 0") + eqn(NV + " = " + n0 + OR + NV + " = " + K.frac(-m, a2));
      return SOLH + p_(bi("The place values of base " + NV + " are " + mth(npow(2)) + ", " + mth(npow(1)) + " and " + mth(npow(0) + " = 1") + ", so", "Nilai tempat dalam asas " + NV + " ialah " + mth(npow(2)) + ", " + mth(npow(1)) + " dan " + mth(npow(0) + " = 1") + ", maka") +
          eqn(b7num(P) + " = " + nexp(s)) + eqn("= " + K.poly(a2, a1, a0, "n"))) +
        p_(bi("So", "Maka") + eqn(K.poly(a2, a1, a0, "n") + " = " + V) + eqn(K.poly(a2, a1, a0 - V, "n") + " = 0") + (g > 1 ? "" : fac)) +
        (g > 1 ? p_(bi("Divide both sides by " + g + ":", "Bahagikan <span style='white-space:nowrap'>kedua-dua</span> belah persamaan dengan " + g + ":") + eqn(K.poly(a2 / g, a1 / g, (a0 - V) / g, "n") + " = 0") + fac) : "") +
        p_(bi("A base is a whole number greater than each of its digits (here greater than " + big + "), so " + mth(NV + " = " + n0) + OK + ".", "Asas ialah nombor bulat yang lebih besar daripada setiap digitnya (di sini lebih besar daripada " + big + "), maka " + mth(NV + " = " + n0) + OK + ".")) +
        p_(bi("Then, in base " + EN[n0] + ":", "Kemudian, dalam asas " + MS[n0] + ":") + tenLines(P.t, n0)) +
        p_(bi("Check:", "Semak:") + eqn(tenCheck(s, n0) + OK));
    }
  };

  /* ---- B8 · packing in packets, boxes and cartons: a number in base b (SP 2.1.4) ---- */
  var ITEM = [
    { en: ["pencil", "pencils"], ms: "pensel", cw: "batang", who: ["A stationery shop", "Sebuah kedai alat tulis"], it: ["the shop", "kedai itu"], add: ["receives", "menerima"] },
    { en: ["marble", "marbles"], ms: "guli", cw: "biji", who: ["A toy factory", "Sebuah kilang mainan"], it: ["the factory", "kilang itu"], add: ["makes", "menghasilkan"] },
    { en: ["button", "buttons"], ms: "butang", cw: "biji", who: ["A craft shop", "Sebuah kedai kraf"], it: ["the shop", "kedai itu"], add: ["receives", "menerima"] },
    { en: ["sticker", "stickers"], ms: "pelekat", cw: "keping", who: ["A printing shop", "Sebuah kedai cetak"], it: ["the shop", "kedai itu"], add: ["prints", "mencetak"] }
  ];
  /* "2 cartons, 3 boxes, no packets and 4 loose pencils", in both languages */
  function counts(s, I) {
    var en = [["carton", "cartons"], ["box", "boxes"], ["packet", "packets"], ["loose " + I.en[0], "loose " + I.en[1]]], ms = ["karton", "kotak", "paket", I.cw + " " + I.ms + " yang belum dibungkus"], e = [], m = [];
    for (var i = 0; i < 4; i++) { var k = dg(s, 3 - i); e.push(k ? k + " " + en[i][k === 1 ? 0 : 1] : "no " + en[i][1]); m.push(k ? k + " " + ms[i] : "tiada " + (i === 3 ? I.ms + " yang belum dibungkus" : ms[i])); }
    return [and(e, "and"), and(m, "dan")];
  }
  /* the longest run of columns that regroup one after another, in A + B */
  function chainOf(A, B, b) { var c = 0, run = 0, best = 0; for (var p = 0; p < Math.max(A.length, B.length); p++) { c = dg(A, p) + dg(B, p) + c >= b ? 1 : 0; run = c ? run + 1 : 0; if (run > best) best = run; } return best; }
  function b8new(P) { return toB(fromB(P.s, P.b) + P.N2, P.b); }
  S.b8 = {
    sp: "2.1.4", tp: 5, marks: 5, title: ["A packing problem", "Masalah pembungkusan"],
    gen: function (r) {
      var b = K.ri(r, 3, 9), s = String(K.ri(r, 1, b - 2)), chain = K.ri(r, 0, 1), N2, n = 0;   /* at most b − 2 cartons, so that the new total keeps 4 digits */
      while (s.length < 4) s += K.ri(r, 0, b - 1);
      while (round(s)) { s = String(K.ri(r, 1, b - 2)); while (s.length < 4) s += K.ri(r, 0, b - 1); }   /* not 2 cartons and nothing else */
      do { N2 = K.ri(r, b + 1, pow(b, 3)); n++; } while (chain && n < 50 && chainOf(s, toB(N2, b), b) < 2);   /* half of the time a chain of regrouping */
      return { b: b, s: s, N2: N2, it: K.ri(r, 0, ITEM.length - 1) };
    },
    text: function (P) {
      var I = ITEM[P.it], b = P.b, c = counts(P.s, I);
      return bi(I.who[0] + " packs " + I.en[1] + " " + b + " to a packet, " + b + " packets to a box and " + b + " boxes to a carton. It has " + c[0] + ". Express the number of " + I.en[1] + " as a number in base " + EN[b] + ", and find the number of " + I.en[1] + " in base ten. Then " + I.it[0] + " " + I.add[0] + " " + P.N2 + " more " + I.en[1] + " and packs all its " + I.en[1] + " in the same way. Express the new total of " + I.en[1] + " as a number in base " + EN[b] + ".",
        I.who[1] + " membungkus " + I.ms + ": setiap paket berisi " + b + " " + I.cw + " " + I.ms + ", setiap kotak berisi " + b + " paket dan setiap karton berisi " + b + " kotak. " + cap(I.it[1]) + " mempunyai " + c[1] + ". Ungkapkan bilangan " + I.ms + " itu sebagai nombor dalam asas " + MS[b] + ", dan hitung bilangan " + I.ms + " itu dalam asas sepuluh. Kemudian, " + I.it[1] + " " + I.add[1] + " " + P.N2 + " " + I.cw + " " + I.ms + " lagi dan membungkus semua " + I.ms + " itu dengan cara yang sama. Ungkapkan jumlah " + I.ms + " sekarang sebagai nombor dalam asas " + MS[b] + ".");
    },
    fields: [
      nfld("num", function (P) { var I = ITEM[P.it]; return ["number of " + I.en[1], "bilangan " + I.ms]; }, function (P) { return P.s; }, BASE),
      nfld("total", function (P) { var I = ITEM[P.it]; return ["number of " + I.en[1], "bilangan " + I.ms]; }, function (P) { return String(fromB(P.s, P.b)); }, TEN, INT),
      nfld("newnum", function (P) { var I = ITEM[P.it]; return ["new total of " + I.en[1], "jumlah " + I.ms + " sekarang"]; }, b8new, BASE)
    ],
    hints: [
      function (P) { var I = ITEM[P.it], b = P.b;
        return bi("A packet holds " + b + " " + I.en[1] + ", a box " + mth(b + " × " + b + " = " + b * b) + " and a carton " + mth(b + " × " + b + " × " + b + " = " + pow(b, 3)) + ": these are the place values " + mth(bp(b, 1)) + ", " + mth(bp(b, 2)) + " and " + mth(bp(b, 3)) + " of base " + EN[b] + ".",
          "Satu paket berisi " + b + " " + I.cw + " " + I.ms + ", satu kotak berisi " + mth(b + " × " + b + " = " + b * b) + " " + I.cw + " dan satu karton berisi " + mth(b + " × " + b + " × " + b + " = " + pow(b, 3)) + " " + I.cw + ": inilah nilai tempat " + mth(bp(b, 1)) + ", " + mth(bp(b, 2)) + " dan " + mth(bp(b, 3)) + " dalam asas " + MS[b] + "."); },
      function (P) { var I = ITEM[P.it], z = P.s.indexOf("0") >= 0;
        return bi("The digits, from the left, are the numbers of cartons, boxes, packets and loose " + I.en[1] + (z ? "; where there are none, the digit is 0" : "") + ". For the number in base ten, multiply each digit by its place value and add.",
          "Digit-digitnya, dari kiri, ialah bilangan karton, kotak, paket dan " + I.ms + " yang belum dibungkus" + (z ? "; jika tiada, digitnya ialah 0" : "") + ". Untuk bilangan dalam asas sepuluh, darab setiap digit dengan nilai tempatnya dan tambahkan."); },
      function (P) { var b = P.b;
        return bi("Add " + P.N2 + " to the number in base ten, then convert the sum to base " + EN[b] + " by repeated division by " + b + ". Or write " + P.N2 + " in base " + EN[b] + " and add in base " + EN[b] + ".",
          "Tambahkan " + P.N2 + " kepada bilangan dalam asas sepuluh, kemudian tukarkan hasil tambah itu kepada asas " + MS[b] + " melalui pembahagian berulang dengan " + b + ". Atau, tulis " + P.N2 + " dalam asas " + MS[b] + " dan tambah dalam asas " + MS[b] + "."); }
    ],
    solution: function (P) {
      var I = ITEM[P.it], b = P.b, s = P.s, T = fromB(s, b), T2 = T + P.N2, lad = ladder(T2, b), Nb = toB(P.N2, b), ad = addCols(s, Nb, b), c2 = counts(lad.s, I);
      var names = [["cartons", "karton"], ["boxes", "kotak"], ["packets", "paket"], ["loose " + I.en[1], I.ms + " yang belum dibungkus"]], rows = [["", bi("place value", "nilai tempat"), bi("digit", "digit")]];
      for (var i = 0; i < 4; i++) rows.push([bi(names[i][0], names[i][1]), bp(b, 3 - i) + " = " + pow(b, 3 - i), String(dg(s, 3 - i))]);
      return SOLH + p_(bi("The numbers of cartons, boxes, packets and loose " + I.en[1] + " are the digits for the place values " + and([3, 2, 1, 0].map(function (q) { return mth(bp(b, q)); }), "and") + ":",
          "Bilangan karton, kotak, paket dan " + I.ms + " yang belum dibungkus ialah digit bagi nilai tempat " + and([3, 2, 1, 0].map(function (q) { return mth(bp(b, q)); }), "dan") + ":")) +
        tbl(rows, true) +
        p_(bi("So the number of " + I.en[1] + " is " + nm(s, b) + ". In base ten:", "Maka bilangan " + I.ms + " ialah " + nm(s, b) + ". Dalam asas sepuluh:") + eqn(nb(s, b) + " = " + pvf(s, b)) + eqn("= " + dvals(s, b) + " = " + nb(String(T), 10))) +
        p_(bi("With " + P.N2 + " more " + I.en[1] + ": " + mth(T + " + " + P.N2 + " = " + T2) + ". Divide " + T2 + " by " + b + " repeatedly:", "Dengan " + P.N2 + " " + I.cw + " " + I.ms + " lagi: " + mth(T + " + " + P.N2 + " = " + T2) + ". Bahagikan " + T2 + " dengan " + b + " secara berulang:")) + lad.h +
        p_(UP + mth(nb(String(T2), 10) + " = " + nb(lad.s, b)) + bi(", that is " + c2[0] + ".", ", iaitu " + c2[1] + ".")) +
        p_(bi("Check in base " + EN[b] + ": " + mth(P.N2 + " = " + pvf(Nb, b) + " = " + nb(Nb, b)) + ", and in column form:", "Semak dalam asas " + MS[b] + ": " + mth(P.N2 + " = " + pvf(Nb, b) + " = " + nb(Nb, b)) + ", dan dalam bentuk lazim:")) +
        addTable(s, Nb, ad, b) + p_(mth(nb(s, b) + " + " + nb(Nb, b) + " = " + nb(ad.sum, b)) + OK);
    }
  };

  var ORDER = ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8"];
  function register(EX) { ORDER.forEach(function (id) { EX.define(id, S[id]); }); if (EX.ready) EX.ready(); }
  return { version: 1, chapter: "t4b02", order: ORDER, specs: S, register: register };
});
