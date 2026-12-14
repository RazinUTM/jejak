/* SPDX-License-Identifier: MIT
   Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia

   PLACEHOLDER (build stub) of the exercise generators of Form 4 Chapter 2, Number Bases: titles, marks, SP and TP
   only, so that the chapter page builds while the real generators are written. Replaced by the real file. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("./core.js")); else root.JMGEN_T4B02 = factory(root.JMCORE);
})(typeof self !== "undefined" ? self : this, function (K) {
  "use strict";
  var bi = K.bi, S = {};
  var META = [
    ["b1", "2.1.1", 2, 3, "Place value and digit value", "Nilai tempat dan nilai digit"],
    ["b2", "2.1.1", 3, 3, "From place values to a numeral", "Daripada nilai tempat kepada angka"],
    ["b3", "2.1.2", 3, 3, "Base ten to base <i>n</i>", "Asas sepuluh kepada asas <i>n</i>"],
    ["b4", "2.1.2", 3, 3, "Through base ten", "Melalui asas sepuluh"],
    ["b5", "2.1.2", 3, 4, "Base two, four and eight", "Asas dua, empat dan lapan"],
    ["b6", "2.1.3", 3, 4, "Add and subtract", "Tambah dan tolak"],
    ["b7", "2.1.4", 4, 5, "Unknown digit or base", "Digit atau asas yang tidak diketahui"],
    ["b8", "2.1.4", 5, 5, "A packing problem", "Masalah pembungkusan"]
  ];
  META.forEach(function (m) {
    S[m[0]] = { sp: m[1], tp: m[2], marks: m[3], title: [m[4], m[5]],
      gen: function () { return { v: 0 }; },
      text: function () { return bi("Question to come.", "Soalan akan datang."); },
      fields: [{ id: "x", label: ["answer", "jawapan"], fn: function () { return 0; }, atol: 0, rtol: 0 }],
      hints: [function () { return bi("Hint to come.", "Petunjuk akan datang."); }, function () { return bi("Hint to come.", "Petunjuk akan datang."); }],
      solution: function () { return bi("Solution to come.", "Penyelesaian akan datang."); } };
  });
  var ORDER = META.map(function (m) { return m[0]; });
  function register(EX) { ORDER.forEach(function (id) { EX.define(id, S[id]); }); if (EX.ready) EX.ready(); }
  return { version: 0, chapter: "t4b02", order: ORDER, specs: S, register: register };
});
