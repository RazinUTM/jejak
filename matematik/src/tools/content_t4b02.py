# SPDX-License-Identifier: CC-BY-NC-SA-4.0
# Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia
"""Content of Form 4 Chapter 2: Number Bases (KSSM Mathematics, SPM 1449).

Written from the mathematics for this site, in English and in Malay, to the chapter's specification; the scope and
sequence follow the DSKP learning standards. No sentence, worked example, exercise, answer or figure is copied from a
textbook, the DSKP, a commercial workbook or any examination paper. In Malay the mathematical terms are the ones of
the KSSM syllabus (asas, angka, nilai tempat, nilai digit, nilai nombor, pembahagian berulang, mengumpul semula, bentuk
lazim), because pupils answer the SPM paper in that vocabulary. Scope: the bases from 2 to 10 (no letters as digits), whole
numbers only.

Curriculum tags: SK 2.1, SP 2.1.1 to 2.1.4. The wording of each standard below is a paraphrase; the codes and the
wording are to be checked against the official DSKP before release (see DESIGN.md, "Not yet verified").

Notation: a numeral in base b is its digits followed by the base as a subscript (N("2304", 5) -> 2304<sub>5</sub>);
it never has a leading zero, a space, a comma or a point, and its digits are never grouped. Groups shown while
converting between base two and base eight are steps of the method, written with " · " between them.
"""
import re

import sitelib as _s
from sitelib import *

b, n, k = "<i>b</i>", "<i>n</i>", "<i>k</i>"

# heard, not seen: assistive technology reads N("43", 5) as "43 base 5", not as "435" (shared/course.css hides .vh)
VH = '<span class="vh">' + B(" base ", " asas ") + "</span>"


def N(digits, base):
    """A numeral with its base as a subscript: N("2304", 5) -> 2304<sub>5</sub>, with a visually hidden word before
    the base. Never inside an attribute value: a spoken label is written with say()."""
    return f"{digits}<sub>{VH}{base}</sub>"


def NX(digits, base):
    """N() in an Explorer task text, shown both in this page (which hides .vh) and in the Explorer (which hides .sr)."""
    return f'{digits}<sub><span class="vh sr">{B(" base ", " asas ")}</span>{base}</sub>'


def NL(digits, base, lang):
    """N() in a text of one language only (the Part B typing note, the guide), so that no language pair is nested."""
    return f'{digits}<sub><span class="vh">{" base " if lang == "en" else " asas "}</span>{base}</sub>'


# each two-language hidden word of N() and NX(), and its English and Malay forms
NEST = {VH: ('<span class="vh"> base </span>', '<span class="vh"> asas </span>'),
        f'<span class="vh sr">{B(" base ", " asas ")}</span>': ('<span class="vh sr"> base </span>', '<span class="vh sr"> asas </span>')}
_TAG = re.compile(r"<(/?)([A-Za-z][A-Za-z0-9]*)([^>]*)>")
_VOID = {"area", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}


def one(h, lang, nest=None):
    """h, a text of one language, with the hidden word of each numeral in that language alone."""
    for k_, v in (nest or NEST).items():
        h = h.replace(k_, v[lang == "ms"])
    return h


def delang(h, nest=None):
    """h with the hidden word of each numeral in the language of the span around it, so that no pair of language
    spans sits inside another: shared/course.js takes the first .en or .ms of a heading or of a task as its text.
    A numeral outside both languages (a table cell) keeps both words, which the page's language rules sort out."""
    nest = nest or NEST
    out, i, stack = [], 0, []
    for m in _TAG.finditer(h):
        if m.start() < i:
            continue
        hit = next((k_ for k_ in nest if h.startswith(k_, m.start())), None)
        lang = next((l for _, l in reversed(stack) if l), None)
        if hit and lang:
            out.append(h[i:m.start()] + nest[hit][lang == "ms"])
            i = m.start() + len(hit)
            continue
        close, name, attrs = m.group(1), m.group(2).lower(), m.group(3)
        if close:
            while stack and stack.pop()[0] != name:
                pass
        elif name not in _VOID and not attrs.rstrip().endswith("/"):
            c_ = re.search(r'class="([^"]*)"', attrs)
            w_ = c_.group(1).split() if c_ else []
            stack.append((name, "en" if "en" in w_ else "ms" if "ms" in w_ else None))
    return "".join(out) + h[i:]


WORD = {2: ("two", "dua"), 3: ("three", "tiga"), 4: ("four", "empat"), 5: ("five", "lima"), 6: ("six", "enam"),
        7: ("seven", "tujuh"), 8: ("eight", "lapan"), 9: ("nine", "sembilan"), 10: ("ten", "sepuluh")}


def say(digits, base):
    """A numeral as it is read aloud, digit by digit and then its base (§1), in plain text for a spoken label:
    say("402", 5) -> ("4 0 2 base five", "4 0 2 asas lima")."""
    d = " ".join(digits)
    return f"{d} base {WORD[base][0]}", f"{d} asas {WORD[base][1]}"


def said(a, op, c, res, base, more=("", "")):
    """The spoken label (EN, MS) of the column form a op c = res, each numeral read digit by digit; more: a sentence
    that follows."""
    x, y, z = say(a, base), say(c, base), say(res, base)
    w = {"+": ("plus", "tambah"), "−": ("minus", "tolak")}[op]
    return (f"{x[0]} {w[0]} {y[0]} equals {z[0]}." + (" " + more[0] if more[0] else ""),
            f"{x[1]} {w[1]} {y[1]} sama dengan {z[1]}." + (" " + more[1] if more[1] else ""))


_HYPH = re.compile(r"[A-Za-z]+(?:-[A-Za-z]+)+")


def tie(h):
    """No line break on a narrow screen inside a hyphenated word (tiga-tiga, twenty-five), between an operator and the
    number after it (2 ×&nbsp;9, =&nbsp;140), after "remainder" or "baki", before ✓, or inside a row of groups of
    digits (101&nbsp;·&nbsp;101). Only the text between tags is touched. Applied once to each leaf text, by the
    helpers below; never to HTML that has already been through it."""
    parts = re.split(r"(<[^>]*>)", h)
    for i in range(0, len(parts), 2):
        t = re.sub(r" ([×+−=÷→]) ", r" \1&nbsp;", parts[i])
        t = re.sub(r"\b(remainder|baki) (\d)", r"\1&nbsp;\2", t)
        t = re.sub(r"(\d) · (\d)", r"\1&nbsp;·&nbsp;\2", t).replace(" ✓", "&nbsp;✓")
        parts[i] = _HYPH.sub(lambda m: f'<span style="white-space:nowrap">{m.group(0)}</span>', t)
    return "".join(parts)


# the sitelib helpers of the text, each leaf text tied (see tie())
def P(en, ms, cls=None):
    return _s.P(tie(en), tie(ms), cls)


def LI(pairs, cls=None):
    return _s.LI([(tie(e), tie(m)) for e, m in pairs], cls)


def OL(pairs, cls=None):
    return _s.OL([(tie(e), tie(m)) for e, m in pairs], cls)


def DEF(t_en, t_ms, b_en, b_ms):
    return _s.DEF(t_en, t_ms, tie(b_en), tie(b_ms))


def NOTE(t_en, t_ms, b_en, b_ms):
    return _s.NOTE(t_en, t_ms, tie(b_en), tie(b_ms))


def OK(t_en, t_ms, b_en, b_ms):
    return _s.OK(t_en, t_ms, tie(b_en), tie(b_ms))


def KP(pairs):
    return _s.KP([(tie(e), tie(m)) for e, m in pairs])


def QC(qid, q_en, q_ms, options, ans, fb_en, fb_ms):
    return _s.QC(qid, tie(q_en), tie(q_ms), [(o, tie(e), tie(m)) for o, e, m in options], ans, tie(fb_en), tie(fb_ms))


def MCQ(qid, q_en, q_ms, options, ans, fb_en, fb_ms, sp=None):
    return _s.MCQ(qid, tie(q_en), tie(q_ms), [(o, tie(e), tie(m)) for o, e, m in options], ans, tie(fb_en), tie(fb_ms), sp)


def SLIP(qid, q_en, q_ms, lines, ans, fb_en, fb_ms, marks=2):
    return _s.SLIP(qid, tie(q_en), tie(q_ms), [(tie(e), tie(m)) for e, m in lines], ans, tie(fb_en), tie(fb_ms), marks)


def GIVEN(given, required):
    return _s.GIVEN((tie(given[0]), tie(given[1])), (tie(required[0]), tie(required[1])))


def XSTEP(i, t_en, t_ms, marks, body):
    return _s.XSTEP(i, tie(t_en), tie(t_ms), marks, body)


def ANS(en, ms):
    return _s.ANS(tie(en), tie(ms))


def CHK(en, ms):
    return _s.CHK(tie(en), tie(ms))


def SCHEME(rows, total):
    return _s.SCHEME([(tie(e), tie(m), mk) for e, m, mk in rows], total)


def FIG(A, name, cap_en, cap_ms):
    return A.fig(name, tie(cap_en), tie(cap_ms))


def bp(p):
    """A power of the base b."""
    return f"{b}<sup>{p}</sup>"


PART = {
    "id": "t4b02", "slug": "t4/bab-02", "form": 4, "ch": 2,
    "title": ("Number Bases", "Asas Nombor"),
    "sub": ("Numbers in the bases from two to ten: the collection process, place value, digit value and number value, converting from one base to another, adding and subtracting in any base, and solving problems.",
            "Nombor dalam asas dari dua hingga sepuluh: proses pengumpulan, nilai tempat, nilai digit dan nilai nombor, penukaran daripada satu asas kepada asas yang lain, penambahan dan penolakan dalam pelbagai asas, dan penyelesaian masalah."),
    "covers": ("One content standard, SK 2.1, with four learning standards (SP 2.1.1 to 2.1.4). The chapter starts from counting objects in groups and ends with problems in which a digit, a base or a total is unknown. It uses the bases from 2 to 10 and whole numbers only.",
               "Satu standard kandungan, SK 2.1, dengan empat standard pembelajaran (SP 2.1.1 hingga 2.1.4). Bab ini bermula dengan membilang objek dalam kumpulan dan berakhir dengan masalah yang melibatkan digit, asas atau jumlah yang tidak diketahui. Bab ini menggunakan asas dari 2 hingga 10 dan nombor bulat sahaja."),
    "minutes": {"n1": 6, "n2": 7, "n3": 7, "n4": 6, "n5": 9, "n6": 8},
    "target_min": 60,
    "lab": {"id": "bases", "file": "../../labs/bases.html", "name": "Number Base Explorer", "name_ms": "Explorer Asas Nombor", "inclass": "group",
            # the Explorer tab's "What to do" ({n}: the number of tasks) and its line for the projector on the Start tab
            "todo": ("Group blocks, convert step by step and work in column form. Say what you expect before each step, then do the {n} tasks. On a phone, open the Explorer in its own tab.",
                     "Kumpulkan blok, tukar asas langkah demi langkah dan kira dalam bentuk lazim. Nyatakan jangkaan anda sebelum setiap langkah, kemudian buat {n} tugasan. Di telefon, buka Explorer dalam tab baharu."),
            "class": ("full screen; type the class’s prediction and press “Predict” before you group the blocks, and ask for the next digit before you press “Next step”.",
                      "skrin penuh; taip ramalan kelas dan tekan “Ramal” sebelum mengumpulkan blok, dan minta kelas menyebut digit seterusnya sebelum anda menekan “Langkah seterusnya”.")},
    "recall_title": ("Recall: place value and indices", "Ingat semula: nilai tempat dan indeks"),
    "eqs": "t4b02", "figs": "t4b02", "gen": "t4b02",
    # the page around the content (src/tools/build_chapter.py): the content standard, the example SP code of the screen
    # guide, how a Part B answer is typed, and the words suggested when a search of the page finds nothing
    "sk": "2.1", "sp_example": "2.1.2",
    "typing": (f"Type a numeral as its digits, with or without its base: 1015 or 1015_6 for {NL('1015', 6, 'en')}. A whole number may be typed with commas between thousands (2,193), and a place value as a number or as a power (36 or 6^2).",
               f"Taip angka sebagai digitnya, dengan atau tanpa asas: 1015 atau 1015_6 bagi {NL('1015', 6, 'ms')}. Nombor bulat boleh ditaip dengan koma antara ribu (2,193), dan nilai tempat boleh ditaip sebagai nombor atau kuasa (36 atau 6^2)."),
    "search_eg": ("base or digit", "asas atau digit"),
}

EQS = {
    "pv": r"\cdots \qquad b^3 \qquad b^2 \qquad b^1 \qquad b^0",
    "dv_en": r"\text{digit value} = \text{digit} \times \text{place value}",
    "dv_ms": r"\text{nilai digit} = \text{digit} \times \text{nilai tempat}",
    "exp": r"\begin{aligned} 2304_5 &= 2 \times 5^3 + 3 \times 5^2 + 0 \times 5^1 + 4 \times 5^0 \\ &= 250 + 75 + 0 + 4 \\ &= 329_{10} \end{aligned}",
    "unk": r"\begin{aligned} 2 \times 5^2 + k \times 5^1 + 3 \times 5^0 &= 73 \\ 50 + 5k + 3 &= 73 \\ 5k &= 20 \\ k &= 4 \end{aligned}",
    "unkn_en": r"\begin{aligned} 2n^2 + n + 3 &= 58 \\ 2n^2 + n - 55 &= 0 \\ (2n + 11)(n - 5) &= 0 \\ n = 5 \quad &\text{or} \quad n = -\tfrac{11}{2} \end{aligned}",
    "unkn_ms": r"\begin{aligned} 2n^2 + n + 3 &= 58 \\ 2n^2 + n - 55 &= 0 \\ (2n + 11)(n - 5) &= 0 \\ n = 5 \quad &\text{atau} \quad n = -\tfrac{11}{2} \end{aligned}",
}

# DSKP map: (code, what it asks for (paraphrased) EN, MS, where it is served (route, label EN, label MS))
DSKP = [
    ("2.1.1", "Represent and explain numbers in various bases in terms of numerals, place values, digit values and number values, based on the collection process.", "Mewakilkan dan menerangkan nombor dalam pelbagai asas dari segi angka, nilai tempat, nilai digit dan nilai nombor berdasarkan proses pengumpulan.", "notes/n1", "Notes §1, §2 · Example 1 · A1, A2, B1, B2", "Nota §1, §2 · Contoh 1 · A1, A2, B1, B2"),
    ("2.1.2", "Convert numbers from one base to another using various methods.", "Menukar nombor daripada satu asas kepada asas yang lain menggunakan pelbagai kaedah.", "notes/n3", "Notes §3, §4 · Example 2 · A3, A4, A6, B3, B4, B5, C1", "Nota §3, §4 · Contoh 2 · A3, A4, A6, B3, B4, B5, C1"),
    ("2.1.3", "Perform calculations involving addition and subtraction of numbers in various bases.", "Melakukan pengiraan yang melibatkan penambahan dan penolakan nombor dalam pelbagai asas.", "notes/n5", "Notes §5 · Example 3 · A5, B6", "Nota §5 · Contoh 3 · A5, B6"),
    ("2.1.4", "Solve problems involving number bases.", "Menyelesaikan masalah yang melibatkan asas nombor.", "notes/n6", "Notes §6 · Example 4 · B7, B8", "Nota §6 · Contoh 4 · B7, B8"),
]

OUTCOMES = [
    (f"explain from the collection process how a number is written in base {b}, and say which digits base {b} uses", f"menerangkan cara nombor ditulis dalam asas {b} berdasarkan proses pengumpulan, dan menyatakan digit yang digunakan dalam asas {b}"),
    ("state the place value and the digit value of a digit, and find the value of a number in base ten", "menyatakan nilai tempat dan nilai digit bagi sesuatu digit, dan mencari nilai nombor dalam asas sepuluh"),
    ("convert a number in base ten to another base, by repeated division or by place values", "menukar nombor dalam asas sepuluh kepada asas lain, dengan pembahagian berulang atau dengan nilai tempat"),
    ("convert a number from one base to another through base ten, and between base two and base eight by grouping the digits", "menukar nombor daripada satu asas kepada asas yang lain melalui asas sepuluh, dan antara asas dua dengan asas lapan dengan mengumpulkan digit"),
    ("add and subtract numbers in the same base in column form, regrouping by the base", "menambah dan menolak nombor dalam asas yang sama dalam bentuk lazim, dengan mengumpul semula mengikut asas"),
    ("solve a problem in which a digit, a base or a total is unknown, and check the answer", "menyelesaikan masalah yang melibatkan digit, asas atau jumlah yang tidak diketahui, dan menyemak jawapannya"),
]

# can-do checklist, each item at a performance level (TP) of the DSKP scale, at the level of the Part B items that
# practise it (B1 TP2, B2 to B6 TP3, B7 TP4, B8 TP5); the wording is this site's own
CANDO = [
    (TP(1) + f"I can say which digits a number in base {b} may use, and read a numeral digit by digit.", TP(1) + f"Saya boleh menyatakan digit yang boleh digunakan oleh nombor dalam asas {b}, dan membaca angka digit demi digit."),
    (TP(2) + "I can state the place value and the digit value of any digit of a numeral, and find the number value.", TP(2) + "Saya boleh menyatakan nilai tempat dan nilai digit bagi mana-mana digit dalam sesuatu angka, dan mencari nilai nombornya."),
    (TP(3) + "I can write a numeral from its place values, convert between base ten and another base and between base two and base eight or four, and add and subtract in the same base.", TP(3) + "Saya boleh menulis angka daripada nilai tempatnya, menukar nombor antara asas sepuluh dengan asas lain dan antara asas dua dengan asas lapan atau empat, dan menambah serta menolak nombor dalam asas yang sama."),
    (TP(4) + "I can solve a routine problem in which a digit or a base is unknown, and check that every digit is less than the base.", TP(4) + "Saya boleh menyelesaikan masalah rutin yang melibatkan digit atau asas yang tidak diketahui, dan menyemak bahawa setiap digit kurang daripada asas."),
    (TP(5) + "I can solve a packing problem with several steps: a numeral, its value in base ten and a new total in the same base.", TP(5) + "Saya boleh menyelesaikan masalah pembungkusan yang melibatkan beberapa langkah: angka, nilainya dalam asas sepuluh dan jumlah baharu dalam asas yang sama."),
    (TP(6) + "I can solve a problem of a new kind, explain why a method works, such as why the remainders are read upward, and find the mistake in a wrong conversion.", TP(6) + "Saya boleh menyelesaikan masalah jenis baharu, menerangkan mengapa sesuatu kaedah memberi jawapan yang betul, contohnya mengapa baki dibaca dari bawah ke atas, dan mencari kesilapan dalam penukaran yang salah."),
]
CANDO = [(tie(one(e, 'en')), tie(one(m, 'ms'))) for e, m in CANDO]

RECALL = [
    QC("r1", "What is the value of the digit 8 in 52&nbsp;806?", "Apakah nilai digit 8 dalam 52&nbsp;806?",
       [("a", "8", "8"), ("b", "100", "100"), ("c", "800", "800")], "c",
       "The 8 is in the hundreds place, so its value is 8 × 100 = 800. This chapter calls 800 the digit value and 100 the place value: 100 is the value of the place, not of the digit in it. 8 is only the digit.",
       "Digit 8 berada di tempat ratus, maka nilainya ialah 8 × 100 = 800. Bab ini menamakan 800 sebagai nilai digit dan 100 sebagai nilai tempat: 100 ialah nilai bagi tempat itu, bukan nilai bagi digit di dalamnya. 8 hanyalah digit itu."),
    QC("r2", "Find the value of 7<sup>0</sup>.", "Cari nilai 7<sup>0</sup>.",
       [("a", "0", "0"), ("b", "1", "1"), ("c", "7", "7")], "b",
       f"Any number other than 0 with the index 0 equals 1: 7<sup>3</sup> ÷ 7<sup>3</sup> is 7<sup>3 − 3</sup> = 7<sup>0</sup>, and it is also 1. So in every base the place furthest to the right, {bp(0)}, is the ones place.",
       f"Sebarang nombor selain 0 dengan indeks 0 bernilai 1: 7<sup>3</sup> ÷ 7<sup>3</sup> ialah 7<sup>3 − 3</sup> = 7<sup>0</sup>, dan nilainya juga 1. Maka dalam setiap asas, tempat yang paling kanan, {bp(0)}, ialah tempat sa."),
]


def EQB(A, key_en, key_ms, label=None):
    """A displayed equation that contains a word: one rendering per language."""
    return A.eq(key_en, label).replace('class="eqrow"', 'class="eqrow en"', 1) + A.eq(key_ms, label).replace('class="eqrow"', 'class="eqrow ms"', 1)


def TBL(head, rows, cls="rco"):
    h = "".join(f"<th>{B(tie(e), tie(m))}</th>" for e, m in head)
    bd = "".join("<tr>" + "".join(f"<td>{tie(c) if isinstance(c, str) else B(tie(c[0]), tie(c[1]))}</td>" for c in r) + "</tr>" for r in rows)
    return f'<div class="tbl"><table class="{cls}"><tr>{h}</tr>{bd}</table></div>'


def CF(rows, base, al_en, al_ms, cap=None):
    """A sum or a difference in column form (bentuk lazim). rows: [(kind, sign, cells)], kind "cy" for the small
    figures above the numbers (the 1s regrouped in an addition, or each column after regrouping in a subtraction),
    "n" for a number, "res" for the answer under the line; cells: one string per column from the left (a string of
    single digits will do), shorter rows padded on the left. The base is written once after each number. In a
    subtraction, each digit of the top number whose column changes is crossed out, with the column's new value as a
    small figure above it, as in the Explorer and in the Part B solutions. The digits alone mean little to a screen
    reader, so the block carries one spoken label (al_en, al_ms, from said()) instead. Styled by the "Chapter 2
    (t4b02)" block at the end of shared/course.css; set here in the typeface and at the size of the column form of the
    figure "carry" (30 px), and centred like it."""
    w = max(len(c) for _, _, c in rows)
    pad = lambda cells: [""] * (w - len(cells)) + [("" if c == " " else c) for c in cells]
    cy = next((pad(c) for kind, _, c in rows if kind == "cy"), None) if any(s == "−" for _, s, _ in rows) else None
    first = next(pad(c) for kind, _, c in rows if kind == "n")
    trs, top = "", True
    for kind, sign, cells in rows:
        cells = pad(cells)
        if kind == "cy" and cy:  # a small figure only above a column that changes
            cells = ["" if c == first[i] else c for i, c in enumerate(cells)]
        if kind == "n" and top and cy:
            cells = [f'<s style="text-decoration-thickness:2px;color:var(--muted)">{c}</s>' if cy[i] not in ("", c) else c for i, c in enumerate(cells)]
        if kind == "n":
            top = False
        cls = "" if kind == "n" else f' class="{kind}"'
        trs += (f'<tr{cls}><td class="op">{sign}</td>' + "".join(f"<td>{c}</td>" for c in cells)
                + f'<td class="bs">{"" if kind == "cy" else f"<sub>{base}</sub>"}</td></tr>')
    caption = f'<p class="cscap" style="margin:-4px auto 14px;text-align:center">{B(tie(cap[0]), tie(cap[1]))}</p>' if cap else ""
    return (f'<div class="tbl" role="img" aria-label="{al_ms}" data-al-en="{al_en}" data-al-ms="{al_ms}">'
            f'<table class="colsum" style="margin:8px auto 12px;font-family:var(--font-ui);font-variant-numeric:tabular-nums;font-size:calc(30px*var(--ts))">{trs}</table></div>{caption}')


# the caption of a subtraction in column form
CF_SUB = ("A digit that changes when regrouping is crossed out; the small figure above it is the value of its column after regrouping.",
          "Digit yang berubah semasa mengumpul semula dicoret; angka kecil di atasnya ialah nilai lajur itu selepas mengumpul semula.")


def with_sp(item, code):
    """SLIP() takes no learning standard: put the tag beside the marks label, where MCQ() puts it."""
    return item.replace("</span><br>", f'</span> <span class="sp">SP {code}</span><br>', 1)


def notes(A):
    n1 = (SP("2.1.1")
          + P("Put 23 marbles on a table and collect them in groups of ten. You get 2 groups of ten and 3 marbles left over, and we write 23. This is base ten, the base we use every day: we count in groups of ten.",
              "Letakkan 23 biji guli di atas meja dan kumpulkannya dalam kumpulan sepuluh. Anda mendapat 2 kumpulan sepuluh dan baki 3 biji, lalu kita menulis 23. Inilah asas sepuluh, iaitu asas yang kita gunakan setiap hari: kita membilang dalam kumpulan sepuluh.")
          + P(f"Now collect the same 23 marbles in groups of five. You get 4 groups of five and 3 left over. In base five this is written {N('43', 5)}: the 4 counts the groups of five and the 3 counts the ones. The small 5 tells you the base.",
              f"Sekarang kumpulkan 23 biji guli yang sama dalam kumpulan lima. Anda mendapat 4 kumpulan lima dan baki 3 biji. Dalam asas lima, nombor ini ditulis {N('43', 5)}: digit 4 membilang kumpulan lima dan digit 3 membilang sa. Nombor kecil 5 itu menunjukkan asasnya.")
          + FIG(A, "collect", f"The same 23 marbles collected in two ways: in groups of ten they give {N('23', 10)}, in groups of five they give {N('43', 5)}.",
                  f"23 biji guli yang sama dikumpulkan dengan dua cara: dalam kumpulan sepuluh hasilnya {N('23', 10)}, dalam kumpulan lima hasilnya {N('43', 5)}.")
          + DEF("Number base and the collection process", "Asas nombor dan proses pengumpulan",
                f"The base of a number is the size of the groups used to count it. In base {b}, objects are collected in groups of {b}; when there are {b} groups, they are collected again into one bigger group, and so on. This way of counting is called the collection process.",
                f"Asas sesuatu nombor ialah saiz kumpulan yang digunakan untuk membilangnya. Dalam asas {b}, objek dikumpulkan dalam kumpulan {b}; apabila terdapat {b} kumpulan, kumpulan itu dikumpulkan sekali lagi menjadi satu kumpulan yang lebih besar, dan seterusnya. Cara membilang ini dinamakan proses pengumpulan.")
          + H3(f"The digits of base {b}", f"Digit dalam asas {b}")
          + P(f"Base {b} uses exactly {b} digits: 0, 1, 2, …, {b} − 1. Base five uses 0, 1, 2, 3 and 4; base two uses only 0 and 1.",
              f"Asas {b} menggunakan tepat {b} digit: 0, 1, 2, …, {b} − 1. Asas lima menggunakan 0, 1, 2, 3 dan 4; asas dua hanya menggunakan 0 dan 1.")
          + SB(P("Why is there no digit 5 in base five? Because five ones never stay in the ones place: as soon as there are five, they are collected into one group of five, and that group belongs in the next place. So a place holds at most 4, one less than the base.",
                 "Mengapakah tiada digit 5 dalam asas lima? Hal ini kerana lima sa tidak pernah kekal di tempat sa: sebaik sahaja cukup lima, kelima-limanya dikumpulkan menjadi satu kumpulan lima, dan kumpulan itu diletakkan di tempat seterusnya. Maka satu tempat hanya boleh mempunyai paling banyak 4, iaitu satu kurang daripada asas."))
          + P(f"Five itself is written {N('10', 5)}, “one zero base five”: one group of five and no ones. In every base {b}, {N('10', b)}&nbsp;=&nbsp;{b}.",
              f"Lima sendiri ditulis sebagai {N('10', 5)}, “satu sifar asas lima”: satu kumpulan lima dan tiada sa. Dalam setiap asas {b}, {N('10', b)}&nbsp;=&nbsp;{b}.")
          + OK("With numbers: 23 in base three", "Contoh dengan nombor: 23 dalam asas tiga",
               f"Collect 23 marbles in threes: 7 groups of three and 2 left over. A place in base three holds at most 2, so collect the 7 groups in threes as well: 2 groups of nine, and 1 group of three left over. So 23 is 2 nines, 1 three and 2 ones: {N('212', 3)}.",
               f"Kumpulkan 23 biji guli tiga-tiga: 7 kumpulan tiga dan baki 2 biji. Satu tempat dalam asas tiga hanya boleh mempunyai paling banyak 2, maka kumpulkan 7 kumpulan itu tiga-tiga juga: 2 kumpulan sembilan, dan baki 1 kumpulan tiga. Maka 23 ialah 2 sembilan, 1 tiga dan 2 sa: {N('212', 3)}.")
          + TBL([("Base", "Asas"), ("Digits", "Digit"), ("23 in this base", "23 dalam asas ini")],
                [("2", "0, 1", N("10111", 2)), ("3", "0, 1, 2", N("212", 3)), ("5", ("from 0 to 4", "dari 0 hingga 4"), N("43", 5)),
                 ("8", ("from 0 to 7", "dari 0 hingga 7"), N("27", 8)), ("10", ("from 0 to 9", "dari 0 hingga 9"), N("23", 10))])
          + P("A smaller base never needs fewer digits, and often needs more: 23 takes five digits in base two but only two in base five, base eight and base ten.",
              "Asas yang lebih kecil tidak pernah memerlukan digit yang lebih sedikit, malah sering memerlukan lebih banyak: 23 memerlukan lima digit dalam asas dua, tetapi hanya dua digit dalam asas lima, asas lapan dan asas sepuluh.")
          + H3("Reading a numeral", "Membaca angka")
          + P(f"A numeral in another base is read digit by digit, then its base: {N('43', 5)} is “four three base five”. It is not “forty-three”: forty-three means 4 tens and 3 ones, which is a different number.",
              f"Angka dalam asas lain dibaca digit demi digit, diikuti asasnya: {N('43', 5)} dibaca “empat tiga asas lima”. Angka itu tidak dibaca “empat puluh tiga”: empat puluh tiga bermaksud 4 puluh dan 3 sa, iaitu nombor yang berlainan.")
          + P(f"When numbers in several bases appear together, a number in base ten carries its base too: {N('23', 10)}.",
              f"Apabila nombor dalam beberapa asas ditulis bersama, nombor dalam asas sepuluh juga ditulis dengan asasnya: {N('23', 10)}.")
          + SB(P(f"<b>Base two in a computer.</b> A computer stores numbers with tiny switches, and a switch has only two states: off or on. Two states give two digits, 0 and 1, so a computer works in base two. The 23 above is stored as {N('10111', 2)}.",
                 f"<b>Asas dua dalam komputer.</b> Komputer menyimpan nombor dengan suis yang sangat kecil, dan setiap suis hanya mempunyai dua keadaan: mati atau hidup. Dua keadaan memberi dua digit, 0 dan 1, maka komputer menggunakan asas dua. Nombor 23 di atas disimpan sebagai {N('10111', 2)}."))
          + QC("q1", "Which of these is NOT a number in base 5?", "Yang manakah BUKAN nombor dalam asas 5?",
               [("a", N("4031", 5), N("4031", 5)), ("b", N("2150", 5), N("2150", 5)), ("c", N("1004", 5), N("1004", 5))], "b",
               f"{N('2150', 5)} contains the digit 5, but base five has only the digits from 0 to 4: five ones would already be one group of five in the next place. {N('4031', 5)} and {N('1004', 5)} use allowed digits only, and a 0 inside a numeral is allowed.",
               f"{N('2150', 5)} mengandungi digit 5, sedangkan asas lima hanya mempunyai digit dari 0 hingga 4: lima sa sudah menjadi satu kumpulan lima di tempat seterusnya. {N('4031', 5)} dan {N('1004', 5)} hanya menggunakan digit yang dibenarkan, dan digit 0 di dalam angka dibenarkan.")
          + TRY("group")
          + KP([(f"In base {b}, objects are collected in groups of {b}; a full group moves one place to the left.", f"Dalam asas {b}, objek dikumpulkan dalam kumpulan {b}; kumpulan yang penuh beralih satu tempat ke kiri."),
                (f"Base {b} uses the {b} digits from 0 to {b} − 1, never the digit {b} itself: {b} is written {N('10', b)}.", f"Asas {b} menggunakan {b} digit, iaitu dari 0 hingga {b} − 1; digit {b} sendiri tidak pernah digunakan: {b} ditulis sebagai {N('10', b)}."),
                (f"Read digit by digit: {N('43', 5)} is “four three base five”.", f"Baca digit demi digit: {N('43', 5)} dibaca “empat tiga asas lima”.")]))

    n2 = (SP("2.1.1")
          + P("In base five, five ones make a five. Five fives make twenty-five, and five twenty-fives make one hundred and twenty-five. Each place is worth five times the place on its right.",
              "Dalam asas lima, lima sa membentuk satu lima. Lima kumpulan lima membentuk dua puluh lima, dan lima kumpulan dua puluh lima membentuk seratus dua puluh lima. Setiap tempat bernilai lima kali tempat di sebelah kanannya.")
          + FIG(A, "blocks", "Base-five blocks: a unit is 1&nbsp;=&nbsp;5<sup>0</sup> and stands for one in the ones place, a long is 5&nbsp;=&nbsp;5<sup>1</sup>, a flat is 25&nbsp;=&nbsp;5<sup>2</sup> and a cube is 125&nbsp;=&nbsp;5<sup>3</sup>.",
                  "Blok asas lima: satu unit ialah 1&nbsp;=&nbsp;5<sup>0</sup> dan mewakili satu sa, satu batang ialah 5&nbsp;=&nbsp;5<sup>1</sup>, satu kepingan ialah 25&nbsp;=&nbsp;5<sup>2</sup> dan satu kubus ialah 125&nbsp;=&nbsp;5<sup>3</sup>.")
          + DEF("Place value", "Nilai tempat",
                f"The place value of a digit is the value of the place it stands in. In base {b}, the places from the right are worth {bp(0)}&nbsp;=&nbsp;1, {bp(1)}&nbsp;=&nbsp;{b}, {bp(2)}, {bp(3)}, and so on.",
                f"Nilai tempat bagi sesuatu digit ialah nilai bagi tempat digit itu. Dalam asas {b}, tempat-tempat dari kanan bernilai {bp(0)}&nbsp;=&nbsp;1, {bp(1)}&nbsp;=&nbsp;{b}, {bp(2)}, {bp(3)} dan seterusnya.")
          + A.eq("pv", "2.1")
          + SB(P(f"The first place on the right is the ones place in every base, because {bp(0)}&nbsp;=&nbsp;1. Each step to the left multiplies the place value by {b}: this is the collection process of §1, written with indices.",
                 f"Tempat pertama di sebelah kanan ialah tempat sa dalam setiap asas, kerana {bp(0)}&nbsp;=&nbsp;1. Setiap kali kita bergerak satu tempat ke kiri, nilai tempat didarab dengan {b}: inilah proses pengumpulan dalam §1, yang ditulis dengan indeks."))
          + TBL([("Base", "Asas"), (bp(4), bp(4)), (bp(3), bp(3)), (bp(2), bp(2)), (bp(1), bp(1)), (bp(0), bp(0))],
                [("2", "16", "8", "4", "2", "1"), ("3", "81", "27", "9", "3", "1"), ("4", "256", "64", "16", "4", "1"),
                 ("5", "625", "125", "25", "5", "1"), ("6", "1296", "216", "36", "6", "1"), ("7", "2401", "343", "49", "7", "1"),
                 ("8", "4096", "512", "64", "8", "1"), ("9", "6561", "729", "81", "9", "1")])
          + DEF("Digit value and number value", "Nilai digit dan nilai nombor",
                "The digit value of a digit is the digit multiplied by its place value. The number value is the sum of all the digit values, written in base ten.",
                "Nilai digit ialah hasil darab digit itu dengan nilai tempatnya. Nilai nombor ialah hasil tambah semua nilai digit, yang ditulis dalam asas sepuluh.")
          + EQB(A, "dv_en", "dv_ms", "2.2")
          + H3(f"{N('2304', 5)} in a place-value chart", f"{N('2304', 5)} dalam carta nilai tempat")
          + FIG(A, "placechart", f"Each digit of {N('2304', 5)} times its place value gives its digit value. The digit values add up to the number value, 329.",
                  f"Hasil darab setiap digit {N('2304', 5)} dengan nilai tempatnya ialah nilai digit. Hasil tambah nilai digit ialah nilai nombor, iaitu 329.")
          + P("Written in one line, the number value is the sum of the digit values, each digit times its place value. This sum is called the expanded form of the number:",
              "Jika ditulis dalam satu baris, nilai nombor ialah hasil tambah nilai digit, iaitu setiap digit didarab dengan nilai tempatnya. Hasil tambah ini dinamakan bentuk cerakinan nombor itu:")
          + A.eq("exp", "2.3")
          + OK("With numbers", "Contoh dengan nombor",
               f"In {N('2304', 5)} the digit 2 stands in the 5<sup>3</sup> place: its place value is 125 and its digit value is 2&nbsp;×&nbsp;125&nbsp;=&nbsp;250. The 0 has digit value 0, but it still holds its place. Without it, {N('234', 5)}&nbsp;=&nbsp;50 + 15 + 4 = 69, a different number.",
               f"Dalam {N('2304', 5)}, digit 2 berada di tempat 5<sup>3</sup>: nilai tempatnya ialah 125 dan nilai digitnya ialah 2&nbsp;×&nbsp;125&nbsp;=&nbsp;250. Digit 0 mempunyai nilai digit 0, tetapi digit itu tetap mengisi tempatnya. Tanpa digit 0, {N('234', 5)}&nbsp;=&nbsp;50 + 15 + 4 = 69, iaitu nombor yang berlainan.")
          + QC("q2", f"The digit value of the digit 3 in {N('2304', 5)} is", f"Nilai digit bagi digit 3 dalam {N('2304', 5)} ialah",
               [("a", "3", "3"), ("b", "75", "75"), ("c", "25", "25")], "b",
               "The 3 stands in the 5<sup>2</sup> = 25 place, so its digit value is 3 × 25 = 75. 3 is only the digit, and 25 is its place value, not its digit value.",
               "Digit 3 berada di tempat 5<sup>2</sup> = 25, maka nilai digitnya ialah 3 × 25 = 75. 3 hanyalah digit itu, dan 25 ialah nilai tempatnya, bukan nilai digitnya.")
          + TRY("place")
          + KP([(f"Place values in base {b}, from the right: 1, {b}, {bp(2)}, {bp(3)}, …", f"Nilai tempat dalam asas {b}, dari kanan: 1, {b}, {bp(2)}, {bp(3)}, …"),
                ("Digit value = digit × place value.", "Nilai digit = digit × nilai tempat."),
                (f"Number value = the sum of the digit values, in base ten: {N('2304', 5)}&nbsp;=&nbsp;{N('329', 10)}. A 0 adds nothing but keeps the places.", f"Nilai nombor = hasil tambah nilai digit, dalam asas sepuluh: {N('2304', 5)}&nbsp;=&nbsp;{N('329', 10)}. Digit 0 tidak menambah nilai tetapi mengekalkan tempat.")]))

    n3 = (SP("2.1.2")
          + P(f"To write a number in base {b}, collect it in groups of {b}, then collect the groups, and so on, as with the marbles in §1. One division by {b} does one round of collecting: the quotient counts the groups and the remainder counts what is left over.",
              f"Untuk menulis sesuatu nombor dalam asas {b}, kumpulkan nombor itu dalam kumpulan {b}, kemudian kumpulkan kumpulan itu pula, dan seterusnya, seperti guli dalam §1. Satu pembahagian dengan {b} melakukan satu pusingan pengumpulan: hasil bahagi membilang kumpulan dan baki membilang yang tinggal.")
          + H3("Method 1: repeated division", "Kaedah 1: pembahagian berulang")
          + OL([(f"Divide the number by {b}. Write down the quotient and the remainder.", f"Bahagikan nombor itu dengan {b}. Tulis hasil bahagi dan bakinya."),
                (f"Divide the quotient by {b} again. Repeat until the quotient is 0.", f"Bahagikan hasil bahagi itu dengan {b} sekali lagi. Ulang sehingga hasil bahagi menjadi 0."),
                (f"Read the remainders from the bottom up: they are the digits of the numeral in base {b}.", f"Baca baki dari bawah ke atas: baki itulah digit bagi angka dalam asas {b}.")], "steps")
          + P("45 in base 2:", "45 dalam asas 2:")
          + TBL([("Division", "Pembahagian"), ("Quotient", "Hasil bahagi"), ("Remainder", "Baki")],
                [("45 ÷ 2", "22", "1"), ("22 ÷ 2", "11", "0"), ("11 ÷ 2", "5", "1"), ("5 ÷ 2", "2", "1"), ("2 ÷ 2", "1", "0"), ("1 ÷ 2", "0", "1")])
          + FIG(A, "ladder", f"The same divisions as they are written on paper. Read upward, the remainders give 45&nbsp;=&nbsp;{N('101101', 2)}.",
                  f"Pembahagian yang sama seperti yang ditulis di atas kertas. Baki yang dibaca dari bawah ke atas memberi 45&nbsp;=&nbsp;{N('101101', 2)}.")
          + SB(P("Why from the bottom up? The first division takes out the ones, so its remainder is the ones digit, which is written last, on the right. Each later division gives the digit of the next place to the left. The last remainder is the digit of the highest place, so it is written first.",
                 "Mengapakah dari bawah ke atas? Pembahagian pertama mengasingkan sa, maka bakinya ialah digit sa, yang ditulis paling akhir, di sebelah kanan. Setiap pembahagian berikutnya memberi digit bagi tempat seterusnya di sebelah kiri. Baki terakhir ialah digit bagi tempat yang tertinggi, maka baki itu ditulis paling awal."))
          + NOTE("Common mistake", "Kesilapan lazim",
                 f"Reading the remainders from top to bottom. With 45 you would not notice, because {N('101101', 2)} reads the same both ways, but most numbers do not. For 11 in base 2 the remainders come out in the order 1, 1, 0, 1. Read upward they give {N('1011', 2)}&nbsp;=&nbsp;8 + 2 + 1 = 11&nbsp;✓; read downward they give {N('1101', 2)}&nbsp;=&nbsp;13, not 11.",
                 f"Membaca baki dari atas ke bawah. Bagi 45, kesilapan ini tidak kelihatan kerana {N('101101', 2)} sama sahaja jika dibaca dari kedua-dua arah, tetapi kebanyakan nombor tidak begitu. Bagi 11 dalam asas 2, bakinya mengikut urutan ialah 1, 1, 0, 1. Dibaca dari bawah ke atas, baki itu memberi {N('1011', 2)}&nbsp;=&nbsp;8 + 2 + 1 = 11&nbsp;✓; dibaca dari atas ke bawah, baki itu memberi {N('1101', 2)}&nbsp;=&nbsp;13, bukan 11.")
          + H3("Method 2: by place values", "Kaedah 2: menggunakan nilai tempat")
          + P("List the place values of the base, up to the largest one that is not more than the number. Then, from the left, take each place value as many times as it fits into what is left.",
              "Senaraikan nilai tempat bagi asas itu, hingga nilai tempat terbesar yang tidak melebihi nombor itu. Kemudian, bermula dari kiri, ambil setiap nilai tempat sebanyak yang boleh daripada baki yang tinggal.")
          + P("In base 2: 45 = 32 + 8 + 4 + 1. The places 32, 8, 4 and 1 get a 1, and the places 16 and 2 get a 0:",
              "Dalam asas 2: 45 = 32 + 8 + 4 + 1. Tempat 32, 8, 4 dan 1 mendapat digit 1, dan tempat 16 dan 2 mendapat digit 0:")
          + TBL([("Place value", "Nilai tempat"), ("32", "32"), ("16", "16"), ("8", "8"), ("4", "4"), ("2", "2"), ("1", "1")],
                [(("Digit", "Digit"), "1", "0", "1", "1", "0", "1")])
          + P(f"So 45&nbsp;=&nbsp;{N('101101', 2)}, the same answer as repeated division.", f"Maka 45&nbsp;=&nbsp;{N('101101', 2)}, sama dengan jawapan melalui pembahagian berulang.")
          + OK("In base 3", "Dalam asas 3",
               f"The place values are 27, 9, 3 and 1 (81 is too big). 45 holds one 27, leaving 18; 18 holds two 9s, leaving 0; so the 3s place and the ones place get 0. 45 = 1 × 27 + 2 × 9&nbsp;=&nbsp;{N('1200', 3)}. In a base above 2, a place can take its value more than once, up to {b} − 1 times.",
               f"Nilai tempatnya ialah 27, 9, 3 dan 1 (81 terlalu besar). 45 mengandungi satu 27, berbaki 18; 18 mengandungi dua 9, berbaki 0; maka tempat 3 dan tempat sa mendapat 0. 45 = 1 × 27 + 2 × 9&nbsp;=&nbsp;{N('1200', 3)}. Dalam asas yang lebih besar daripada 2, sesuatu tempat boleh mengambil nilainya lebih daripada sekali, hingga {b} − 1 kali.")
          + P(f"Whichever method you use, check by converting back: {N('1200', 3)}&nbsp;=&nbsp;27 + 18 + 0 + 0 = 45&nbsp;✓.",
              f"Kaedah mana pun yang anda gunakan, semak dengan menukar semula: {N('1200', 3)}&nbsp;=&nbsp;27 + 18 + 0 + 0 = 45&nbsp;✓.")
          + QC("q3", "19 written in base 3 is", "19 dalam asas 3 ialah",
               [("a", N("201", 3), N("201", 3)), ("b", N("102", 3), N("102", 3)), ("c", N("211", 3), N("211", 3))], "a",
               f"19&nbsp;÷&nbsp;3&nbsp;=&nbsp;6 remainder 1, 6&nbsp;÷&nbsp;3&nbsp;=&nbsp;2 remainder 0, 2&nbsp;÷&nbsp;3&nbsp;=&nbsp;0 remainder 2. Read upward: {N('201', 3)}&nbsp;=&nbsp;18 + 0 + 1 = 19&nbsp;✓. {N('102', 3)} comes from reading the remainders downward and is only 11; {N('211', 3)}&nbsp;=&nbsp;22.",
               f"19&nbsp;÷&nbsp;3&nbsp;=&nbsp;6 baki 1, 6&nbsp;÷&nbsp;3&nbsp;=&nbsp;2 baki 0, 2&nbsp;÷&nbsp;3&nbsp;=&nbsp;0 baki 2. Dibaca dari bawah ke atas: {N('201', 3)}&nbsp;=&nbsp;18 + 0 + 1 = 19&nbsp;✓. {N('102', 3)} diperoleh dengan membaca baki dari atas ke bawah, dan nilainya hanya 11; {N('211', 3)}&nbsp;=&nbsp;22.")
          + TRY("ladder")
          + KP([(f"Repeated division by {b}: stop when the quotient is 0, then read the remainders from the bottom up.", f"Pembahagian berulang dengan {b}: berhenti apabila hasil bahagi menjadi 0, kemudian baca baki dari bawah ke atas."),
                (f"Or take the largest place values that fit: 45 = 32 + 8 + 4 + 1&nbsp;=&nbsp;{N('101101', 2)}.", f"Atau ambil nilai tempat terbesar yang muat: 45 = 32 + 8 + 4 + 1&nbsp;=&nbsp;{N('101101', 2)}."),
                ("Check by converting back to base ten.", "Semak dengan menukar semula kepada asas sepuluh.")]))

    m_ = "<i>m</i>"
    n4 = (SP("2.1.2")
          + P(f"To change a number from base {m_} to base {n}, use base ten as a bridge: first find its number value, then divide repeatedly by {n}.",
              f"Untuk menukar nombor daripada asas {m_} kepada asas {n}, gunakan asas sepuluh sebagai perantara: cari nilai nombornya dahulu, kemudian lakukan pembahagian berulang dengan {n}.")
          + OK(f"{N('352', 6)} in base 4", f"{N('352', 6)} dalam asas 4",
               f"Number value: 3 × 36 + 5 × 6 + 2 = 108 + 30 + 2 = 140. Repeated division by 4: 140&nbsp;÷&nbsp;4&nbsp;=&nbsp;35 remainder 0, 35&nbsp;÷&nbsp;4&nbsp;=&nbsp;8 remainder 3, 8&nbsp;÷&nbsp;4&nbsp;=&nbsp;2 remainder 0, 2&nbsp;÷&nbsp;4&nbsp;=&nbsp;0 remainder 2. Read upward: {N('352', 6)}&nbsp;=&nbsp;{N('140', 10)} = {N('2030', 4)}.",
               f"Nilai nombor: 3 × 36 + 5 × 6 + 2 = 108 + 30 + 2 = 140. Pembahagian berulang dengan 4: 140&nbsp;÷&nbsp;4&nbsp;=&nbsp;35 baki 0, 35&nbsp;÷&nbsp;4&nbsp;=&nbsp;8 baki 3, 8&nbsp;÷&nbsp;4&nbsp;=&nbsp;2 baki 0, 2&nbsp;÷&nbsp;4&nbsp;=&nbsp;0 baki 2. Dibaca dari bawah ke atas: {N('352', 6)}&nbsp;=&nbsp;{N('140', 10)} = {N('2030', 4)}.")
          + NOTE("Common mistake", "Kesilapan lazim",
                 f"Working on the digits as if they were in base ten. {N('352', 6)} is not the number 352: dividing 352 by 4 again and again gives {N('11200', 4)}, which is 352, not 140. Changing each digit on its own does not work either: 3, 5 and 2 become 3, {N('11', 4)} and 2, and {N('3112', 4)}&nbsp;=&nbsp;214. A shortcut exists only when one base is a power of the other, as with base two and base eight below (8 = 2<sup>3</sup>). Otherwise find the number value first (here 140), then divide.",
                 f"Menganggap digit itu sebagai nombor dalam asas sepuluh. {N('352', 6)} bukan nombor 352: membahagi 352 dengan 4 berulang kali memberi {N('11200', 4)}, iaitu 352, bukan 140. Menukar setiap digit secara berasingan juga tidak betul: 3, 5 dan 2 menjadi 3, {N('11', 4)} dan 2, dan {N('3112', 4)}&nbsp;=&nbsp;214. Jalan pintas hanya wujud apabila satu asas ialah kuasa bagi asas yang lain, seperti asas dua dan asas lapan di bawah (8 = 2<sup>3</sup>). Selain itu, cari nilai nombor dahulu (di sini 140), kemudian bahagi.")
          + H3("A shortcut between base two and base eight", "Jalan pintas antara asas dua dengan asas lapan")
          + P("Because 8 = 2<sup>3</sup>, three digits of base two make exactly one digit of base eight, so there is no need to go through base ten.",
              "Oleh sebab 8 = 2<sup>3</sup>, tiga digit asas dua membentuk tepat satu digit asas lapan, maka penukaran ini tidak perlu melalui asas sepuluh.")
          + OL([("Split the digits into groups of three, starting from the right.", "Bahagikan digit kepada kumpulan tiga digit, bermula dari kanan."),
                ("If the last group on the left has fewer than three digits, write zeros in front of it.", "Jika kumpulan terakhir di sebelah kiri kurang daripada tiga digit, tulis sifar di hadapannya."),
                ("Change each group to one digit, using the place values 4, 2, 1.", "Tukarkan setiap kumpulan kepada satu digit menggunakan nilai tempat 4, 2, 1.")], "steps")
          + FIG(A, "group3", "Grouping in threes from the right, with the place values 4, 2, 1 under each group. The faint zeros only fill the last group.",
                  "Pengumpulan tiga-tiga digit dari kanan, dengan nilai tempat 4, 2, 1 di bawah setiap kumpulan. Sifar yang pudar hanya melengkapkan kumpulan terakhir.")
          + P(f"{N('101101', 2)} splits into 101 · 101, and each group gives 4 + 0 + 1 = 5, so {N('101101', 2)}&nbsp;=&nbsp;{N('55', 8)}.",
              f"{N('101101', 2)} dibahagikan kepada 101 · 101, dan setiap kumpulan memberi 4 + 0 + 1 = 5, maka {N('101101', 2)}&nbsp;=&nbsp;{N('55', 8)}.")
          + P(f"{N('1101011', 2)} has seven digits. From the right, 011 and 101 leave a single 1, which becomes 001. So 001 · 101 · 011 gives 1 · 5 · 3, and {N('1101011', 2)}&nbsp;=&nbsp;{N('153', 8)}. Zeros in front change nothing, just as 007 is 7.",
              f"{N('1101011', 2)} mempunyai tujuh digit. Dari kanan, 011 dan 101 meninggalkan satu digit 1, yang menjadi 001. Maka 001 · 101 · 011 memberi 1 · 5 · 3, dan {N('1101011', 2)}&nbsp;=&nbsp;{N('153', 8)}. Sifar di hadapan tidak mengubah apa-apa, sama seperti 007 ialah 7.")
          + SB(P(f"Why does this work? In threes from the right, the place values of base two are (4, 2, 1), then (32, 16, 8), then (256, 128, 64). The place values of the second group are 8 times those of the first, and those of the third are 64 times. So each group, read with 4, 2, 1, gives one digit, and the groups stand in the places 1, 8 and 64 of base eight. Three digits of base two make at most {N('111', 2)}&nbsp;=&nbsp;7, so a group always gives a digit of base eight.",
                 f"Mengapakah cara ini memberi jawapan yang betul? Dalam kumpulan tiga dari kanan, nilai tempat asas dua ialah (4, 2, 1), kemudian (32, 16, 8), kemudian (256, 128, 64). Nilai tempat kumpulan kedua ialah 8 kali nilai tempat kumpulan pertama, dan nilai tempat kumpulan ketiga ialah 64 kali. Maka setiap kumpulan, yang dibaca dengan 4, 2, 1, memberi satu digit, dan kumpulan-kumpulan itu berada di tempat 1, 8 dan 64 bagi asas lapan. Nilai terbesar bagi tiga digit asas dua ialah {N('111', 2)}&nbsp;=&nbsp;7, maka setiap kumpulan sentiasa memberi satu digit asas lapan."))
          + H3("From base eight to base two", "Daripada asas lapan kepada asas dua")
          + P(f"Go the other way: write each digit of base eight as three digits of base two, keeping every zero. In {N('53', 8)}, 5 is written 101 and 3 is written 011, so {N('53', 8)}&nbsp;=&nbsp;{N('101011', 2)}. Writing 3 as 11 instead of 011 would give {N('10111', 2)}&nbsp;=&nbsp;23, a different number. Only the zeros at the very front of the whole number may be dropped.",
              f"Untuk penukaran sebaliknya, tulis setiap digit asas lapan sebagai tiga digit asas dua, dengan mengekalkan setiap sifar. Dalam {N('53', 8)}, 5 ditulis sebagai 101 dan 3 ditulis sebagai 011, maka {N('53', 8)}&nbsp;=&nbsp;{N('101011', 2)}. Jika 3 ditulis sebagai 11, bukan 011, hasilnya {N('10111', 2)}&nbsp;=&nbsp;23, iaitu nombor yang berlainan. Hanya sifar di bahagian paling hadapan nombor itu boleh digugurkan.")
          + H3("Base two and base four", "Asas dua dan asas empat")
          + P(f"Because 4 = 2<sup>2</sup>, the same idea works with pairs, read with the place values 2, 1: {N('101101', 2)} → 10 · 11 · 01 → 2 · 3 · 1 → {N('231', 4)}.",
              f"Oleh sebab 4 = 2<sup>2</sup>, cara yang sama digunakan dengan dua-dua digit, yang dibaca dengan nilai tempat 2, 1: {N('101101', 2)} → 10 · 11 · 01 → 2 · 3 · 1 → {N('231', 4)}.")
          + P(f"From base eight to base four, go through base two. {N('35', 8)} → 011 · 101 → {N('11101', 2)}, with the zero in front dropped. Then pair the digits from the right. The last pair has only one digit, so write a zero in front of it: 01 · 11 · 01 → 1 · 3 · 1 → {N('131', 4)}. Check: {N('35', 8)}&nbsp;=&nbsp;24 + 5 = 29 and {N('131', 4)}&nbsp;=&nbsp;16 + 12 + 1 = 29&nbsp;✓.",
              f"Daripada asas lapan kepada asas empat, gunakan asas dua sebagai perantara. {N('35', 8)} → 011 · 101 → {N('11101', 2)}, dengan sifar di hadapan digugurkan. Kemudian kumpulkan dua-dua digit dari kanan. Pasangan terakhir hanya mempunyai satu digit, maka tulis sifar di hadapannya: 01 · 11 · 01 → 1 · 3 · 1 → {N('131', 4)}. Semak: {N('35', 8)}&nbsp;=&nbsp;24 + 5 = 29 dan {N('131', 4)}&nbsp;=&nbsp;16 + 12 + 1 = 29&nbsp;✓.")
          + QC("q4", f"{N('11010', 2)} written in base 8 is", f"{N('11010', 2)} dalam asas 8 ialah",
               [("a", N("32", 8), N("32", 8)), ("b", N("62", 8), N("62", 8)), ("c", N("23", 8), N("23", 8))], "a",
               f"From the right: 010, then 11, which becomes 011. So 011 · 010 gives 3 · 2, and {N('11010', 2)}&nbsp;=&nbsp;{N('32', 8)}; both are 26. {N('62', 8)} comes from grouping from the left (110 · 10), and {N('23', 8)} has the two digits in the wrong order.",
               f"Dari kanan: 010, kemudian 11, yang menjadi 011. Maka 011 · 010 memberi 3 · 2, dan {N('11010', 2)}&nbsp;=&nbsp;{N('32', 8)}; kedua-duanya bernilai 26. {N('62', 8)} diperoleh dengan mengumpulkan dari kiri (110 · 10), dan dalam {N('23', 8)}, dua digit itu ditulis dalam susunan yang salah.")
          + TRY("octal")
          + KP([(f"Base {m_} to base {n}: through base ten (the number value, then repeated division).", f"Asas {m_} kepada asas {n}: melalui asas sepuluh (nilai nombor, kemudian pembahagian berulang)."),
                ("Base 2 to base 8: groups of three from the right, because 8 = 2<sup>3</sup>; fill the last group with zeros in front.", "Asas 2 kepada asas 8: kumpulan tiga digit dari kanan, kerana 8 = 2<sup>3</sup>; lengkapkan kumpulan terakhir dengan sifar di hadapannya."),
                ("Base 8 to base 2: three digits for every digit, zeros kept. Base 2 and base 4: pairs, because 4 = 2<sup>2</sup>; base 8 to base 4 through base 2.", "Asas 8 kepada asas 2: tiga digit bagi setiap digit, sifar dikekalkan. Asas 2 dan asas 4: dua-dua digit, kerana 4 = 2<sup>2</sup>; asas 8 kepada asas 4 melalui asas 2.")]))

    n5 = (SP("2.1.3")
          + P(f"Numbers in the same base are added and subtracted in column form, just as in base ten, starting from the right. Only the size of a group changes: in base {b} a group is {b}, not ten.",
              f"Nombor dalam asas yang sama ditambah dan ditolak dalam bentuk lazim, sama seperti dalam asas sepuluh, bermula dari kanan. Hanya saiz kumpulan yang berubah: dalam asas {b}, satu kumpulan ialah {b}, bukan sepuluh.")
          + H3("Addition", "Penambahan")
          + P(f"Add each column. If the total is less than {b}, write it down. If it is {b} or more, it holds one group of {b}: write what is left over and regroup the 1 to the next column on the left.",
              f"Tambah setiap lajur. Jika jumlahnya kurang daripada {b}, tulis jumlah itu. Jika jumlahnya {b} atau lebih, jumlah itu mengandungi satu kumpulan {b}: tulis bakinya dan kumpul semula 1 ke lajur seterusnya di sebelah kiri.")
          + FIG(A, "carry", f"{N('243', 5)} + {N('132', 5)} in column form. The small 1s above are the groups of five regrouped to the next column.",
                  f"{N('243', 5)} + {N('132', 5)} dalam bentuk lazim. Angka 1 yang kecil di atas ialah kumpulan lima yang dikumpul semula ke lajur seterusnya.")
          + TBL([("Column", "Lajur"), ("Total", "Jumlah"), ("Write", "Tulis"), ("Regroup", "Kumpul semula")],
                [("5<sup>0</sup>", f"3 + 2 = 5&nbsp;=&nbsp;{N('10', 5)}", "0", "1"),
                 ("5<sup>1</sup>", f"4 + 3 + 1 = 8&nbsp;=&nbsp;{N('13', 5)}", "3", "1"),
                 ("5<sup>2</sup>", "2 + 1 + 1 = 4", "4", "–")])
          + P(f"So {N('243', 5)} + {N('132', 5)}&nbsp;=&nbsp;{N('430', 5)}. Check through base ten: 73 + 42 = 115, and {N('430', 5)}&nbsp;=&nbsp;100 + 15 + 0 = 115&nbsp;✓.",
              f"Maka {N('243', 5)} + {N('132', 5)}&nbsp;=&nbsp;{N('430', 5)}. Semak melalui asas sepuluh: 73 + 42 = 115, dan {N('430', 5)}&nbsp;=&nbsp;100 + 15 + 0 = 115&nbsp;✓.")
          + H3("Subtraction", "Penolakan")
          + P(f"Subtract each column, starting from the right. If the top digit is too small, regroup 1 from the next column on the left. That 1 is one group of {b}, so it brings {b} into this column.",
              f"Tolak setiap lajur bermula dari kanan. Jika digit atas terlalu kecil, kumpul semula 1 daripada lajur seterusnya di sebelah kiri. 1 itu ialah satu kumpulan {b}, maka nilainya {b} dalam lajur ini.")
          + CF([("cy", "", "347"), ("n", "", "402"), ("n", "−", "143"), ("res", "", "204")], 5,
               *said("402", "−", "143", "204", 5, ("After regrouping, the columns of 4 0 2 hold 3, 4 and 7.", "Selepas mengumpul semula, lajur-lajur 4 0 2 menjadi 3, 4 dan 7.")), cap=CF_SUB)
          + OL([("Ones: 3 cannot be taken from 2, and the fives column holds 0, so there is nothing to regroup from it yet. First regroup 1 from the twenty-fives column: 4 becomes 3, and the fives column gets 5.",
                 "Lajur sa: 3 tidak boleh ditolak daripada 2, dan lajur lima mempunyai 0, maka belum ada apa-apa yang boleh dikumpul semula daripadanya. Kumpul semula 1 daripada lajur dua puluh lima dahulu: 4 menjadi 3, dan lajur lima mendapat 5."),
                ("Now regroup 1 from the fives column: 5 becomes 4, and the ones column gets 5 more. 2 + 5 = 7, and 7 − 3 = 4.",
                 "Kemudian kumpul semula 1 daripada lajur lima: 5 menjadi 4, dan lajur sa mendapat 5 lagi. 2 + 5 = 7, dan 7 − 3 = 4."),
                (f"Fives: 4 − 4 = 0. Twenty-fives: 3 − 1 = 2. So {N('402', 5)} − {N('143', 5)}&nbsp;=&nbsp;{N('204', 5)}.",
                 f"Lajur lima: 4 − 4 = 0. Lajur dua puluh lima: 3 − 1 = 2. Maka {N('402', 5)} − {N('143', 5)}&nbsp;=&nbsp;{N('204', 5)}.")], "steps")
          + P(f"Check through base ten: 102 − 48 = 54, and {N('204', 5)}&nbsp;=&nbsp;50 + 0 + 4 = 54&nbsp;✓.",
              f"Semak melalui asas sepuluh: 102 − 48 = 54, dan {N('204', 5)}&nbsp;=&nbsp;50 + 0 + 4 = 54&nbsp;✓.")
          + NOTE("Common mistake", "Kesilapan lazim",
                 f"Taking a regrouped 1 as ten. In base five a regrouped 1 is worth 5 in the column on its right, not ten: in the subtraction above, the ones become 2&nbsp;+&nbsp;5&nbsp;=&nbsp;7, not twelve. In the same way, a column total of 8 in base five is {N('13', 5)}, one five and 3 ones; 8 itself is not a digit of base five. Across a 0, the 0 becomes 5 and then 4 in base five, not 9 as in base ten.",
                 f"Menganggap 1 yang dikumpul semula bernilai sepuluh. Dalam asas lima, 1 yang dikumpul semula bernilai 5 dalam lajur di sebelah kanannya, bukan sepuluh: dalam penolakan di atas, lajur sa menjadi 2&nbsp;+&nbsp;5&nbsp;=&nbsp;7, bukan dua belas. Begitu juga, jumlah lajur 8 dalam asas lima ialah {N('13', 5)}, iaitu satu lima dan 3 sa; 8 sendiri bukan digit asas lima. Merentasi digit 0, digit 0 itu menjadi 5 dan kemudian 4 dalam asas lima, bukan 9 seperti dalam asas sepuluh.")
          + QC("q5", f"{N('1011', 2)} + {N('11', 2)} =", f"{N('1011', 2)} + {N('11', 2)} =",
               [("a", N("1110", 2), N("1110", 2)), ("b", N("1022", 2), N("1022", 2)), ("c", N("1100", 2), N("1100", 2))], "a",
               f"Ones: 1 + 1 = 2&nbsp;=&nbsp;{N('10', 2)}, write 0 and regroup 1. Twos: 1 + 1 + 1 = 3&nbsp;=&nbsp;{N('11', 2)}, write 1 and regroup 1. Then 0 + 1 = 1, and the 1 in front stays: {N('1110', 2)}&nbsp;=&nbsp;14 = 11 + 3&nbsp;✓. {N('1022', 2)} comes from adding as in base ten, and 2 is not a digit of base two; {N('1100', 2)} is only 12.",
               f"Lajur sa: 1 + 1 = 2&nbsp;=&nbsp;{N('10', 2)}, tulis 0 dan kumpul semula 1. Lajur dua: 1 + 1 + 1 = 3&nbsp;=&nbsp;{N('11', 2)}, tulis 1 dan kumpul semula 1. Kemudian 0 + 1 = 1, dan digit 1 di hadapan kekal: {N('1110', 2)}&nbsp;=&nbsp;14 = 11 + 3&nbsp;✓. {N('1022', 2)} diperoleh dengan menambah seperti dalam asas sepuluh, dan 2 bukan digit asas dua; {N('1100', 2)} hanya bernilai 12.")
          + TRY("add sub")
          + KP([("Column form, from the right, with every number in the same base.", "Bentuk lazim, bermula dari kanan, dengan semua nombor dalam asas yang sama."),
                (f"A column total of {b} or more: write the total − {b}, and regroup 1 to the left.", f"Jumlah lajur {b} atau lebih: tulis jumlah − {b}, dan kumpul semula 1 ke kiri."),
                (f"A 1 regrouped from the left is worth {b} in this column, not ten. Check through base ten.", f"1 yang dikumpul semula dari kiri bernilai {b} dalam lajur ini, bukan sepuluh. Semak melalui asas sepuluh.")]))

    # the algebra of q7, each expression kept on one line
    p_, q_ = "<i>p</i>", "<i>q</i>"
    x_ = {"a": M(f"5{p_} + {q_}"), "b": M(f"5{q_} + {p_}"), "A": M(f"(5{p_} + {q_})"), "B": M(f"(5{q_} + {p_})"),
          "d": M(f"4{p_} − 4{q_}"), "4": M(f"4({p_} − {q_})"), "9": M(f"9({p_} − {q_})"), "6": M(f"6({p_} + {q_})")}
    n6 = (SP("2.1.4")
          + P("Problems on number bases come in a few kinds: a digit or a base is unknown, numbers in different bases must be compared, or a situation packs objects in equal groups. The tool is always the same: the number value, written with place values.",
              "Masalah asas nombor ada beberapa jenis: digit atau asas yang tidak diketahui, nombor dalam asas berlainan yang perlu dibandingkan, atau situasi pembungkusan objek dalam kumpulan yang sama besar. Caranya sentiasa sama: gunakan nilai nombor, yang ditulis dengan nilai tempat.")
          + H3("An unknown digit", "Digit yang tidak diketahui")
          + P(f"Given {M('2' + k + N('3', 5))} = {N('73', 10)}, find {k}. Write the number value with the place values 25, 5 and 1, then solve the equation:",
              f"Diberi {M('2' + k + N('3', 5))} = {N('73', 10)}, cari {k}. Tulis nilai nombor dengan nilai tempat 25, 5 dan 1, kemudian selesaikan persamaan itu:")
          + A.eq("unk", "2.4")
          + P(f"Then check that the answer can be a digit: {k} = 4 is less than 5&nbsp;✓. The number is {N('243', 5)}, the number you added in §5.",
              f"Kemudian semak bahawa jawapan itu boleh menjadi digit: {k} = 4 kurang daripada 5&nbsp;✓. Nombor itu ialah {N('243', 5)}, iaitu nombor yang anda tambah dalam §5.")
          + H3("An unknown base", "Asas yang tidak diketahui")
          + P(f"Given {M(N('21', n))} = {N('13', 10)}, find {n}. The place values are {n} and 1, so 2 × {n} + 1 = 13, 2{n} = 12 and {n} = 6. Check: every digit must be less than the base, and 2 and 1 are less than 6&nbsp;✓; {N('21', 6)}&nbsp;=&nbsp;12 + 1 = 13&nbsp;✓.",
              f"Diberi {M(N('21', n))} = {N('13', 10)}, cari {n}. Nilai tempatnya ialah {n} dan 1, maka 2 × {n} + 1 = 13, 2{n} = 12 dan {n} = 6. Semak: setiap digit mesti kurang daripada asas, dan 2 serta 1 kurang daripada 6&nbsp;✓; {N('21', 6)}&nbsp;=&nbsp;12 + 1 = 13&nbsp;✓.")
          + P(f"With three digits the equation is quadratic. Given {M(N('213', n))} = {N('58', 10)}, find {n}. The place values are {n}<sup>2</sup>, {n} and 1, so:",
              f"Dengan tiga digit, persamaannya ialah persamaan kuadratik. Diberi {M(N('213', n))} = {N('58', 10)}, cari {n}. Nilai tempatnya ialah {n}<sup>2</sup>, {n} dan 1, maka:")
          + EQB(A, "unkn_en", "unkn_ms", "2.5")
          + P(f"A base is a whole number greater than every digit, here greater than 3, so {n} = 5, and {n} = −{FR(11, 2)} is rejected. Check: {N('213', 5)}&nbsp;=&nbsp;50 + 5 + 3 = 58&nbsp;✓. A base is also a small whole number, so you may try {n} = 4, 5, … in turn: {N('213', 4)}&nbsp;=&nbsp;39 and {N('213', 5)}&nbsp;=&nbsp;58&nbsp;✓.",
              f"Asas ialah nombor bulat yang lebih besar daripada setiap digit, di sini lebih besar daripada 3, maka {n} = 5, dan {n} = −{FR(11, 2)} tidak diterima. Semak: {N('213', 5)}&nbsp;=&nbsp;50 + 5 + 3 = 58&nbsp;✓. Asas juga ialah nombor bulat yang kecil, maka anda boleh mencuba {n} = 4, 5, … satu demi satu: {N('213', 4)}&nbsp;=&nbsp;39 dan {N('213', 5)}&nbsp;=&nbsp;58&nbsp;✓.")
          + H3("Comparing numbers in different bases", "Membandingkan nombor dalam asas berlainan")
          + P("Numerals in different bases cannot be compared by their look. Change each one to base ten first:",
              "Angka dalam asas berlainan tidak boleh dibandingkan dengan melihat rupanya sahaja. Tukarkan setiap angka kepada asas sepuluh dahulu:")
          + TBL([("Number", "Nombor"), ("Number value", "Nilai nombor")],
                [(N("2012", 3), "2 × 27 + 0 × 9 + 1 × 3 + 2 = 59"), (N("135", 6), "1 × 36 + 3 × 6 + 5 = 59"), (N("111011", 2), "32 + 16 + 8 + 0 + 2 + 1 = 59")])
          + P("All three are the same number, 59, written in three bases. The numeral with the most digits is not necessarily the largest: base two simply needs more digits.",
              "Ketiga-tiganya ialah nombor yang sama, iaitu 59, yang ditulis dalam tiga asas. Angka yang mempunyai paling banyak digit tidak semestinya yang terbesar: asas dua hanya memerlukan lebih banyak digit.")
          + H3("A packing situation", "Situasi pembungkusan")
          + P(f"When objects are packed in equal groups, and the groups again in equal groups, the counts form a numeral. Pencils are packed 8 to a packet and 8 packets to a box. Then 3 boxes, 5 packets and 6 loose pencils make {N('356', 8)} pencils, that is 3 × 64 + 5 × 8 + 6 = 238. "
              '<a href="#examples-x4" data-goto="examples/x4">Example 4</a> works through a problem of this kind from start to finish.',
              f"Apabila objek dibungkus dalam kumpulan yang sama besar, dan kumpulan itu dibungkus lagi dalam kumpulan yang sama besar, bilangannya membentuk satu angka. Pensel dibungkus 8 batang sepaket dan 8 paket sekotak. Maka 3 kotak, 5 paket dan 6 batang pensel yang belum dibungkus menjadikan {N('356', 8)} batang pensel, iaitu 3 × 64 + 5 × 8 + 6 = 238. "
              '<a href="#examples-x4" data-goto="examples/x4">Contoh 4</a> menunjukkan penyelesaian masalah seperti ini dari awal hingga akhir.')
          + H3("Four steps", "Empat langkah")
          + OL([("Understand: which base? What does each place count?", "Fahami: asas yang mana? Apakah yang dibilang oleh setiap tempat?"),
                ("Plan: write the number value with place values, or choose a conversion.", "Rancang: tulis nilai nombor dengan nilai tempat, atau pilih kaedah penukaran."),
                ("Solve: work out the equation or the conversion.", "Selesaikan: selesaikan persamaan atau penukaran itu."),
                ("Check: every digit is less than the base, and the answer converts back.", "Semak: setiap digit kurang daripada asas, dan jawapan itu memberi nilai asal apabila ditukar semula.")], "steps")
          + NOTE("Before you write the final answer", "Sebelum menulis jawapan akhir",
                 "Read the question again: which base does it ask for? Write that base as a subscript. A digit that is not less than its base means there is a mistake somewhere.",
                 "Baca soalan sekali lagi: asas yang manakah diminta? Tulis asas itu sebagai subskrip. Digit yang tidak kurang daripada asasnya menunjukkan ada kesilapan di mana-mana langkah.")
          + QC("q6", f"If {M('3' + N(k, 5))} = {N('19', 10)}, then {k} =", f"Jika {M('3' + N(k, 5))} = {N('19', 10)}, maka {k} =",
               [("a", "4", "4"), ("b", "9", "9"), ("c", "1", "1")], "a",
               f"{M('3' + N(k, 5))} = 3 × 5 + {k} = 15 + {k} = 19, so {k} = 4, and 4 &lt; 5&nbsp;✓: {N('34', 5)}&nbsp;=&nbsp;19. 9 cannot be a digit of base five, and {k} = 1 would give {N('31', 5)}&nbsp;=&nbsp;16.",
               f"{M('3' + N(k, 5))} = 3 × 5 + {k} = 15 + {k} = 19, maka {k} = 4, dan 4 &lt; 5&nbsp;✓: {N('34', 5)}&nbsp;=&nbsp;19. 9 tidak boleh menjadi digit asas lima, dan {k} = 1 memberi {N('31', 5)}&nbsp;=&nbsp;16.")
          + QC("q7", f"{TP(6)} Take a two-digit numeral in base 5 whose two digits are different and not 0, such as {N('31', 5)}. Reverse its digits ({N('13', 5)}) and subtract the smaller number from the larger. Whichever digits you start with, the difference is always a multiple of",
               f"{TP(6)} Ambil satu angka dua digit dalam asas 5 yang dua digitnya berlainan dan bukan 0, contohnya {N('31', 5)}. Terbalikkan susunan digitnya ({N('13', 5)}) dan tolak nombor yang lebih kecil daripada nombor yang lebih besar. Apa pun digit yang anda pilih, bezanya sentiasa gandaan bagi",
               [("a", "9", "9"), ("b", "5", "5"), ("c", "4", "4"), ("d", "6", "6")], "c",
               f"Write the number value with place values: {M(N(p_ + q_, 5))} = {x_['a']} and {M(N(q_ + p_, 5))} = {x_['b']}, so the difference is {x_['A']} − {x_['B']} = {x_['d']} = {x_['4']}: always a multiple of 4, which is 5 − 1. For example {N('31', 5)} − {N('13', 5)} = 16 − 8 = 8 = 4 × 2. 9 is the rule of base ten, where the difference is {x_['9']}. 5 is the base itself, and 8 is not a multiple of 5. 6 = 5 + 1 belongs to the sum, {x_['A']} + {x_['B']} = {x_['6']}, not to the difference.",
               f"Tulis nilai nombor dengan nilai tempat: {M(N(p_ + q_, 5))} = {x_['a']} dan {M(N(q_ + p_, 5))} = {x_['b']}, maka bezanya ialah {x_['A']} − {x_['B']} = {x_['d']} = {x_['4']}: sentiasa gandaan bagi 4, iaitu 5 − 1. Contohnya, {N('31', 5)} − {N('13', 5)} = 16 − 8 = 8 = 4 × 2. 9 ialah peraturan asas sepuluh, iaitu bezanya {x_['9']}. 5 ialah asas itu sendiri, dan 8 bukan gandaan bagi 5. 6 = 5 + 1 ialah faktor bagi hasil tambah, {x_['A']} + {x_['B']} = {x_['6']}, bukan bagi beza.")
          + KP([("Unknown digit or base: write the number value with place values, then solve the equation.", "Digit atau asas yang tidak diketahui: tulis nilai nombor dengan nilai tempat, kemudian selesaikan persamaan itu."),
                ("Every digit must be less than the base, and a base is a whole number: use this to check an answer, or to reject one.", "Setiap digit mesti kurang daripada asas, dan asas ialah nombor bulat: gunakan syarat ini untuk menyemak atau menolak sesuatu jawapan."),
                ("Compare numbers in different bases through base ten. Understand → plan → solve → check.", "Bandingkan nombor dalam asas berlainan melalui asas sepuluh. Fahami → rancang → selesaikan → semak.")]))

    return [("n1", "Numbers in different bases", "Nombor dalam pelbagai asas", n1),
            ("n2", "Place value, digit value and number value", "Nilai tempat, nilai digit dan nilai nombor", n2),
            ("n3", "From base ten to another base", "Daripada asas sepuluh kepada asas lain", n3),
            ("n4", "From one base to another", "Daripada satu asas kepada asas yang lain", n4),
            ("n5", "Addition and subtraction", "Penambahan dan penolakan", n5),
            ("n6", "Solving problems", "Penyelesaian masalah", n6)]


EXAMPLES_INTRO = (P("Each example is set out the way a full answer is set out: what is given, what is required, the steps, then a check. Try the question on paper first, then open the steps one at a time.",
                    "Setiap contoh disusun seperti jawapan penuh: apa yang diberi, apa yang dikehendaki, langkah-langkah, kemudian semakan. Cuba soalan itu di atas kertas dahulu, kemudian buka langkah satu demi satu.", "lead")
                  + f'<p class="slipnote">{B("The marks beside the steps are suggestions", "Markah di sisi langkah ialah cadangan")} {UNVER}: '
                  + B("K = method, N = value, P = knowledge. They show where marks are usually earned; they are not an official scheme.", "K = kaedah, N = nilai, P = pengetahuan. Markah ini menunjukkan tempat markah biasanya diperoleh; ia bukan skema rasmi.") + "</p>")


def XQ(en, ms):
    return f'<div class="given xq">{B(tie(en), tie(ms))}</div>'


# the place values of Example 1, above its digits
E1_HEAD = [("Place value", "Nilai tempat")] + [(f"4<sup>{e}</sup>&nbsp;=&nbsp;{4 ** e}", f"4<sup>{e}</sup>&nbsp;=&nbsp;{4 ** e}") for e in (3, 2, 1, 0)]


def examples(A):
    e1 = ("<h2>" + B("Example 1 · Place value, digit value and number value", "Contoh 1 · Nilai tempat, nilai digit dan nilai nombor") + "</h2>" + SP("2.1.1")
          + XQ(f"For the number {N('3021', 4)}, state<br>(a) the place value of the digit 3,<br>(b) the digit value of the digit 3,<br>(c) the value of the number in base ten.",
               f"Bagi nombor {N('3021', 4)}, nyatakan<br>(a) nilai tempat bagi digit 3,<br>(b) nilai digit bagi digit 3,<br>(c) nilai nombor itu dalam asas sepuluh.")
          + GIVEN((f"{N('3021', 4)}: base 4, with the digits 3, 0, 2 and 1", f"{N('3021', 4)}: asas 4, dengan digit 3, 0, 2 dan 1"),
                  ("(a) a place value, (b) a digit value, (c) a number value in base ten", "(a) nilai tempat, (b) nilai digit, (c) nilai nombor dalam asas sepuluh"))
          + XSTEP(1, "(a) The place value of the digit 3", "(a) Nilai tempat bagi digit 3", "P1",
                  P("From the right, the place values of base 4 are 4<sup>0</sup>&nbsp;=&nbsp;1, 4<sup>1</sup>&nbsp;=&nbsp;4, 4<sup>2</sup>&nbsp;=&nbsp;16 and 4<sup>3</sup>&nbsp;=&nbsp;64. Put each digit under its place value:",
                    "Dari kanan, nilai tempat asas 4 ialah 4<sup>0</sup>&nbsp;=&nbsp;1, 4<sup>1</sup>&nbsp;=&nbsp;4, 4<sup>2</sup>&nbsp;=&nbsp;16 dan 4<sup>3</sup>&nbsp;=&nbsp;64. Letakkan setiap digit di bawah nilai tempatnya:")
                  + TBL(E1_HEAD, [(("Digit", "Digit"), "3", "0", "2", "1")])
                  + P("The digit 3 stands under 4<sup>3</sup>, in the fourth place from the right, so its place value is 4<sup>3</sup>&nbsp;=&nbsp;64.",
                      "Digit 3 berada di bawah 4<sup>3</sup>, iaitu di tempat keempat dari kanan, maka nilai tempatnya ialah 4<sup>3</sup>&nbsp;=&nbsp;64."))
          + XSTEP(2, "(b) The digit value of the digit 3", "(b) Nilai digit bagi digit 3", "K1 N1",
                  P("Digit value = digit × place value, so the digit value of the 3 is 3 × 64 = 192.",
                    "Nilai digit = digit × nilai tempat, maka nilai digit bagi digit 3 ialah 3 × 64 = 192."))
          + XSTEP(3, "(c) Add the digit values", "(c) Tambah nilai digit", "K1 N1",
                  P("Multiply every digit by its place value, then add the digit values:", "Darab setiap digit dengan nilai tempatnya, kemudian tambah nilai digit itu:")
                  + TBL(E1_HEAD, [(("Digit", "Digit"), "3", "0", "2", "1"), (("Digit value", "Nilai digit"), "192", "0", "8", "1")])
                  + P("3 × 64 + 0 × 16 + 2 × 4 + 1 × 1 = 192 + 0 + 8 + 1 = 201.", "3 × 64 + 0 × 16 + 2 × 4 + 1 × 1 = 192 + 0 + 8 + 1 = 201."))
          + '<div class="xafter">' + ANS(f"(a)&nbsp;64 &nbsp; (b)&nbsp;192 &nbsp; (c)&nbsp;{N('201', 10)}", f"(a)&nbsp;64 &nbsp; (b)&nbsp;192 &nbsp; (c)&nbsp;{N('201', 10)}")
          + CHK(f"Convert 201 back to base 4: 201&nbsp;÷&nbsp;4&nbsp;=&nbsp;50 remainder 1, 50&nbsp;÷&nbsp;4&nbsp;=&nbsp;12 remainder 2, 12&nbsp;÷&nbsp;4&nbsp;=&nbsp;3 remainder 0, 3&nbsp;÷&nbsp;4&nbsp;=&nbsp;0 remainder 3. Read upward: {N('3021', 4)}&nbsp;✓.",
                f"Tukarkan 201 semula kepada asas 4: 201&nbsp;÷&nbsp;4&nbsp;=&nbsp;50 baki 1, 50&nbsp;÷&nbsp;4&nbsp;=&nbsp;12 baki 2, 12&nbsp;÷&nbsp;4&nbsp;=&nbsp;3 baki 0, 3&nbsp;÷&nbsp;4&nbsp;=&nbsp;0 baki 3. Dibaca dari bawah ke atas: {N('3021', 4)}&nbsp;✓.")
          + SCHEME([("(a) 4<sup>3</sup> or 64", "(a) 4<sup>3</sup> atau 64", "P1"), ("(b) 3 × 64", "(b) 3 × 64", "K1"), ("(b) 192", "(b) 192", "N1"),
                    ("(c) 3 × 4<sup>3</sup> + 0 × 4<sup>2</sup> + 2 × 4<sup>1</sup> + 1 × 4<sup>0</sup>", "(c) 3 × 4<sup>3</sup> + 0 × 4<sup>2</sup> + 2 × 4<sup>1</sup> + 1 × 4<sup>0</sup>", "K1"), ("(c) 201", "(c) 201", "N1")], 5) + "</div>")

    e2 = ("<h2>" + B("Example 2 · Converting between bases", "Contoh 2 · Penukaran antara asas") + "</h2>" + SP("2.1.2")
          + XQ(f"(a) Convert {N('87', 10)} to a number in base 3.<br>(b) Convert {N('10111010', 2)} to a number in base 8.",
               f"(a) Tukarkan {N('87', 10)} kepada nombor dalam asas 3.<br>(b) Tukarkan {N('10111010', 2)} kepada nombor dalam asas 8.")
          + GIVEN((f"{N('87', 10)} and {N('10111010', 2)}", f"{N('87', 10)} dan {N('10111010', 2)}"),
                  ("(a) 87 in base 3; (b) the base-two number in base 8", "(a) 87 dalam asas 3; (b) nombor asas dua itu dalam asas 8"))
          + XSTEP(1, "(a) Divide by 3 again and again", "(a) Bahagi dengan 3 berulang kali", "K1",
                  P("Divide by 3 until the quotient is 0, and keep every remainder:", "Bahagi dengan 3 sehingga hasil bahagi menjadi 0, dan catat setiap baki:")
                  + TBL([("Division", "Pembahagian"), ("Quotient", "Hasil bahagi"), ("Remainder", "Baki")],
                        [("87 ÷ 3", "29", "0"), ("29 ÷ 3", "9", "2"), ("9 ÷ 3", "3", "0"), ("3 ÷ 3", "1", "0"), ("1 ÷ 3", "0", "1")]))
          + XSTEP(2, "(a) Read the remainders from the bottom up", "(a) Baca baki dari bawah ke atas", "N1",
                  P(f"The last remainder is the digit of the highest place. From the bottom up the remainders are 1, 0, 0, 2, 0, so {N('87', 10)}&nbsp;=&nbsp;{N('10020', 3)}.",
                    f"Baki terakhir ialah digit bagi tempat yang tertinggi. Dari bawah ke atas, bakinya ialah 1, 0, 0, 2, 0, maka {N('87', 10)}&nbsp;=&nbsp;{N('10020', 3)}."))
          + XSTEP(3, "(b) Group the digits in threes from the right", "(b) Kumpulkan tiga-tiga digit dari kanan", "K1",
                  P(f"8 = 2<sup>3</sup>, so three digits of base two make one digit of base eight. {N('10111010', 2)} has eight digits: from the right, 010, then 111, then 10. Write one zero in front of the last group: 010 · 111 · 010. Grouping from the left (101 · 110 · 10) would give {N('562', 8)}&nbsp;=&nbsp;370, a different number.",
                    f"8 = 2<sup>3</sup>, maka tiga digit asas dua membentuk satu digit asas lapan. {N('10111010', 2)} mempunyai lapan digit: dari kanan, 010, kemudian 111, kemudian 10. Tulis satu sifar di hadapan kumpulan terakhir: 010 · 111 · 010. Pengumpulan dari kiri (101 · 110 · 10) akan memberi {N('562', 8)}&nbsp;=&nbsp;370, iaitu nombor yang berlainan."))
          + XSTEP(4, "(b) Change each group to one digit", "(b) Tukarkan setiap kumpulan kepada satu digit", "N1",
                  P("Read each group with the place values 4, 2, 1. The groups stand in the places 8<sup>2</sup>, 8<sup>1</sup> and 8<sup>0</sup> of base eight:",
                    "Baca setiap kumpulan dengan nilai tempat 4, 2, 1. Kumpulan itu berada di tempat 8<sup>2</sup>, 8<sup>1</sup> dan 8<sup>0</sup> bagi asas lapan:")
                  + TBL([("Place in base 8", "Tempat dalam asas 8"), ("8<sup>2</sup>", "8<sup>2</sup>"), ("8<sup>1</sup>", "8<sup>1</sup>"), ("8<sup>0</sup>", "8<sup>0</sup>")],
                        [(("Group", "Kumpulan"), '<span class="muted">0</span>10', "111", "010"),
                         (("Digit in base 8", "Digit dalam asas 8"), "0 + 2 + 0 = 2", "4 + 2 + 1 = 7", "0 + 2 + 0 = 2")])
                  + P(f"So {N('10111010', 2)}&nbsp;=&nbsp;{N('272', 8)}.", f"Maka {N('10111010', 2)}&nbsp;=&nbsp;{N('272', 8)}."))
          + '<div class="xafter">' + ANS(f"(a)&nbsp;{N('10020', 3)} &nbsp; (b)&nbsp;{N('272', 8)}", f"(a)&nbsp;{N('10020', 3)} &nbsp; (b)&nbsp;{N('272', 8)}")
          + CHK(f"(a) {N('10020', 3)}&nbsp;=&nbsp;1 × 81 + 2 × 3 = 87&nbsp;✓. (b) {N('10111010', 2)}&nbsp;=&nbsp;128 + 32 + 16 + 8 + 2 = 186, and {N('272', 8)}&nbsp;=&nbsp;2 × 64 + 7 × 8 + 2 = 128 + 56 + 2 = 186&nbsp;✓.",
                f"(a) {N('10020', 3)}&nbsp;=&nbsp;1 × 81 + 2 × 3 = 87&nbsp;✓. (b) {N('10111010', 2)}&nbsp;=&nbsp;128 + 32 + 16 + 8 + 2 = 186, dan {N('272', 8)}&nbsp;=&nbsp;2 × 64 + 7 × 8 + 2 = 128 + 56 + 2 = 186&nbsp;✓.")
          + SCHEME([("(a) repeated division by 3", "(a) pembahagian berulang dengan 3", "K1"), (f"(a) {N('10020', 3)}", f"(a) {N('10020', 3)}", "N1"),
                    ("(b) groups of three from the right, the last group filled with a zero in front", "(b) kumpulan tiga digit dari kanan, kumpulan terakhir dilengkapkan dengan sifar di hadapannya", "K1"),
                    (f"(b) {N('272', 8)}", f"(b) {N('272', 8)}", "N1")], 4) + "</div>")

    e3 = ("<h2>" + B("Example 3 · Add and subtract in the same base", "Contoh 3 · Tambah dan tolak dalam asas yang sama") + "</h2>" + SP("2.1.3")
          + XQ(f"Calculate, and give each answer in the same base.<br>(a) {N('1011', 2)} + {N('111', 2)} &nbsp; (b) {N('413', 6)} − {N('255', 6)}",
               f"Hitung, dan berikan setiap jawapan dalam asas yang sama.<br>(a) {N('1011', 2)} + {N('111', 2)} &nbsp; (b) {N('413', 6)} − {N('255', 6)}")
          + GIVEN((f"{N('1011', 2)} + {N('111', 2)} and {N('413', 6)} − {N('255', 6)}", f"{N('1011', 2)} + {N('111', 2)} dan {N('413', 6)} − {N('255', 6)}"),
                  ("(a) the sum in base 2; (b) the difference in base 6", "(a) hasil tambah dalam asas 2; (b) beza dalam asas 6"))
          + XSTEP(1, "(a) Add column by column in base 2", "(a) Tambah lajur demi lajur dalam asas 2", "K1 N1",
                  CF([("cy", "", "1111 "), ("n", "", "1011"), ("n", "+", "111"), ("res", "", "10010")], 2,
                     *said("1011", "+", "111", "10010", 2, ("A 1 is regrouped in four columns in a row.", "1 dikumpul semula dalam empat lajur berturut-turut.")))
                  + P(f"From the right: 1 + 1 = 2&nbsp;=&nbsp;{N('10', 2)}, write 0 and regroup 1. Then 1 + 1 + 1 = 3&nbsp;=&nbsp;{N('11', 2)}, write 1 and regroup 1. Then 0 + 1 + 1 = 2, write 0 and regroup 1. Then 1 + 1 = 2, write 0 and regroup 1 into a new column. So {N('1011', 2)} + {N('111', 2)}&nbsp;=&nbsp;{N('10010', 2)}.",
                      f"Dari kanan: 1 + 1 = 2&nbsp;=&nbsp;{N('10', 2)}, tulis 0 dan kumpul semula 1. Kemudian 1 + 1 + 1 = 3&nbsp;=&nbsp;{N('11', 2)}, tulis 1 dan kumpul semula 1. Kemudian 0 + 1 + 1 = 2, tulis 0 dan kumpul semula 1. Kemudian 1 + 1 = 2, tulis 0 dan kumpul semula 1 ke lajur baharu. Maka {N('1011', 2)} + {N('111', 2)}&nbsp;=&nbsp;{N('10010', 2)}."))
          + XSTEP(2, "(b) Regroup where the top digit is too small", "(b) Kumpul semula apabila digit atas terlalu kecil", "K1",
                  P("Ones: 5 cannot be taken from 3. Regroup 1 from the sixes column: 1 becomes 0, and the ones become 3 + 6 = 9. Sixes: 5 cannot be taken from 0. Regroup 1 from the thirty-sixes column: 4 becomes 3, and the sixes become 0 + 6 = 6.",
                    "Lajur sa: 5 tidak boleh ditolak daripada 3. Kumpul semula 1 daripada lajur enam: 1 menjadi 0, dan lajur sa menjadi 3 + 6 = 9. Lajur enam: 5 tidak boleh ditolak daripada 0. Kumpul semula 1 daripada lajur tiga puluh enam: 4 menjadi 3, dan lajur enam menjadi 0 + 6 = 6."))
          + XSTEP(3, "(b) Subtract each column", "(b) Tolak setiap lajur", "N1",
                  CF([("cy", "", "369"), ("n", "", "413"), ("n", "−", "255"), ("res", "", "114")], 6,
                     *said("413", "−", "255", "114", 6, ("After regrouping, the columns of 4 1 3 hold 3, 6 and 9.", "Selepas mengumpul semula, lajur-lajur 4 1 3 menjadi 3, 6 dan 9.")), cap=CF_SUB)
                  + P(f"9 − 5 = 4, 6 − 5 = 1 and 3 − 2 = 1. So {N('413', 6)} − {N('255', 6)}&nbsp;=&nbsp;{N('114', 6)}.",
                      f"9 − 5 = 4, 6 − 5 = 1 dan 3 − 2 = 1. Maka {N('413', 6)} − {N('255', 6)}&nbsp;=&nbsp;{N('114', 6)}."))
          + '<div class="xafter">' + ANS(f"(a)&nbsp;{N('10010', 2)} &nbsp; (b)&nbsp;{N('114', 6)}", f"(a)&nbsp;{N('10010', 2)} &nbsp; (b)&nbsp;{N('114', 6)}")
          + CHK(f"Through base ten. (a) {N('1011', 2)}&nbsp;=&nbsp;11 and {N('111', 2)}&nbsp;=&nbsp;7; 11 + 7 = 18 = 16 + 2&nbsp;=&nbsp;{N('10010', 2)}&nbsp;✓. (b) {N('413', 6)}&nbsp;=&nbsp;153 and {N('255', 6)}&nbsp;=&nbsp;107; 153 − 107 = 46 = 36 + 6 + 4&nbsp;=&nbsp;{N('114', 6)}&nbsp;✓.",
                f"Melalui asas sepuluh. (a) {N('1011', 2)}&nbsp;=&nbsp;11 dan {N('111', 2)}&nbsp;=&nbsp;7; 11 + 7 = 18 = 16 + 2&nbsp;=&nbsp;{N('10010', 2)}&nbsp;✓. (b) {N('413', 6)}&nbsp;=&nbsp;153 dan {N('255', 6)}&nbsp;=&nbsp;107; 153 − 107 = 46 = 36 + 6 + 4&nbsp;=&nbsp;{N('114', 6)}&nbsp;✓.")
          + SCHEME([("(a) adding with regrouping in base 2", "(a) penambahan dengan mengumpul semula dalam asas 2", "K1"), (f"(a) {N('10010', 2)}", f"(a) {N('10010', 2)}", "N1"),
                    ("(b) a regrouped 1 counted as 6 in the column on its right", "(b) 1 yang dikumpul semula dikira sebagai 6 dalam lajur di sebelah kanannya", "K1"),
                    (f"(b) {N('114', 6)}", f"(b) {N('114', 6)}", "N1")], 4) + "</div>")

    e4 = ("<h2>" + B("Example 4 · A packing problem", "Contoh 4 · Masalah pembungkusan") + "</h2>" + SP("2.1.4")
          + XQ("Eggs are packed 6 to a box, 6 boxes to a carton and 6 cartons to a crate. On Monday a farm has 2 crates, 3 cartons, no box and 5 loose eggs.<br>(a) Write the number of eggs as a number in base 6.<br>(b) How many eggs is that?<br>(c) On Tuesday the farm has 105 more eggs than on Monday, packed in the same way. Write Tuesday’s number of eggs in base 6.",
               "Telur dibungkus 6 biji sekotak, 6 kotak sekarton dan 6 karton sepeti. Pada hari Isnin, sebuah ladang mempunyai 2 peti, 3 karton, tiada kotak dan 5 biji telur yang belum dibungkus.<br>(a) Ungkapkan bilangan telur itu sebagai nombor dalam asas 6.<br>(b) Berapakah bilangan telur itu?<br>(c) Pada hari Selasa, ladang itu mempunyai 105 biji telur lebih banyak daripada pada hari Isnin, dan telur itu dibungkus dengan cara yang sama. Ungkapkan bilangan telur pada hari Selasa sebagai nombor dalam asas 6.")
          + GIVEN(("6 eggs = 1 box, 6 boxes = 1 carton, 6 cartons = 1 crate; Monday: 2 crates, 3 cartons, 0 boxes, 5 eggs; Tuesday: 105 eggs more",
                   "6 biji telur = 1 kotak, 6 kotak = 1 karton, 6 karton = 1 peti; Isnin: 2 peti, 3 karton, 0 kotak, 5 biji telur; Selasa: 105 biji lebih"),
                  ("(a) Monday’s eggs in base 6; (b) their number; (c) Tuesday’s eggs in base 6", "(a) telur hari Isnin dalam asas 6; (b) bilangannya; (c) telur hari Selasa dalam asas 6"))
          + XSTEP(1, "(a) Recognise the base", "(a) Kenal pasti asasnya", "P1 N1",
                  P(f"Every pack holds 6 of the pack below it, so this is base 6. A box is 6 eggs, a carton is 6 × 6 = 36 eggs and a crate is 6 × 36 = 216 eggs: the place values 6, 36 and 216 of base 6. Write the counts from the largest pack down to the loose eggs: 2 crates, 3 cartons, 0 boxes, 5 eggs, so {N('2305', 6)}. The 0 must be written: it keeps the 3 in the cartons’ place.",
                    f"Setiap bungkusan mengandungi 6 bungkusan yang lebih kecil, maka ini ialah asas 6. Sekotak ialah 6 biji telur, sekarton ialah 6 × 6 = 36 biji dan sepeti ialah 6 × 36 = 216 biji: inilah nilai tempat 6, 36 dan 216 bagi asas 6. Tulis bilangannya daripada bungkusan terbesar hingga telur yang belum dibungkus: 2 peti, 3 karton, 0 kotak, 5 biji, maka {N('2305', 6)}. Digit 0 mesti ditulis: digit itu mengekalkan 3 di tempat karton."))
          + XSTEP(2, "(b) Find the number value", "(b) Cari nilai nombor", "K1 N1",
                  P("2 × 216 + 3 × 36 + 0 × 6 + 5 × 1 = 432 + 108 + 0 + 5 = 545 eggs.", "2 × 216 + 3 × 36 + 0 × 6 + 5 × 1 = 432 + 108 + 0 + 5 = 545 biji telur."))
          + XSTEP(3, "(c) Add, then convert", "(c) Tambah, kemudian tukarkan", "K1 N1",
                  P(f"Tuesday: 545 + 105 = 650 eggs. Divide by 6: 650&nbsp;÷&nbsp;6&nbsp;=&nbsp;108 remainder 2, 108&nbsp;÷&nbsp;6&nbsp;=&nbsp;18 remainder 0, 18&nbsp;÷&nbsp;6&nbsp;=&nbsp;3 remainder 0, 3&nbsp;÷&nbsp;6&nbsp;=&nbsp;0 remainder 3. Read upward: {N('3002', 6)}, that is 3 crates, no carton, no box and 2 loose eggs.",
                    f"Selasa: 545 + 105 = 650 biji telur. Bahagi dengan 6: 650&nbsp;÷&nbsp;6&nbsp;=&nbsp;108 baki 2, 108&nbsp;÷&nbsp;6&nbsp;=&nbsp;18 baki 0, 18&nbsp;÷&nbsp;6&nbsp;=&nbsp;3 baki 0, 3&nbsp;÷&nbsp;6&nbsp;=&nbsp;0 baki 3. Dibaca dari bawah ke atas: {N('3002', 6)}, iaitu 3 peti, tiada karton, tiada kotak dan 2 biji telur yang belum dibungkus."))
          + '<div class="xafter">' + ANS(f"(a)&nbsp;{N('2305', 6)} &nbsp; (b)&nbsp;545&nbsp;eggs &nbsp; (c)&nbsp;{N('3002', 6)}", f"(a)&nbsp;{N('2305', 6)} &nbsp; (b)&nbsp;545&nbsp;biji&nbsp;telur &nbsp; (c)&nbsp;{N('3002', 6)}")
          + CHK(f"Work (c) a second way, in base 6: 105 = 2 × 36 + 5 × 6 + 3&nbsp;=&nbsp;{N('253', 6)}, and {N('2305', 6)} + {N('253', 6)}&nbsp;=&nbsp;{N('3002', 6)}, with a 1 regrouped in three columns in a row (below). Both ways agree, and 3 × 216 + 2 = 650&nbsp;✓.",
                f"Selesaikan (c) dengan cara kedua, dalam asas 6: 105 = 2 × 36 + 5 × 6 + 3&nbsp;=&nbsp;{N('253', 6)}, dan {N('2305', 6)} + {N('253', 6)}&nbsp;=&nbsp;{N('3002', 6)}, dengan 1 dikumpul semula dalam tiga lajur berturut-turut (di bawah). Kedua-dua cara memberi jawapan yang sama, dan 3 × 216 + 2 = 650&nbsp;✓.")
          + CF([("cy", "", "111 "), ("n", "", "2305"), ("n", "+", "253"), ("res", "", "3002")], 6,
               *said("2305", "+", "253", "3002", 6, ("A 1 is regrouped in three columns in a row.", "1 dikumpul semula dalam tiga lajur berturut-turut.")))
          + SCHEME([("(a) base 6 recognised: 6, 36, 216", "(a) asas 6 dikenal pasti: 6, 36, 216", "P1"), (f"(a) {N('2305', 6)}, with its 0", f"(a) {N('2305', 6)}, dengan digit 0", "N1"),
                    ("(b) the sum of the digit values", "(b) hasil tambah nilai digit", "K1"), ("(b) 545", "(b) 545", "N1"),
                    (f"(c) 650 by repeated division, or {N('2305', 6)} + {N('253', 6)}", f"(c) 650 dengan pembahagian berulang, atau {N('2305', 6)} + {N('253', 6)}", "K1"),
                    (f"(c) {N('3002', 6)}", f"(c) {N('3002', 6)}", "N1")], 6) + "</div>")

    return [("x1", "Place value, digit value and number value", "Nilai tempat, nilai digit dan nilai nombor", e1),
            ("x2", "Converting between bases", "Penukaran antara asas", e2),
            ("x3", "Add and subtract in the same base", "Tambah dan tolak dalam asas yang sama", e3),
            ("x4", "A packing problem", "Masalah pembungkusan", e4)]


# ---- Exercises: Part A (concepts), Part C (find the slip); Part B comes from shared/generators/t4b02.js ----
QUICK = [
    MCQ("a1", "Which of these is NOT a number in base 4?", "Yang manakah BUKAN nombor dalam asas 4?",
        [("a", N("3021", 4), N("3021", 4)), ("b", N("1000", 4), N("1000", 4)), ("c", N("2140", 4), N("2140", 4)), ("d", N("10", 4), N("10", 4))], "c",
        f"Base 4 has only the digits 0, 1, 2 and 3. {N('2140', 4)} contains the digit 4, which cannot stay in one place: four ones already make a group of four in the next place. The other three are numbers in base 4: 3 is the largest digit of base 4, one less than the base ({N('3021', 4)}); zeros keep the places ({N('1000', 4)}); and four itself is written {N('10', 4)}, one group of four and no ones.",
        f"Asas 4 hanya mempunyai digit 0, 1, 2 dan 3. {N('2140', 4)} mengandungi digit 4, yang tidak boleh kekal pada satu tempat: empat sa sudah menjadi satu kumpulan empat di tempat seterusnya. Tiga pilihan yang lain ialah nombor dalam asas 4: 3 ialah digit terbesar asas 4, iaitu satu kurang daripada asas ({N('3021', 4)}); sifar mengekalkan tempat ({N('1000', 4)}); dan empat sendiri ditulis sebagai {N('10', 4)}, iaitu satu kumpulan empat dan tiada sa.", "2.1.1"),
    MCQ("a2", f"The place value of the digit 6 in {N('3620', 7)} is", f"Nilai tempat bagi digit 6 dalam {N('3620', 7)} ialah",
        [("a", "49", "49"), ("b", "294", "294"), ("c", "343", "343"), ("d", "6", "6")], "a",
        "From the right the place values are 1, 7, 49 and 343, and the 6 is in the third place: 7<sup>2</sup> = 49. 294 = 6 × 49 is its digit value, not its place value; 343 = 7<sup>3</sup> is the place value of the 3, one place further left; and 6 is only the digit.",
        "Dari kanan, nilai tempatnya ialah 1, 7, 49 dan 343, dan digit 6 berada di tempat ketiga: 7<sup>2</sup> = 49. 294 = 6 × 49 ialah nilai digitnya, bukan nilai tempatnya; 343 = 7<sup>3</sup> ialah nilai tempat bagi digit 3, iaitu satu tempat ke kiri; dan 6 hanyalah digit itu.", "2.1.1"),
    MCQ("a3", f"{N('50', 10)} written in base 2 is", f"{N('50', 10)} dalam asas 2 ialah",
        [("a", N("10011", 2), N("10011", 2)), ("b", N("10010", 2), N("10010", 2)), ("c", N("111", 2), N("111", 2)), ("d", N("110010", 2), N("110010", 2))], "d",
        f"Dividing 50 by 2 again and again gives the remainders 0, 1, 0, 0, 1, 1, from the first division to the last. Read from the bottom up they give {N('110010', 2)}&nbsp;=&nbsp;32 + 16 + 2 = 50&nbsp;✓. {N('10011', 2)}&nbsp;=&nbsp;19 reads them from the top down; {N('10010', 2)}&nbsp;=&nbsp;18 leaves out the last division, 1&nbsp;÷&nbsp;2&nbsp;=&nbsp;0 remainder 1; and {N('111', 2)}&nbsp;=&nbsp;7 leaves out the zeros, which keep the places.",
        f"Pembahagian berulang 50 dengan 2 memberi baki 0, 1, 0, 0, 1, 1, dari pembahagian pertama hingga pembahagian terakhir. Dibaca dari bawah ke atas, baki itu memberi {N('110010', 2)}&nbsp;=&nbsp;32 + 16 + 2 = 50&nbsp;✓. {N('10011', 2)}&nbsp;=&nbsp;19 diperoleh dengan membaca baki dari atas ke bawah; {N('10010', 2)}&nbsp;=&nbsp;18 diperoleh apabila pembahagian terakhir, 1&nbsp;÷&nbsp;2&nbsp;=&nbsp;0 baki 1, tidak dibuat; dan {N('111', 2)}&nbsp;=&nbsp;7 diperoleh apabila sifar digugurkan, sedangkan sifar mengekalkan tempat.", "2.1.2"),
    MCQ("a4", "Which two bases can be converted into each other by grouping the digits in threes?", "Dua asas yang manakah boleh ditukar antara satu sama lain dengan mengumpulkan tiga-tiga digit?",
        [("a", "base 3 and base 8", "asas 3 dan asas 8"), ("b", "base 2 and base 8", "asas 2 dan asas 8"), ("c", "base 2 and base 6", "asas 2 dan asas 6"), ("d", "base 2 and base 4", "asas 2 dan asas 4")], "b",
        f"8 = 2<sup>3</sup>: a group of three digits of base two is worth from 0 to {N('111', 2)}&nbsp;=&nbsp;7, exactly one digit of base eight. Base 2 and base 4 are grouped in pairs, because 4 = 2<sup>2</sup>. The three is the index, not a base: 8 is not a power of 3, and 6 = 2 × 3 is not a power of 2.",
        f"8 = 2<sup>3</sup>: satu kumpulan tiga digit asas dua bernilai dari 0 hingga {N('111', 2)}&nbsp;=&nbsp;7, iaitu tepat satu digit asas lapan. Asas 2 dan asas 4 dikumpulkan dua-dua digit, kerana 4 = 2<sup>2</sup>. Tiga itu ialah indeks, bukan asas: 8 bukan kuasa bagi 3, dan 6 = 2 × 3 bukan kuasa bagi 2.", "2.1.2"),
    MCQ("a5", f"{N('4', 5)} + {N('3', 5)} =", f"{N('4', 5)} + {N('3', 5)} =",
        [("a", N("7", 5), N("7", 5)), ("b", N("2", 5), N("2", 5)), ("c", N("12", 5), N("12", 5)), ("d", N("13", 5), N("13", 5))], "c",
        f"4 + 3 = 7 = 1 × 5 + 2: one group of five and 2 ones, so {N('12', 5)}. {N('7', 5)} adds as in base ten, but 7 is not a digit of base five; {N('2', 5)} drops the regrouped 1; and {N('13', 5)}&nbsp;=&nbsp;8 regroups by 4, the largest digit, instead of by 5, the base.",
        f"4 + 3 = 7 = 1 × 5 + 2: satu kumpulan lima dan 2 sa, maka {N('12', 5)}. {N('7', 5)} diperoleh dengan menambah seperti dalam asas sepuluh, tetapi 7 bukan digit asas lima; {N('2', 5)} menggugurkan 1 yang dikumpul semula; dan {N('13', 5)}&nbsp;=&nbsp;8 mengumpul semula mengikut 4, iaitu digit terbesar, bukan mengikut 5, iaitu asasnya.", "2.1.3"),
    MCQ("a6", "Which number is the largest?", "Nombor yang manakah paling besar?",
        [("a", N("1101", 2), N("1101", 2)), ("b", N("22", 5), N("22", 5)), ("c", N("32", 4), N("32", 4)), ("d", N("120", 3), N("120", 3))], "d",
        f"Compare in base ten: {N('1101', 2)}&nbsp;=&nbsp;8 + 4 + 1 = 13, {N('22', 5)}&nbsp;=&nbsp;10 + 2 = 12, {N('32', 4)}&nbsp;=&nbsp;12 + 2 = 14 and {N('120', 3)}&nbsp;=&nbsp;9 + 6 + 0 = 15. No quick rule gives the answer: {N('1101', 2)} has the most digits, {N('22', 5)} has the largest base and {N('32', 4)} has the largest digits, but {N('120', 3)} is the largest number. The numeral with the most digits is not necessarily the largest: a smaller base needs more digits.",
        f"Bandingkan dalam asas sepuluh: {N('1101', 2)}&nbsp;=&nbsp;8 + 4 + 1 = 13, {N('22', 5)}&nbsp;=&nbsp;10 + 2 = 12, {N('32', 4)}&nbsp;=&nbsp;12 + 2 = 14 dan {N('120', 3)}&nbsp;=&nbsp;9 + 6 + 0 = 15. Tiada peraturan ringkas yang memberi jawapannya: {N('1101', 2)} mempunyai paling banyak digit, {N('22', 5)} mempunyai asas yang terbesar dan {N('32', 4)} mempunyai digit yang terbesar, tetapi {N('120', 3)} ialah nombor yang paling besar. Angka yang mempunyai paling banyak digit tidak semestinya yang terbesar: asas yang lebih kecil memerlukan lebih banyak digit.", "2.1.2"),
]

ERRSPOT = with_sp(SLIP("c1", f"A pupil converts {N('52', 10)} to a number in base 4. One line contains the slip. Which one?", f"Seorang murid menukarkan {N('52', 10)} kepada nombor dalam asas 4. Satu baris mengandungi kesilapan. Yang manakah?",
                       [("52&nbsp;÷&nbsp;4&nbsp;=&nbsp;13 remainder 0", "52&nbsp;÷&nbsp;4&nbsp;=&nbsp;13 baki 0"),
                        ("13&nbsp;÷&nbsp;4&nbsp;=&nbsp;3 remainder 1", "13&nbsp;÷&nbsp;4&nbsp;=&nbsp;3 baki 1"),
                        ("3&nbsp;÷&nbsp;4&nbsp;=&nbsp;0 remainder 3", "3&nbsp;÷&nbsp;4&nbsp;=&nbsp;0 baki 3"),
                        (f"So {N('52', 10)}&nbsp;=&nbsp;{N('013', 4)} = {N('13', 4)}.", f"Maka {N('52', 10)}&nbsp;=&nbsp;{N('013', 4)} = {N('13', 4)}.")], 4,
                       f"Line 4. The remainders were read from the top down. The first remainder, 0, is the ones digit, so the remainders are read from the bottom up: {N('52', 10)}&nbsp;=&nbsp;{N('310', 4)}. Check: 3 × 16 + 1 × 4 + 0 = 52&nbsp;✓, but {N('13', 4)}&nbsp;=&nbsp;4 + 3 = 7 only. Lines 1, 2 and 3 are right; dropping the 0 in front hid the wrong order.",
                       f"Baris 4. Baki dibaca dari atas ke bawah. Baki pertama, 0, ialah digit sa, maka baki dibaca dari bawah ke atas: {N('52', 10)}&nbsp;=&nbsp;{N('310', 4)}. Semak: 3 × 16 + 1 × 4 + 0 = 52&nbsp;✓, tetapi {N('13', 4)}&nbsp;=&nbsp;4 + 3 = 7 sahaja. Baris 1, 2 dan 3 betul; sifar di hadapan yang digugurkan menyembunyikan susunan yang salah itu."), "2.1.2")

# Explorer tasks: (id, (text EN, MS), (how it ticks EN, MS)). The ids are the milestones the Explorer reports; each text
# starts with "Tab N:", which the chapter page reads to open the Explorer on that tab (shared/course.js, labTabOf).
# The numbers of the ladder and octal tasks are chosen so that the wrong way gives a wrong answer: 44 read downward is
# 1101 (= 13), and 1011100 grouped from the left is 560 (= 368); the notes keep 45 -> 101101 -> 55 as their example.
LAB_TASKS = [
    ("group", ("Tab 1: With base 5, put 23 unit blocks and group them until no group can be made. What is the numeral?", "Tab 1: Dengan asas 5, letakkan 23 blok unit dan kumpulkannya sehingga tiada kumpulan lagi yang boleh dibuat. Apakah angkanya?"),
     (f"when 23 units in base 5 are fully grouped ({NX('43', 5)} shown)", f"apabila 23 unit dalam asas 5 telah dikumpulkan sepenuhnya ({NX('43', 5)} dipaparkan)")),
    ("place", ("Tab 1: Choose base 3. Find the smallest number of unit blocks that needs four columns.", "Tab 1: Pilih asas 3. Cari bilangan blok unit paling sedikit yang memerlukan empat lajur."),
     (f"when 27 blocks in base 3 are fully grouped ({NX('1000', 3)})", f"apabila 27 blok dalam asas 3 telah dikumpulkan sepenuhnya ({NX('1000', 3)})")),
    ("ladder", (f"Tab 2: Convert {NX('44', 10)} to base 2 by repeated division, to the last step.", f"Tab 2: Tukarkan {NX('44', 10)} kepada asas 2 dengan pembahagian berulang, hingga langkah terakhir."),
     (f"when the division of 44 by 2 is finished ({NX('101100', 2)})", f"apabila pembahagian berulang 44 dengan 2 selesai ({NX('101100', 2)})")),
    ("octal", (f"Tab 2: Turn {NX('1011100', 2)} into base 8 by grouping the digits in threes.", f"Tab 2: Tukarkan {NX('1011100', 2)} kepada asas 8 dengan mengumpulkan tiga-tiga digit."),
     (f"when the grouping of {NX('1011100', 2)} into base 8 is shown ({NX('134', 8)})", f"apabila pengumpulan {NX('1011100', 2)} kepada asas 8 dipaparkan ({NX('134', 8)})")),
    ("add", (f"Tab 3: Add {NX('243', 5)} and {NX('132', 5)} column by column, to the last step.", f"Tab 3: Tambahkan {NX('243', 5)} dan {NX('132', 5)} lajur demi lajur, hingga langkah terakhir."),
     (f"when {NX('243', 5)} + {NX('132', 5)} is finished in base 5 ({NX('430', 5)})", f"apabila {NX('243', 5)} + {NX('132', 5)} selesai dalam asas 5 ({NX('430', 5)})")),
    ("sub", (f"Tab 3: Subtract {NX('143', 5)} from {NX('402', 5)} column by column, to the last step.", f"Tab 3: Tolak {NX('143', 5)} daripada {NX('402', 5)} lajur demi lajur, hingga langkah terakhir."),
     (f"when {NX('402', 5)} − {NX('143', 5)} is finished in base 5 ({NX('204', 5)})", f"apabila {NX('402', 5)} − {NX('143', 5)} selesai dalam asas 5 ({NX('204', 5)})")),
]
LAB_TASKS = [(i, (tie(one(t[0], "en")), tie(one(t[1], "ms"))), (tie(one(h[0], "en")), tie(one(h[1], "ms")))) for i, t, h in LAB_TASKS]

# (term EN · term MS, explanation EN, explanation MS), in the order in which the terms first appear in the notes
GLOSSARY = [
    ("base ten · asas sepuluh", "The base we use every day, with the digits from 0 to 9 and the place values 1, 10, 100, 1000, …", "Asas yang kita gunakan setiap hari, dengan digit dari 0 hingga 9 dan nilai tempat 1, 10, 100, 1000, …"),
    ("number base · asas nombor", f"The size of the groups used to count: in base {b}, every {b} in one place makes 1 in the next place to the left.", f"Saiz kumpulan yang digunakan untuk membilang: dalam asas {b}, setiap {b} pada satu tempat menjadi 1 pada tempat seterusnya di sebelah kiri."),
    ("collection process · proses pengumpulan", "Collecting objects in groups as big as the base, then collecting the groups, and so on: it gives the digits of the numeral.", "Mengumpulkan objek dalam kumpulan sebesar asas, kemudian mengumpulkan kumpulan itu pula, dan seterusnya: proses ini memberi digit bagi angka itu."),
    ("digit · digit", f"One of the symbols 0, 1, …, {b} − 1 that a numeral in base {b} is made of.", f"Salah satu simbol 0, 1, …, {b} − 1 yang membentuk angka dalam asas {b}."),
    ("numeral · angka", f"The written form of a number in a base, such as {N('2304', 5)}: digits only, with the base as a subscript.", f"Bentuk tulisan sesuatu nombor dalam suatu asas, seperti {N('2304', 5)}: digit sahaja, dengan asas sebagai subskrip."),
    ("base two · asas dua", "The base with only the digits 0 and 1, used by computers; its place values are 1, 2, 4, 8, 16, …", "Asas yang hanya mempunyai digit 0 dan 1, yang digunakan oleh komputer; nilai tempatnya ialah 1, 2, 4, 8, 16, …"),
    ("place value · nilai tempat", f"The value of a place in a numeral: {bp(0)}&nbsp;=&nbsp;1, {bp(1)}, {bp(2)}, … from the right.", f"Nilai bagi sesuatu tempat dalam angka: {bp(0)}&nbsp;=&nbsp;1, {bp(1)}, {bp(2)}, … dari kanan."),
    ("digit value · nilai digit", f"A digit multiplied by its place value: in {N('2304', 5)} the digit value of 3 is 3 × 25 = 75.", f"Hasil darab sesuatu digit dengan nilai tempatnya: dalam {N('2304', 5)}, nilai digit bagi 3 ialah 3 × 25 = 75."),
    ("number value · nilai nombor", f"The sum of the digit values of a numeral, in base ten: {N('2304', 5)}&nbsp;=&nbsp;{N('329', 10)}.", f"Hasil tambah nilai digit sesuatu angka, dalam asas sepuluh: {N('2304', 5)}&nbsp;=&nbsp;{N('329', 10)}."),
    ("expanded form · bentuk cerakinan", f"A number written as the sum of its digit values, each digit times its place value: {N('2304', 5)}&nbsp;=&nbsp;2 × 5<sup>3</sup> + 3 × 5<sup>2</sup> + 0 × 5<sup>1</sup> + 4 × 5<sup>0</sup>.", f"Nombor yang ditulis sebagai hasil tambah nilai digitnya, iaitu setiap digit didarab dengan nilai tempatnya: {N('2304', 5)}&nbsp;=&nbsp;2 × 5<sup>3</sup> + 3 × 5<sup>2</sup> + 0 × 5<sup>1</sup> + 4 × 5<sup>0</sup>."),
    ("quotient · hasil bahagi", "The whole-number result of a division: 45 ÷ 2 gives the quotient 22.", "Hasil pembahagian dalam nombor bulat: 45 ÷ 2 memberi hasil bahagi 22."),
    ("remainder · baki", "What is left over after a division: 45&nbsp;÷&nbsp;2&nbsp;=&nbsp;22 remainder 1.", "Nilai yang tinggal selepas pembahagian: 45&nbsp;÷&nbsp;2&nbsp;=&nbsp;22 baki 1."),
    ("repeated division · pembahagian berulang", "Dividing by the base again and again until the quotient is 0; the remainders, read from the bottom up, are the digits.", "Membahagi dengan asas berulang kali sehingga hasil bahagi menjadi 0; baki yang dibaca dari bawah ke atas ialah digitnya."),
    ("base eight · asas lapan", "The base with the digits from 0 to 7. Because 8 = 2<sup>3</sup>, three digits of base two make one digit of base eight.", "Asas dengan digit dari 0 hingga 7. Oleh sebab 8 = 2<sup>3</sup>, tiga digit asas dua membentuk satu digit asas lapan."),
    ("grouping in threes · mengumpulkan tiga-tiga digit", "Splitting the digits of a base-two numeral into groups of three from the right, to convert it to base eight; in pairs for base four.", "Membahagikan digit angka asas dua kepada kumpulan tiga digit dari kanan, untuk menukarkannya kepada asas lapan; dua-dua digit bagi asas empat."),
    ("column form · bentuk lazim", "Numbers written one under another, with the digits of each place in one column, to be added or subtracted from the right.", "Nombor yang ditulis satu di bawah yang lain, dengan digit setiap tempat dalam satu lajur, untuk ditambah atau ditolak bermula dari kanan."),
    ("regroup · mengumpul semula", "In addition, carrying 1 to the next column when a column reaches the base; in subtraction, borrowing 1 from the next column, which is worth the base in this one.", "Dalam penambahan, membawa 1 ke lajur seterusnya apabila jumlah sesuatu lajur mencapai asas; dalam penolakan, mengambil 1 daripada lajur seterusnya, yang bernilai asas itu dalam lajur ini."),
]
GLOSSARY = [(tie(t), tie(one(e, "en")), tie(one(m, "ms"))) for t, e, m in GLOSSARY]


def short_notes(A):
    return ('<div class="snbody">'
            + H3(f"Base {b}", f"Asas {b}")
            + LI([(f"Digits 0, 1, …, {b} − 1, never {b} itself", f"Digit 0, 1, …, {b} − 1; tiada digit {b}"),
                  (f"Place values from the right: 1, {b}, {bp(2)}, {bp(3)}, …", f"Nilai tempat dari kanan: 1, {b}, {bp(2)}, {bp(3)}, …"),
                  (f"Read digit by digit: {N('43', 5)} is “four three base five”", f"Baca digit demi digit: {N('43', 5)} dibaca “empat tiga asas lima”")])
            + H3("Values", "Nilai")
            + LI([("Digit value = digit × place value", "Nilai digit = digit × nilai tempat"),
                  (f"Number value = sum of the digit values: {N('2304', 5)}&nbsp;=&nbsp;250 + 75 + 0 + 4&nbsp;=&nbsp;{N('329', 10)}", f"Nilai nombor = hasil tambah nilai digit: {N('2304', 5)}&nbsp;=&nbsp;250 + 75 + 0 + 4&nbsp;=&nbsp;{N('329', 10)}")])
            + H3(f"Base ten to base {b}", f"Asas sepuluh kepada asas {b}")
            + OL([(f"Divide by {b} until the quotient is 0", f"Bahagi dengan {b} sehingga hasil bahagi menjadi 0"),
                  ("Read the remainders from the bottom up", "Baca baki dari bawah ke atas"),
                  ("Check by converting back", "Semak dengan menukar semula")])
            + H3("One base to another", "Satu asas kepada asas lain")
            + LI([("Through base ten", "Melalui asas sepuluh"),
                  ("Base 2 and base 8: groups of three from the right (4 2 1)", "Asas 2 dan asas 8: tiga-tiga digit dari kanan (4 2 1)"),
                  ("Base 2 and base 4: pairs (2 1); base 8 to base 4 through base 2", "Asas 2 dan asas 4: dua-dua digit (2 1); asas 8 kepada asas 4 melalui asas 2")])
            + H3("Add and subtract", "Tambah dan tolak")
            + LI([("Column form, from the right", "Bentuk lazim, bermula dari kanan"),
                  (f"Column total ≥ {b}: write total − {b}, regroup 1 to the left", f"Jumlah lajur ≥ {b}: tulis jumlah − {b}, kumpul semula 1 ke kiri"),
                  (f"A 1 regrouped from the left is worth {b}, not ten", f"1 yang dikumpul semula dari kiri bernilai {b}, bukan sepuluh")])
            + H3("Problems", "Masalah")
            + LI([("number value with place values → equation → every digit &lt; base → convert back", "nilai nombor dengan nilai tempat → persamaan → setiap digit &lt; asas → tukar semula")])
            + "</div>")


# class mode: what the teacher does with the page in one lesson (not tracked)
# one lesson of about 65 minutes: slides 1-5 (20), the Explorer (10), slides 6-8 (15), B1 and B3 (10, then 5 to discuss),
# the exit question (5); the rest of the chapter is in the plan's "After class"
INCLASS = [
    ("Slides 1–5 on the projector: the collection process, the digits of a base, place value, digit value and number value.", "Slides 1–5 pada projektor: proses pengumpulan, digit sesuatu asas, nilai tempat, nilai digit dan nilai nombor."),
    ("Explorer tab 1 on the full screen: the class says the numeral before each grouping, then the teacher groups the blocks.", "Tab 1 Explorer pada skrin penuh: kelas menyebut angkanya sebelum setiap pengumpulan, kemudian guru mengumpulkan blok."),
    ("Slides 6–8: repeated division, place values and grouping in threes. Then Exercises B1 and B3 with a set code, 10 minutes on the timer; answers discussed from the answer key.", "Slides 6–8: pembahagian berulang, nilai tempat dan pengumpulan tiga-tiga digit. Kemudian Latihan B1 dan B3 dengan kod set, 10 minit pada pemasa; jawapan dibincangkan daripada skema jawapan."),
    ("Close with the exit question of slide 12. Slides 9–11 (addition, subtraction, an unknown digit or base) and Exercises B6 to B8 are for the next lesson or for after class.", "Tutup pelajaran dengan soalan penutup pada slide 12. Slides 9–11 (penambahan, penolakan, digit atau asas yang tidak diketahui) dan Latihan B6 hingga B8 untuk pelajaran seterusnya atau selepas kelas."),
]
INCLASS = [(tie(one(e, "en")), tie(one(m, "ms"))) for e, m in INCLASS]

# ---- the scripted guide (Dr RJ): fixed steps, no chat. Evaluated in the page by shared/guide.js ----
# no pair of language spans inside another (see delang()): the notes, the examples, the short notes and the questions
_notes, _examples, _short_notes = notes, examples, short_notes


def notes(A):
    return [(i, e, m, delang(h)) for i, e, m, h in _notes(A)]


def examples(A):
    return [(i, e, m, delang(h)) for i, e, m, h in _examples(A)]


def short_notes(A):
    return delang(_short_notes(A))


QUICK = [delang(q) for q in QUICK]
RECALL = [delang(r) for r in RECALL]
ERRSPOT = delang(ERRSPOT)
EXAMPLES_INTRO = delang(EXAMPLES_INTRO)

GUIDE_JS = r"""
window.GUIDE = {
  hello: ["Hello, I am Dr RJ. I will take you through this chapter one step at a time. You decide the pace.", "Helo, saya Dr RJ. Saya akan membimbing anda melalui bab ini selangkah demi selangkah. Anda yang menentukan rentaknya."],
  done: ["You have finished every step of this chapter. Well done. Come back to the exercises with new numbers whenever you want more practice.", "Anda telah menyelesaikan semua langkah dalam bab ini. Syabas. Kembali ke latihan dengan nombor baharu bila‑bila masa anda mahu berlatih lagi."],
  steps: [
    { id: "recall", pose: "wave", go: "start/recall", target: "#recall",
      text: ["Let us begin with what you already know: place value in base ten, and the index 0. Answer both Recall questions on the Start tab.", "Mari kita mulakan dengan perkara yang anda sudah tahu: nilai tempat dalam asas sepuluh dan indeks sifar. Jawab kedua‑dua soalan Ingat semula pada tab Mula."],
      hint: ["Each question takes one try and is not graded. A wrong answer still shows you the explanation.", "Setiap soalan hanya satu cubaan dan tiada markah diberi. Jawapan yang salah tetap memaparkan penjelasan."],
      need: [{ state: function (S) { return !!(S.qc.r1 && S.qc.r2); } }] },
    { id: "n1", pose: "explain", go: "notes/n1", target: "#n1",
      text: ["Read Notes §1: the same 23 marbles collected in tens and in fives. Answer its Quick check, do the Explorer task in its box, then tick “Mark this section as read”.", "Baca Nota §1: 23 biji guli yang sama dikumpulkan dalam kumpulan sepuluh dan kumpulan lima. Jawab Semak pantas di dalamnya, buat tugasan Explorer dalam kotaknya, kemudian tandakan kotak “Tandakan seksyen ini sebagai sudah dibaca”."],
      hint: ["In base 5 a place holds from 0 to 4 blocks only. Five blocks in one place always make one group in the next place.", "Dalam asas 5, bilangan blok pada satu tempat hanya dari 0 hingga 4. Lima blok pada satu tempat sentiasa menjadi satu kumpulan pada tempat seterusnya."],
      need: [{ state: function (S) { return !!(S.read.n1 && S.lab.group); } }] },
    { id: "n2", pose: "present", go: "notes/n2", target: "#n2",
      text: ["Read §2 on place value, digit value and number value. Do the Explorer task in its box, then mark the section as read.", "Baca §2 tentang nilai tempat, nilai digit dan nilai nombor. Buat tugasan Explorer dalam kotaknya, kemudian tandakan seksyen itu sebagai sudah dibaca."],
      hint: ["In base 3 the place values are 1, 3, 9 and 27. Which one is the first to need a fourth column?", "Dalam asas 3, nilai tempatnya ialah 1, 3, 9 dan 27. Nilai yang manakah yang pertama memerlukan lajur keempat?"],
      need: [{ state: function (S) { return !!(S.read.n2 && S.lab.place); } }] },
    { id: "b1", pose: "think", go: "exercises/b1", target: "#b1",
      text: ["Your turn. In Exercises, answer B1 until every field is marked&nbsp;✓.", "Giliran anda. Dalam Latihan, jawab B1 sehingga setiap ruang ditanda&nbsp;✓."],
      hint: ["Find the place value first; the digit value is the digit times the place value. Example 1 answers the same three questions for 3021<sub><span class='vh'> base </span>4</sub>.", "Cari nilai tempat dahulu; nilai digit ialah hasil darab digit dengan nilai tempat. Contoh 1 menjawab tiga soalan yang sama bagi 3021<sub><span class='vh'> asas </span>4</sub>."],
      need: [{ state: function (S) { return !!(S.ex.chk.b1 && S.ex.chk.b1.ok); } }] },
    { id: "n3", pose: "explain", go: "notes/n3", target: "#n3",
      text: ["Read §3 on changing a base-ten number to another base. Do the Explorer task in its box, then mark the section as read.", "Baca §3 tentang cara menukar nombor asas sepuluh kepada asas lain. Buat tugasan Explorer dalam kotaknya, kemudian tandakan seksyen itu sebagai sudah dibaca."],
      hint: ["The first remainder is the ones digit. That is why the remainders are read from the bottom up.", "Baki pertama ialah digit sa. Sebab itulah baki dibaca dari bawah ke atas."],
      need: [{ state: function (S) { return !!(S.read.n3 && S.lab.ladder); } }] },
    { id: "n4", pose: "present", go: "notes/n4", target: "#n4",
      text: ["Read §4: going through base ten, and the shortcut between base two and base eight. Do its Explorer task and mark the section as read.", "Baca §4: penukaran melalui asas sepuluh, dan jalan pintas antara asas dua dengan asas lapan. Buat tugasan Explorer di dalamnya dan tandakan seksyen itu sebagai sudah dibaca."],
      hint: ["Group in threes from the right, never from the left, and fill the last group with zeros in front.", "Kumpulkan tiga‑tiga digit dari kanan, bukan dari kiri, dan lengkapkan kumpulan terakhir dengan sifar di hadapannya."],
      need: [{ state: function (S) { return !!(S.read.n4 && S.lab.octal); } }] },
    { id: "x2", pose: "tablet", go: "examples/x2", target: "#x2",
      text: ["See two conversions written out in full. Open Example 2 and reveal its steps one at a time, to the end.", "Lihat dua penukaran yang ditulis dengan lengkap. Buka Contoh 2 dan tunjukkan langkahnya satu demi satu, hingga habis."],
      hint: ["Try each step on paper before you reveal it.", "Cuba setiap langkah di atas kertas sebelum anda membukanya."],
      need: [{ state: function (S) { return !!S.read.x2; } }] },
    { id: "b3", pose: "think", go: "exercises/b3", target: "#b3",
      text: ["Now convert a number yourself: answer B3 until it is marked&nbsp;✓.", "Sekarang tukarkan satu nombor sendiri: jawab B3 sehingga ditanda&nbsp;✓."],
      hint: ["Divide by the new base until the quotient is 0, and read the remainders upward. Type the digits; the base after them may be left out.", "Bahagi dengan asas baharu sehingga hasil bahagi menjadi 0, dan baca baki dari bawah ke atas. Taip digitnya; asas selepas digit itu boleh ditinggalkan."],
      need: [{ state: function (S) { return !!(S.ex.chk.b3 && S.ex.chk.b3.ok); } }] },
    { id: "n5", pose: "explain", go: "notes/n5", target: "#n5",
      text: ["Read §5 on addition and subtraction. Do both Explorer tasks in its box, then mark the section as read.", "Baca §5 tentang penambahan dan penolakan. Buat kedua‑dua tugasan Explorer dalam kotaknya, kemudian tandakan seksyen itu sebagai sudah dibaca."],
      hint: ["A 1 regrouped from the next column is worth the base, here 5, not ten.", "1 yang dikumpul semula daripada lajur seterusnya bernilai asas itu, iaitu 5 di sini, bukan sepuluh."],
      need: [{ state: function (S) { return !!(S.read.n5 && S.lab.add && S.lab.sub); } }] },
    { id: "b6", pose: "ok", go: "exercises/b6", target: "#b6",
      text: ["Practise both operations: answer B6 until both fields are marked&nbsp;✓.", "Berlatih dengan kedua‑dua operasi: jawab B6 sehingga kedua‑dua ruang ditanda&nbsp;✓."],
      hint: ["Example 3 sets out one addition and one subtraction in full. Check each answer through base ten.", "Contoh 3 menunjukkan satu penambahan dan satu penolakan dengan lengkap. Semak setiap jawapan melalui asas sepuluh."],
      need: [{ state: function (S) { return !!(S.ex.chk.b6 && S.ex.chk.b6.ok); } }] },
    { id: "n6", pose: "present", go: "notes/n6", target: "#n6",
      text: ["Read §6 on solving problems, then work through Example 4 to its last step.", "Baca §6 tentang penyelesaian masalah, kemudian ikuti Contoh 4 hingga langkah terakhirnya."],
      hint: ["An answer can be a digit only if it is less than the base. Use this to check.", "Sesuatu jawapan hanya boleh menjadi digit jika nilainya kurang daripada asas. Gunakan syarat ini untuk menyemak."],
      need: [{ state: function (S) { return !!(S.read.n6 && S.read.x4); } }] },
    { id: "b8", pose: "think", go: "exercises/b8", target: "#b8",
      text: ["Now a packing problem of your own: solve B8 until every field is marked&nbsp;✓.", "Sekarang satu masalah pembungkusan untuk anda: selesaikan B8 sehingga setiap ruang ditanda&nbsp;✓."],
      hint: ["The number of objects in a packet, of packets in a box and of boxes in a carton is the same. That number is the base.", "Bilangan objek dalam satu paket, bilangan paket dalam satu kotak dan bilangan kotak dalam satu karton adalah sama. Bilangan itulah asasnya."],
      need: [{ state: function (S) { return !!(S.ex.chk.b8 && S.ex.chk.b8.ok); } }] },
    { id: "c1", pose: "arms-crossed", go: "exercises/c1", target: "#c1",
      text: ["Can you catch a mistake? In Part C, find the line that contains the slip.", "Bolehkah anda mengesan kesilapan? Dalam Bahagian C, cari baris yang mengandungi kesilapan."],
      hint: ["Convert the pupil’s answer back to base ten. Is it still 52?", "Tukarkan semula jawapan murid itu kepada asas sepuluh. Adakah nilainya masih 52?"],
      need: [{ state: function (S) { return !!S.ex.chk.c1; } }] },
    { id: "cando", pose: "thumbs-up", go: "start/cando", target: "#cando",
      text: ["Last step: rate yourself honestly on each line of the can-do checklist.", "Langkah terakhir: nilai diri anda dengan jujur pada setiap baris senarai semak kendiri."],
      hint: ["“Without notes” is the examination condition. Choose it only when you are sure.", "“Tanpa nota” ialah keadaan peperiksaan. Pilih hanya apabila anda yakin."],
      need: [{ state: function (S) { for (var i = 1; i <= 6; i++) if (S.cando["c" + i] == null) return false; return true; } }] }
  ]
};
"""
