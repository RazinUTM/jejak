# SPDX-License-Identifier: CC-BY-NC-SA-4.0
# Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia
"""Content of Form 4 Chapter 1: Quadratic Functions and Equations in One Variable (KSSM Mathematics, SPM 1449).

Written from the mathematics for this site, in English and in Malay. The textbook and the DSKP were used for scope
and sequence only: no sentence, worked example, exercise, answer or figure is copied from them or from any
examination paper. In Malay the mathematical terms are the ones of the KSSM syllabus (punca, pekali, paksi simetri),
because pupils answer the SPM paper in that vocabulary.

Curriculum tags: SK 1.1, SP 1.1.1 to 1.1.8. The wording of each standard below is a paraphrase; the codes and the
wording are to be checked against the official DSKP before release (see DESIGN.md, "Not yet verified").
"""
from sitelib import *

x, x2, fx = "<i>x</i>", "<i>x</i><sup>2</sup>", "<i>f</i>(<i>x</i>)"
GEN = f"<i>a</i>{x2} + <i>b</i>{x} + <i>c</i>"

PART = {
    "id": "t4b01", "slug": "t4/bab-01", "form": 4, "ch": 1,
    "title": ("Quadratic Functions and Equations in One Variable", "Fungsi dan Persamaan Kuadratik dalam Satu Pemboleh Ubah"),
    "sub": ("Quadratic expressions, the graph of a quadratic function and what a, b and c do to it, forming a quadratic equation from a situation, roots by factorisation, sketching graphs and solving problems.",
            "Ungkapan kuadratik, graf fungsi kuadratik dan kesan a, b dan c terhadapnya, membentuk persamaan kuadratik daripada situasi, punca melalui pemfaktoran, melakar graf dan menyelesaikan masalah."),
    "covers": ("One content standard, SK 1.1, with eight learning standards (SP 1.1.1 to 1.1.8). The chapter starts from what a quadratic expression is and ends with problems whose answer must make sense in the situation.",
               "Satu standard kandungan, SK 1.1, dengan lapan standard pembelajaran (SP 1.1.1 hingga 1.1.8). Bab ini bermula dengan maksud ungkapan kuadratik dan berakhir dengan masalah yang jawapannya mesti munasabah bagi situasi itu."),
    "minutes": {"n1": 6, "n2": 8, "n3": 7, "n4": 6, "n5": 9, "n6": 8},
    "target_min": 60,
    "lab": {"id": "quad", "file": "../../labs/quad.html", "name": "Quadratic Explorer", "name_ms": "Explorer Kuadratik", "inclass": "axis",
            # the Explorer tab's "What to do" ({n}: the number of tasks) and its line for the projector on the Start tab
            "todo": ("Move <i>a</i>, <i>b</i> and <i>c</i> and watch the graph. Say what you expect before you move a slider, then do the {n} tasks. On a phone, open the Explorer in its own tab.",
                     "Gerakkan <i>a</i>, <i>b</i> dan <i>c</i> dan perhatikan graf. Nyatakan jangkaan anda sebelum mengubah sebarang nilai, kemudian buat {n} tugasan. Di telefon, buka Explorer dalam tab baharu."),
            "class": ("full screen; “Predict first” hides the graph until the class has answered.", "skrin penuh; “Ramal dahulu” menyembunyikan graf sehingga kelas menjawab.")},
    "recall_title": ("Recall: from Form 2", "Ingat semula: dari Tingkatan 2"),
    "eqs": "t4b01", "figs": "t4b01", "gen": "t4b01",
    # the page around the content (src/tools/build_chapter.py): the content standard, the example SP code of the screen
    # guide, how a Part B answer is typed, and the words suggested when a search of the page finds nothing
    "sk": "1.1", "sp_example": "1.1.6",
    "typing": ("A fraction is typed as 3/2, a negative number as -3.", "Pecahan ditaip sebagai 3/2, nombor negatif sebagai -3."),
    "search_eg": ("root or axis", "punca atau paksi"),
}

EQS = {
    "gen": r"ax^2 + bx + c, \qquad a \neq 0",
    "func": r"f(x) = ax^2 + bx + c, \qquad a \neq 0",
    "axis": r"x = -\dfrac{b}{2a}",
    "mid": r"x = \dfrac{x_1 + x_2}{2}",
    "geneq": r"ax^2 + bx + c = 0, \qquad a \neq 0",
    "zero_en": r"(x - p)(x - q) = 0 \quad\Longrightarrow\quad x = p \ \ \text{or} \ \ x = q",
    "zero_ms": r"(x - p)(x - q) = 0 \quad\Longrightarrow\quad x = p \ \ \text{atau} \ \ x = q",
}

# DSKP map: (code, what it asks for (paraphrased) EN, MS, where it is served (route, label EN, label MS))
DSKP = [
    ("1.1.1", "Identify a quadratic expression in one variable and describe its features.", "Mengenal pasti ungkapan kuadratik dalam satu pemboleh ubah dan menerangkan ciri-cirinya.", "notes/n1", "Notes §1 · A1, B1", "Nota §1 · A1, B1"),
    ("1.1.2", "Recognise a quadratic function as a many-to-one relation and describe its features.", "Mengenal pasti fungsi kuadratik sebagai hubungan banyak kepada satu dan menerangkan ciri-cirinya.", "notes/n2", "Notes §2 · A2, B2", "Nota §2 · A2, B2"),
    ("1.1.3", "Investigate and generalise how a, b and c change the graph of f(x) = ax² + bx + c.", "Menyiasat dan membuat generalisasi tentang kesan a, b dan c terhadap graf f(x) = ax² + bx + c.", "notes/n3", "Notes §3 · Explorer · A3, A4, B3", "Nota §3 · Explorer · A3, A4, B3"),
    ("1.1.4", "Form a quadratic function from a situation and relate it to a quadratic equation.", "Membentuk fungsi kuadratik daripada situasi dan menghubungkannya dengan persamaan kuadratik.", "notes/n4", "Notes §4 · Example 4 · B8", "Nota §4 · Contoh 4 · B8"),
    ("1.1.5", "Explain what the roots of a quadratic equation mean.", "Menerangkan maksud punca suatu persamaan kuadratik.", "notes/n5", "Notes §5 · A5, B6", "Nota §5 · A5, B6"),
    ("1.1.6", "Find the roots of a quadratic equation by factorisation.", "Menentukan punca persamaan kuadratik dengan kaedah pemfaktoran.", "notes/n5", "Notes §5 · Example 2 · A6, B4, B5, C1", "Nota §5 · Contoh 2 · A6, B4, B5, C1"),
    ("1.1.7", "Sketch the graph of a quadratic function.", "Melakar graf fungsi kuadratik.", "notes/n6", "Notes §6 · Example 3 · B7", "Nota §6 · Contoh 3 · B7"),
    ("1.1.8", "Solve problems that involve quadratic equations.", "Menyelesaikan masalah yang melibatkan persamaan kuadratik.", "notes/n6", "Notes §6 · Example 4 · B8", "Nota §6 · Contoh 4 · B8"),
]

OUTCOMES = [
    ("say whether an expression is a quadratic expression in one variable, and name <i>a</i>, <i>b</i> and <i>c</i>", "menyatakan sama ada suatu ungkapan ialah ungkapan kuadratik dalam satu pemboleh ubah, dan menyatakan nilai <i>a</i>, <i>b</i> dan <i>c</i>"),
    ("describe the graph of a quadratic function: its shape, its axis of symmetry and its maximum or minimum point", "menerangkan graf fungsi kuadratik: bentuk, paksi simetri dan titik maksimum atau minimumnya"),
    ("predict how the graph changes when <i>a</i>, <i>b</i> or <i>c</i> changes", "meramal perubahan graf apabila <i>a</i>, <i>b</i> atau <i>c</i> berubah"),
    ("form a quadratic equation from a situation and write it in the general form", "membentuk persamaan kuadratik daripada situasi dan menulisnya dalam bentuk am"),
    ("explain what a root is, and find the roots by factorisation", "menerangkan maksud punca, dan menentukan punca dengan kaedah pemfaktoran"),
    ("sketch the graph of a quadratic function and solve a problem, keeping only the answer that fits", "melakar graf fungsi kuadratik dan menyelesaikan masalah, dengan mengambil jawapan yang sesuai sahaja"),
]

# can-do checklist, each item at a performance level (TP) of the DSKP scale; the wording is this site's own
CANDO = [
    (TP(1) + "I can pick out the quadratic expressions in one variable from a list.", TP(1) + "Saya boleh memilih ungkapan kuadratik dalam satu pemboleh ubah daripada satu senarai."),
    (TP(2) + "I can state <i>a</i>, <i>b</i> and <i>c</i>, and say from <i>a</i> whether the graph has a maximum or a minimum point.", TP(2) + "Saya boleh menyatakan <i>a</i>, <i>b</i> dan <i>c</i>, dan menentukan daripada <i>a</i> sama ada graf mempunyai titik maksimum atau minimum."),
    (TP(3) + "I can solve a quadratic equation by factorisation and check each root by substitution.", TP(3) + "Saya boleh menyelesaikan persamaan kuadratik dengan pemfaktoran dan menyemak setiap punca melalui penggantian."),
    (TP(4) + "I can sketch the graph of a quadratic function showing its shape, intercepts, axis of symmetry and turning point.", TP(4) + "Saya boleh melakar graf fungsi kuadratik yang menunjukkan bentuk, pintasan, paksi simetri dan titik pusingan."),
    (TP(5) + "I can turn a situation into a quadratic equation, solve it, and reject the root that does not fit.", TP(5) + "Saya boleh menukar suatu situasi kepada persamaan kuadratik, menyelesaikannya, dan menolak punca yang tidak sesuai."),
    (TP(6) + "I can explain my method to a friend and find the mistake in a wrong solution.", TP(6) + "Saya boleh menerangkan kaedah saya kepada rakan dan mencari kesilapan dalam penyelesaian yang salah."),
]

RECALL = [
    QC("r1", f"Expand {M('(' + x + ' + 3)(' + x + ' − 5)')}.", f"Kembangkan {M('(' + x + ' + 3)(' + x + ' − 5)')}.",
       [("a", M(f"{x2} − 2{x} − 15"), M(f"{x2} − 2{x} − 15")), ("b", M(f"{x2} + 2{x} − 15"), M(f"{x2} + 2{x} − 15")), ("c", M(f"{x2} − 15"), M(f"{x2} − 15"))], "a",
       f"Multiply each term of the first bracket by each term of the second: {M(x2 + ' − 5' + x + ' + 3' + x + ' − 15 = ' + x2 + ' − 2' + x + ' − 15')}. Factorisation in this chapter is this step done backwards.",
       f"Darabkan setiap sebutan dalam kurungan pertama dengan setiap sebutan dalam kurungan kedua: {M(x2 + ' − 5' + x + ' + 3' + x + ' − 15 = ' + x2 + ' − 2' + x + ' − 15')}. Pemfaktoran dalam bab ini ialah langkah ini secara songsang."),
    QC("r2", f"Factorise {M(x2 + ' − 9')}.", f"Faktorkan {M(x2 + ' − 9')}.",
       [("a", M(f"({x} − 3)<sup>2</sup>"), M(f"({x} − 3)<sup>2</sup>")), ("b", M(f"({x} − 3)({x} + 3)"), M(f"({x} − 3)({x} + 3)")), ("c", M(f"({x} − 9)({x} + 1)"), M(f"({x} − 9)({x} + 1)"))], "b",
       f"A difference of two squares: {M(x2 + ' − 3<sup>2</sup> = (' + x + ' − 3)(' + x + ' + 3)')}. Expand your answer to check it.",
       f"Beza dua kuasa dua: {M(x2 + ' − 3<sup>2</sup> = (' + x + ' − 3)(' + x + ' + 3)')}. Kembangkan jawapan anda untuk menyemaknya."),
]


def EQB(A, key_en, key_ms, label=None):
    """A displayed equation that contains a word: one rendering per language."""
    return A.eq(key_en, label).replace('class="eqrow"', 'class="eqrow en"', 1) + A.eq(key_ms, label).replace('class="eqrow"', 'class="eqrow ms"', 1)


def TBL(head, rows, cls="rco"):
    h = "".join(f"<th>{B(e, m)}</th>" for e, m in head)
    b = "".join("<tr>" + "".join(f"<td>{c if isinstance(c, str) else B(*c)}</td>" for c in r) + "</tr>" for r in rows)
    return f'<div class="tbl"><table class="{cls}"><tr>{h}</tr>{b}</table></div>'


YES, NO = ("yes", "ya"), ("no", "tidak")


def notes(A):
    n1 = (SP("1.1.1")
          + P(f"Look at {M(x2 + ' + 5' + x + ' + 6')}. It has one letter, {x}, and the highest power of {x} is 2. An expression like this is called a quadratic expression in one variable.",
              f"Perhatikan {M(x2 + ' + 5' + x + ' + 6')}. Ungkapan ini mempunyai satu huruf, {x}, dan kuasa tertinggi {x} ialah 2. Ungkapan seperti ini dinamakan ungkapan kuadratik dalam satu pemboleh ubah.")
          + DEF("Quadratic expression in one variable", "Ungkapan kuadratik dalam satu pemboleh ubah",
                f"An expression that can be written in the general form {M(GEN)}, where <i>a</i>, <i>b</i> and <i>c</i> are constants, <i>a</i> ≠ 0, and {x} is the variable.",
                f"Ungkapan yang boleh ditulis dalam bentuk am {M(GEN)}, dengan <i>a</i>, <i>b</i> dan <i>c</i> ialah pemalar, <i>a</i> ≠ 0, dan {x} ialah pemboleh ubah.")
          + A.eq("gen", "1.1")
          + H3("Three things to check", "Tiga perkara untuk disemak")
          + OL([("There is only one variable.", "Hanya ada satu pemboleh ubah."),
                ("The highest power of the variable is 2.", "Kuasa tertinggi pemboleh ubah ialah 2."),
                (f"Every power of the variable is a whole number: 0, 1 or 2. A term such as {M(FR('1', x))} or {M('√' + x)} is not allowed.", f"Setiap kuasa pemboleh ubah ialah nombor bulat: 0, 1 atau 2. Sebutan seperti {M(FR('1', x))} atau {M('√' + x)} tidak dibenarkan.")])
          + TBL([("Expression", "Ungkapan"), ("Quadratic in one variable?", "Kuadratik dalam satu pemboleh ubah?"), ("Why", "Sebab")],
                [(M(f"3{x2} − 7"), YES, (f"one variable, highest power 2; the term in {x} is missing, so <i>b</i> = 0", f"satu pemboleh ubah, kuasa tertinggi 2; tiada sebutan {x}, maka <i>b</i> = 0")),
                 (M("5 − 2<i>t</i> + <i>t</i><sup>2</sup>"), YES, ("the order of the terms does not matter: it is <i>t</i><sup>2</sup> − 2<i>t</i> + 5", "susunan sebutan tidak penting: ungkapan ini ialah <i>t</i><sup>2</sup> − 2<i>t</i> + 5")),
                 (M(f"{x2} + 2{x}<i>y</i>"), NO, (f"two variables, {x} and <i>y</i>", f"dua pemboleh ubah, {x} dan <i>y</i>")),
                 (M(f"4{x} + 9"), NO, ("the highest power is 1: a linear expression", "kuasa tertinggi ialah 1: ungkapan linear")),
                 (M(f"{x}<sup>3</sup> − {x2}"), NO, ("the highest power is 3", "kuasa tertinggi ialah 3")),
                 (M(f"{x2} + {FR('3', x)}"), NO, (f"{M(FR('3', x))} is 3{x}<sup>−1</sup>: the power −1 is not a whole number 0, 1 or 2", f"{M(FR('3', x))} ialah 3{x}<sup>−1</sup>: kuasa −1 bukan nombor bulat 0, 1 atau 2"))])
          + H3("The values of <i>a</i>, <i>b</i> and <i>c</i>", "Nilai <i>a</i>, <i>b</i> dan <i>c</i>")
          + SB(P(f"<i>a</i> is the coefficient of {x2}, <i>b</i> is the coefficient of {x}, and <i>c</i> is the constant. Write the expression in the general form first, and keep the sign in front of each term. In {M('7 − 3' + x2 + ' + 4' + x)}, the general form is {M('−3' + x2 + ' + 4' + x + ' + 7')}, so <i>a</i> = −3, <i>b</i> = 4 and <i>c</i> = 7.",
                 f"<i>a</i> ialah pekali bagi {x2}, <i>b</i> ialah pekali bagi {x}, dan <i>c</i> ialah pemalar. Tulis ungkapan dalam bentuk am dahulu, dan kekalkan tanda di hadapan setiap sebutan. Bagi {M('7 − 3' + x2 + ' + 4' + x)}, bentuk amnya ialah {M('−3' + x2 + ' + 4' + x + ' + 7')}, maka <i>a</i> = −3, <i>b</i> = 4 dan <i>c</i> = 7.")
               + P(f"<i>b</i> and <i>c</i> may be 0, but <i>a</i> may not: without the term {M('<i>a</i>' + x2)} the expression is no longer quadratic.",
                   f"<i>b</i> dan <i>c</i> boleh bernilai 0, tetapi <i>a</i> tidak boleh: tanpa sebutan {M('<i>a</i>' + x2)}, ungkapan itu bukan lagi kuadratik."))
          + QC("q1", "Which of these is a quadratic expression in one variable?", "Yang manakah ungkapan kuadratik dalam satu pemboleh ubah?",
               [("a", M("2<i>m</i><sup>2</sup> − 5<i>m</i> + " + FR("1", "<i>m</i>")), M("2<i>m</i><sup>2</sup> − 5<i>m</i> + " + FR("1", "<i>m</i>"))), ("b", M("9 − <i>k</i><sup>2</sup>"), M("9 − <i>k</i><sup>2</sup>")), ("c", M("<i>p</i><sup>2</sup> + 3<i>q</i>"), M("<i>p</i><sup>2</sup> + 3<i>q</i>"))], "b",
               "9 − <i>k</i><sup>2</sup> has one variable and its highest power is 2 (<i>a</i> = −1, <i>b</i> = 0, <i>c</i> = 9). The first has a power −1; the third has two variables.",
               "9 − <i>k</i><sup>2</sup> mempunyai satu pemboleh ubah dan kuasa tertingginya ialah 2 (<i>a</i> = −1, <i>b</i> = 0, <i>c</i> = 9). Yang pertama mempunyai kuasa −1; yang ketiga mempunyai dua pemboleh ubah.")
          + KP([(f"General form: {M(GEN)}, <i>a</i> ≠ 0.", f"Bentuk am: {M(GEN)}, <i>a</i> ≠ 0."),
                ("One variable; highest power 2; powers 0, 1 or 2 only.", "Satu pemboleh ubah; kuasa tertinggi 2; kuasa 0, 1 atau 2 sahaja."),
                ("A missing term has the coefficient 0. Each term keeps its sign.", "Sebutan yang tiada mempunyai pekali 0. Setiap sebutan mengekalkan tandanya.")]))

    n2 = (SP("1.1.2")
          + P(f"A quadratic function gives one value, {fx}, for every value of {x} that goes in.", f"Fungsi kuadratik memberi satu nilai, {fx}, bagi setiap nilai {x} yang dimasukkan.")
          + A.eq("func", "1.2")
          + H3("A many-to-one relation", "Hubungan banyak kepada satu")
          + P(f"For {M(fx + ' = ' + x2 + ' − 2' + x + ' − 3')}, both {M('<i>f</i>(−2) = 5')} and {M('<i>f</i>(4) = 5')}. Two different inputs share one output, so a quadratic function is a many-to-one relation. The opposite never happens: one input never gives two outputs.",
              f"Bagi {M(fx + ' = ' + x2 + ' − 2' + x + ' − 3')}, {M('<i>f</i>(−2) = 5')} dan {M('<i>f</i>(4) = 5')} juga. Dua input yang berbeza berkongsi satu output, maka fungsi kuadratik ialah hubungan banyak kepada satu. Keadaan sebaliknya tidak pernah berlaku: satu input tidak pernah memberi dua output.")
          + A.fig("many", "Two different values of <i>x</i> give the same value of <i>f</i>(<i>x</i>). The two points are equally far from the line <i>x</i> = 1.", "Dua nilai <i>x</i> yang berbeza memberi nilai <i>f</i>(<i>x</i>) yang sama. Kedua-dua titik itu sama jauh dari garis <i>x</i> = 1.")
          + SB(P("On the graph, a vertical line cuts the curve at one point only, but a horizontal line can cut it at two points.", "Pada graf, garis mencancang memotong lengkung pada satu titik sahaja, tetapi garis mengufuk boleh memotongnya pada dua titik."))
          + H3("The shape of the graph", "Bentuk graf")
          + P("The graph of a quadratic function is a smooth curve called a parabola. The sign of <i>a</i> decides which way it opens.", "Graf fungsi kuadratik ialah lengkung licin yang dinamakan parabola. Tanda <i>a</i> menentukan arah bukaannya.")
          + A.fig("shapes", "<i>a</i> &gt; 0: the graph has the shape ∪ and a minimum point. <i>a</i> &lt; 0: the graph has the shape ∩ and a maximum point.", "<i>a</i> &gt; 0: graf berbentuk ∪ dan mempunyai titik minimum. <i>a</i> &lt; 0: graf berbentuk ∩ dan mempunyai titik maksimum.")
          + H3("The axis of symmetry", "Paksi simetri")
          + P("The vertical line through the maximum or minimum point is the axis of symmetry: the curve on one side is the mirror image of the curve on the other side.", "Garis mencancang yang melalui titik maksimum atau minimum ialah paksi simetri: lengkung di satu sisi ialah imej cermin bagi lengkung di sisi yang satu lagi.")
          + A.eq("axis", "1.3")
          + P(f"Two points of the graph at the same height, at {M('<i>x</i><sub>1</sub>')} and {M('<i>x</i><sub>2</sub>')}, are equally far from the axis, so the axis passes midway between them:",
              f"Dua titik pada graf yang sama tinggi, pada {M('<i>x</i><sub>1</sub>')} dan {M('<i>x</i><sub>2</sub>')}, adalah sama jauh dari paksi itu, maka paksi itu melalui titik tengah antara kedua-duanya:")
          + A.eq("mid", "1.4")
          + OK("With numbers", "Contoh dengan nombor",
               f"{M(fx + ' = ' + x2 + ' − 2' + x + ' − 3')}: <i>a</i> = 1 is positive, so the shape is ∪. Axis of symmetry: {M(x + ' = −' + FR('(−2)', '2(1)') + ' = 1')}, the same as {M(FR('−2 + 4', '2') + ' = 1')}. Minimum value: {M('<i>f</i>(1) = 1 − 2 − 3 = −4')}. Minimum point: (1, −4).",
               f"{M(fx + ' = ' + x2 + ' − 2' + x + ' − 3')}: <i>a</i> = 1 adalah positif, maka bentuknya ∪. Paksi simetri: {M(x + ' = −' + FR('(−2)', '2(1)') + ' = 1')}, sama seperti {M(FR('−2 + 4', '2') + ' = 1')}. Nilai minimum: {M('<i>f</i>(1) = 1 − 2 − 3 = −4')}. Titik minimum: (1, −4).")
          + QC("q2", f"The graph of {M(fx + ' = −2' + x2 + ' + 8' + x + ' + 1')} has", f"Graf {M(fx + ' = −2' + x2 + ' + 8' + x + ' + 1')} mempunyai",
               [("a", f"a minimum point; axis of symmetry {M(x + ' = 2')}", f"titik minimum; paksi simetri {M(x + ' = 2')}"), ("b", f"a maximum point; axis of symmetry {M(x + ' = 2')}", f"titik maksimum; paksi simetri {M(x + ' = 2')}"), ("c", f"a maximum point; axis of symmetry {M(x + ' = −2')}", f"titik maksimum; paksi simetri {M(x + ' = −2')}")], "b",
               f"<i>a</i> = −2 is negative: the shape is ∩, with a maximum point. {M(x + ' = −' + FR('8', '2(−2)') + ' = 2')}: two negative signs make the answer positive.",
               f"<i>a</i> = −2 adalah negatif: bentuknya ∩, dengan titik maksimum. {M(x + ' = −' + FR('8', '2(−2)') + ' = 2')}: dua tanda negatif menjadikan jawapan positif.")
          + TRY("flip")
          + KP([("A quadratic function is a many-to-one relation.", "Fungsi kuadratik ialah hubungan banyak kepada satu."),
                ("<i>a</i> &gt; 0: shape ∪, minimum point. <i>a</i> &lt; 0: shape ∩, maximum point.", "<i>a</i> &gt; 0: bentuk ∪, titik minimum. <i>a</i> &lt; 0: bentuk ∩, titik maksimum."),
                (f"Axis of symmetry: {M(x + ' = −' + FR('<i>b</i>', '2<i>a</i>'))}, or midway between two points at the same height.", f"Paksi simetri: {M(x + ' = −' + FR('<i>b</i>', '2<i>a</i>'))}, atau titik tengah antara dua titik yang sama tinggi.")]))

    n3 = (SP("1.1.3")
          + P(f"Each of the three constants in {M(fx + ' = ' + GEN)} does one job. Change one at a time and watch the graph.", f"Setiap pemalar dalam {M(fx + ' = ' + GEN)} mempunyai satu peranan. Ubah satu demi satu dan perhatikan graf.")
          + A.fig("abc", "Left: <i>a</i> sets the direction and the width. Middle: with <i>a</i> = 1, <i>b</i> moves the axis of symmetry. Right: <i>c</i> is where the graph cuts the <i>y</i>-axis.", "Kiri: <i>a</i> menentukan arah dan lebar. Tengah: dengan <i>a</i> = 1, <i>b</i> menggerakkan paksi simetri. Kanan: <i>c</i> ialah tempat graf memotong paksi-<i>y</i>.")
          + TBL([("Constant", "Pemalar"), ("What it does to the graph", "Kesannya terhadap graf")],
                [("<i>a</i>", ("Its sign gives the shape: ∪ when positive, ∩ when negative. Its size gives the width: the further <i>a</i> is from 0, the narrower the curve; the closer to 0, the wider.", "Tandanya menentukan bentuk: ∪ apabila positif, ∩ apabila negatif. Saiznya menentukan lebar: semakin jauh <i>a</i> dari 0, semakin sempit lengkung; semakin hampir dengan 0, semakin lebar.")),
                 ("<i>b</i>", (f"Together with <i>a</i>, it places the axis of symmetry, {M(x + ' = −' + FR('<i>b</i>', '2<i>a</i>'))}. When <i>b</i> = 0 the axis is the <i>y</i>-axis.", f"Bersama-sama <i>a</i>, <i>b</i> menentukan kedudukan paksi simetri, {M(x + ' = −' + FR('<i>b</i>', '2<i>a</i>'))}. Apabila <i>b</i> = 0, paksi simetri ialah paksi-<i>y</i>.")),
                 ("<i>c</i>", (f"It is the <i>y</i>-intercept, because {M('<i>f</i>(0) = <i>c</i>')}. Changing <i>c</i> moves the whole graph up or down without changing its shape.", f"<i>c</i> ialah pintasan-<i>y</i>, kerana {M('<i>f</i>(0) = <i>c</i>')}. Mengubah <i>c</i> menggerakkan seluruh graf ke atas atau ke bawah tanpa mengubah bentuknya."))], "rco wide")
          + H3("Which side of the <i>y</i>-axis?", "Di sebelah kiri atau kanan paksi-<i>y</i>?")
          + SB(P("The side on which the axis of symmetry lies depends on the signs of <i>a</i> and <i>b</i> together.", "Kedudukan paksi simetri bergantung pada tanda <i>a</i> dan <i>b</i> secara bersama.")
               + TBL([("Signs of <i>a</i> and <i>b</i>", "Tanda <i>a</i> dan <i>b</i>"), ("Axis of symmetry", "Paksi simetri"), ("Example", "Contoh")],
                     [(("the same", "sama"), ("to the left of the <i>y</i>-axis", "di sebelah kiri paksi-<i>y</i>"), M(f"{x2} + 4{x}: &nbsp; {x} = −2")),
                      (("different", "berlainan"), ("to the right of the <i>y</i>-axis", "di sebelah kanan paksi-<i>y</i>"), M(f"{x2} − 4{x}: &nbsp; {x} = 2")),
                      (("<i>b</i> = 0", "<i>b</i> = 0"), ("on the <i>y</i>-axis", "pada paksi-<i>y</i>"), M(f"{x2} + 3: &nbsp; {x} = 0"))]))
          + NOTE("A common slip", "Kesilapan lazim",
                 f"“A positive <i>b</i> moves the graph to the right.” Not so: with <i>a</i> = 1 and <i>b</i> = 4 the axis is {M(x + ' = −2')}, on the left. Use {M(x + ' = −' + FR('<i>b</i>', '2<i>a</i>'))} instead of guessing.",
                 f"“<i>b</i> yang positif menggerakkan graf ke kanan.” Ini tidak benar: dengan <i>a</i> = 1 dan <i>b</i> = 4, paksinya ialah {M(x + ' = −2')}, di sebelah kiri. Gunakan {M(x + ' = −' + FR('<i>b</i>', '2<i>a</i>'))}, jangan meneka.")
          + QC("q3", f"The axis of symmetry of {M(fx + ' = ' + x2 + ' + 6' + x + ' + 2')} lies", f"Paksi simetri bagi {M(fx + ' = ' + x2 + ' + 6' + x + ' + 2')} terletak",
               [("a", "to the left of the <i>y</i>-axis", "di sebelah kiri paksi-<i>y</i>"), ("b", "to the right of the <i>y</i>-axis", "di sebelah kanan paksi-<i>y</i>"), ("c", "on the <i>y</i>-axis", "pada paksi-<i>y</i>")], "a",
               f"<i>a</i> = 1 and <i>b</i> = 6 have the same sign: {M(x + ' = −' + FR('6', '2(1)') + ' = −3')}, to the left.", f"<i>a</i> = 1 dan <i>b</i> = 6 sama tanda: {M(x + ' = −' + FR('6', '2(1)') + ' = −3')}, di sebelah kiri.")
          + TRY("width yint axis")
          + KP([("<i>a</i>: direction (sign) and width (size).", "<i>a</i>: arah (tanda) dan lebar (saiz)."),
                ("<i>b</i>: with <i>a</i>, the position of the axis of symmetry.", "<i>b</i>: bersama <i>a</i>, kedudukan paksi simetri."),
                ("<i>c</i>: the <i>y</i>-intercept; the graph moves up or down.", "<i>c</i>: pintasan-<i>y</i>; graf bergerak ke atas atau ke bawah.")]))

    n4 = (SP("1.1.4")
          + P(f"A rectangular vegetable plot is {x} m wide, and its length is 5 m more than its width.", f"Sebuah batas sayur berbentuk segi empat tepat mempunyai lebar {x} m, dan panjangnya 5 m lebih daripada lebarnya.")
          + A.fig("plot", "The width is <i>x</i> m, so the length is (<i>x</i> + 5) m.", "Lebarnya <i>x</i> m, maka panjangnya (<i>x</i> + 5) m.")
          + H3("First a function", "Mula-mula satu fungsi")
          + P(f"Area = width × length, so the area in m<sup>2</sup> is {M('<i>A</i>(' + x + ') = ' + x + '(' + x + ' + 5) = ' + x2 + ' + 5' + x)}. This is a quadratic function: every width gives one area.",
              f"Luas = lebar × panjang, maka luas dalam m<sup>2</sup> ialah {M('<i>A</i>(' + x + ') = ' + x + '(' + x + ' + 5) = ' + x2 + ' + 5' + x)}. Ini ialah fungsi kuadratik: setiap lebar memberi satu luas.")
          + H3("Then an equation", "Kemudian satu persamaan")
          + P(f"Now we are told that the area is 84 m<sup>2</sup>. The function is given a value: {M(x2 + ' + 5' + x + ' = 84')}. Moving every term to the left gives a quadratic equation in the general form, {M(x2 + ' + 5' + x + ' − 84 = 0')}.",
              f"Sekarang kita diberitahu bahawa luasnya ialah 84 m<sup>2</sup>. Fungsi itu diberi satu nilai: {M(x2 + ' + 5' + x + ' = 84')}. Memindahkan semua sebutan ke sebelah kiri menghasilkan persamaan kuadratik dalam bentuk am, {M(x2 + ' + 5' + x + ' − 84 = 0')}.")
          + A.eq("geneq", "1.5")
          + TBL([("", ""), ("Quadratic function", "Fungsi kuadratik"), ("Quadratic equation", "Persamaan kuadratik")],
                [(("Looks like", "Rupa"), M(f"{fx} = {x2} + 5{x}"), M(f"{x2} + 5{x} − 84 = 0")),
                 (("It says", "Maksud"), ("an output for every input", "satu output bagi setiap input"), ("a question: which values of <i>x</i> make this true?", "satu soalan: nilai <i>x</i> yang manakah menjadikannya benar?")),
                 (("On a graph", "Pada graf"), ("the whole curve", "seluruh lengkung"), ("at most two points of the curve", "selebih-lebihnya dua titik pada lengkung"))], "rco wide")
          + H3("Four steps from words to an equation", "Empat langkah daripada ayat kepada persamaan")
          + OL([("Choose the unknown and name it with a letter. Say its unit.", "Pilih anu dan namakannya dengan satu huruf. Nyatakan unitnya."),
                ("Write the other quantities in terms of that letter.", "Tulis kuantiti lain dalam sebutan huruf itu."),
                ("Use the relation in the sentence (an area, a product, a total) to write an equation.", "Gunakan hubungan dalam ayat (luas, hasil darab, jumlah) untuk menulis persamaan."),
                ("Expand, then write the equation in the general form.", "Kembangkan, kemudian tulis persamaan dalam bentuk am.")])
          + QC("q4", f"The product of a number {x} and a number 3 more than it is 40. In the general form, the equation is", f"Hasil darab suatu nombor {x} dengan nombor yang 3 lebih daripadanya ialah 40. Dalam bentuk am, persamaannya ialah",
               [("a", M(f"{x2} + 3{x} − 40 = 0"), M(f"{x2} + 3{x} − 40 = 0")), ("b", M(f"{x2} + 3{x} + 40 = 0"), M(f"{x2} + 3{x} + 40 = 0")), ("c", M(f"2{x} + 3 = 40"), M(f"2{x} + 3 = 40"))], "a",
               f"{M(x + '(' + x + ' + 3) = 40')} expands to {M(x2 + ' + 3' + x + ' = 40')}; subtracting 40 from both sides gives −40 on the left. The third option adds the numbers instead of multiplying them.",
               f"{M(x + '(' + x + ' + 3) = 40')} dikembangkan menjadi {M(x2 + ' + 3' + x + ' = 40')}; menolak 40 daripada kedua-dua belah memberi −40 di sebelah kiri. Pilihan ketiga menambah nombor itu, bukan mendarabnya.")
          + KP([("A function gives an output for every input; an equation asks which inputs make it true.", "Fungsi memberi output bagi setiap input; persamaan bertanya input yang manakah menjadikannya benar."),
                (f"General form of a quadratic equation: {M(GEN + ' = 0')}, <i>a</i> ≠ 0.", f"Bentuk am persamaan kuadratik: {M(GEN + ' = 0')}, <i>a</i> ≠ 0."),
                ("Unknown → other quantities → relation → general form.", "Anu → kuantiti lain → hubungan → bentuk am.")]))

    n5 = (SP("1.1.5", "1.1.6")
          + DEF("Root", "Punca", "A root of a quadratic equation is a value of the variable that satisfies the equation: when it is substituted, the two sides are equal.", "Punca suatu persamaan kuadratik ialah nilai pemboleh ubah yang memuaskan persamaan itu: apabila digantikan, kedua-dua belah persamaan adalah sama.")
          + P(f"Test three values in {M(x2 + ' + 5' + x + ' − 84 = 0')}:", f"Uji tiga nilai dalam {M(x2 + ' + 5' + x + ' − 84 = 0')}:")
          + TBL([(x, x), (f"{x2} + 5{x} − 84", f"{x2} + 5{x} − 84"), ("Root?", "Punca?")],
                [("7", "49 + 35 − 84 = 0", YES), ("−12", "144 − 60 − 84 = 0", YES), ("5", "25 + 25 − 84 = −34", NO)])
          + H3("Roots on the graph", "Punca pada graf")
          + P(f"The roots of {M(GEN + ' = 0')} are the <i>x</i>-coordinates of the points where the graph of {M(fx + ' = ' + GEN)} meets the <i>x</i>-axis, because {fx} = 0 there.",
              f"Punca bagi {M(GEN + ' = 0')} ialah koordinat-<i>x</i> bagi titik persilangan graf {M(fx + ' = ' + GEN)} dengan paksi-<i>x</i>, kerana {fx} = 0 di situ.")
          + A.fig("roots", "The graph can meet the <i>x</i>-axis at two points, touch it at one point, or miss it.", "Graf boleh memotong paksi-<i>x</i> pada dua titik, menyentuhnya pada satu titik, atau tidak menyentuhnya langsung.")
          + H3("Solving by factorisation", "Menyelesaikan dengan pemfaktoran")
          + P("The method rests on one fact: a product is zero only when one of its factors is zero.", "Kaedah ini berasaskan satu fakta: hasil darab bernilai sifar hanya apabila salah satu faktornya sifar.")
          + EQB(A, "zero_en", "zero_ms", "1.6")
          + OL([("Write the equation in the general form: 0 on the right.", "Tulis persamaan dalam bentuk am: 0 di sebelah kanan."),
                ("Factorise the left side.", "Faktorkan sebelah kiri."),
                ("Make each factor equal to 0 and solve.", "Samakan setiap faktor dengan 0 dan selesaikan."),
                ("Check each root by substitution.", "Semak setiap punca melalui penggantian.")], "steps")
          + OK("<i>a</i> = 1", "<i>a</i> = 1",
               f"{M(x2 + ' + 5' + x + ' − 84 = 0')}. Two numbers with product −84 and sum 5 are 12 and −7, so {M('(' + x + ' + 12)(' + x + ' − 7) = 0')}, and {M(x + ' = −12')} or {M(x + ' = 7')}.",
               f"{M(x2 + ' + 5' + x + ' − 84 = 0')}. Dua nombor dengan hasil darab −84 dan hasil tambah 5 ialah 12 dan −7, maka {M('(' + x + ' + 12)(' + x + ' − 7) = 0')}, dan {M(x + ' = −12')} atau {M(x + ' = 7')}.")
          + OK("<i>a</i> ≠ 1", "<i>a</i> ≠ 1",
               f"{M('2' + x2 + ' − 5' + x + ' − 3 = 0')}. Try brackets that start with 2{x} and {x}, and end with factors of −3, until the middle term is −5{x}: {M('(2' + x + ' + 1)(' + x + ' − 3) = 0')}. So {M('2' + x + ' + 1 = 0')} or {M(x + ' − 3 = 0')}, giving {M(x + ' = −' + FR('1', '2'))} or {M(x + ' = 3')}.",
               f"{M('2' + x2 + ' − 5' + x + ' − 3 = 0')}. Cuba kurungan yang bermula dengan 2{x} dan {x}, dan berakhir dengan faktor bagi −3, sehingga sebutan tengah menjadi −5{x}: {M('(2' + x + ' + 1)(' + x + ' − 3) = 0')}. Maka {M('2' + x + ' + 1 = 0')} atau {M(x + ' − 3 = 0')}, iaitu {M(x + ' = −' + FR('1', '2'))} atau {M(x + ' = 3')}.")
          + NOTE("Two traps", "Dua perangkap",
                 f"1. Do not divide both sides by {x}. From {M(x2 + ' = 4' + x)}, dividing gives only {M(x + ' = 4')} and loses the root 0. Write {M(x2 + ' − 4' + x + ' = 0')}, then {M(x + '(' + x + ' − 4) = 0')}: {M(x + ' = 0')} or {M(x + ' = 4')}.<br>2. The zero rule needs a zero. {M('(' + x + ' − 1)(' + x + ' − 2) = 6')} does not give {M(x + ' − 1 = 6')}. Expand, write the general form, then factorise again.",
                 f"1. Jangan bahagi kedua-dua belah dengan {x}. Daripada {M(x2 + ' = 4' + x)}, pembahagian hanya memberi {M(x + ' = 4')} dan menghilangkan punca 0. Tulis {M(x2 + ' − 4' + x + ' = 0')}, kemudian {M(x + '(' + x + ' − 4) = 0')}: {M(x + ' = 0')} atau {M(x + ' = 4')}.<br>2. Petua hasil darab sifar memerlukan sifar. {M('(' + x + ' − 1)(' + x + ' − 2) = 6')} tidak memberi {M(x + ' − 1 = 6')}. Kembangkan, tulis bentuk am, kemudian faktorkan semula.")
          + QC("q5", f"The roots of {M(x2 + ' − 9' + x + ' = 0')} are", f"Punca bagi {M(x2 + ' − 9' + x + ' = 0')} ialah",
               [("a", "9 only", "9 sahaja"), ("b", "0 and 9", "0 dan 9"), ("c", "3 and −3", "3 dan −3")], "b",
               f"{M(x + '(' + x + ' − 9) = 0')}, so {M(x + ' = 0')} or {M(x + ' = 9')}. “3 and −3” are the roots of {M(x2 + ' − 9 = 0')}, a different equation.",
               f"{M(x + '(' + x + ' − 9) = 0')}, maka {M(x + ' = 0')} atau {M(x + ' = 9')}. “3 dan −3” ialah punca bagi {M(x2 + ' − 9 = 0')}, persamaan yang berlainan.")
          + TRY("roots touch")
          + KP([("A root satisfies the equation; on the graph it is an <i>x</i>-intercept.", "Punca memuaskan persamaan; pada graf, punca ialah pintasan-<i>x</i>."),
                ("General form → factorise → each factor = 0 → check.", "Bentuk am → faktorkan → setiap faktor = 0 → semak."),
                (f"Never divide by {x}; never use the zero rule when the right side is not 0.", f"Jangan sekali-kali bahagi dengan {x}; jangan gunakan petua hasil darab sifar apabila sebelah kanan bukan 0.")]))

    n6 = (SP("1.1.7", "1.1.8")
          + P("A sketch is not drawn to scale and needs no graph paper, but it must show the features that identify the graph.", "Lakaran tidak dilukis mengikut skala dan tidak memerlukan kertas graf, tetapi mesti menunjukkan ciri-ciri utama graf itu.")
          + H3(f"Sketching {M(fx + ' = −' + x2 + ' + 2' + x + ' + 8')}", f"Melakar {M(fx + ' = −' + x2 + ' + 2' + x + ' + 8')}")
          + OL([("Shape: <i>a</i> = −1 is negative, so ∩ with a maximum point.", "Bentuk: <i>a</i> = −1 adalah negatif, maka ∩ dengan titik maksimum."),
                (f"<i>y</i>-intercept: {M('<i>f</i>(0) = 8')}.", f"Pintasan-<i>y</i>: {M('<i>f</i>(0) = 8')}."),
                (f"<i>x</i>-intercepts: {M('−' + x2 + ' + 2' + x + ' + 8 = 0')}, that is {M(x2 + ' − 2' + x + ' − 8 = 0')}, so {M('(' + x + ' − 4)(' + x + ' + 2) = 0')}: {M(x + ' = 4')} or {M(x + ' = −2')}.", f"Pintasan-<i>x</i>: {M('−' + x2 + ' + 2' + x + ' + 8 = 0')}, iaitu {M(x2 + ' − 2' + x + ' − 8 = 0')}, maka {M('(' + x + ' − 4)(' + x + ' + 2) = 0')}: {M(x + ' = 4')} atau {M(x + ' = −2')}."),
                (f"Axis of symmetry: midway between the <i>x</i>-intercepts, {M(x + ' = ' + FR('−2 + 4', '2') + ' = 1')}.", f"Paksi simetri: di tengah-tengah dua pintasan-<i>x</i>, {M(x + ' = ' + FR('−2 + 4', '2') + ' = 1')}."),
                (f"Maximum point: {M('<i>f</i>(1) = −1 + 2 + 8 = 9')}, so (1, 9).", f"Titik maksimum: {M('<i>f</i>(1) = −1 + 2 + 8 = 9')}, maka (1, 9)."),
                ("Draw a smooth curve through the points and label them.", "Lukis lengkung licin melalui titik-titik itu dan labelkannya.")], "steps")
          + A.fig("sketch", "The finished sketch: shape, intercepts, axis of symmetry and maximum point.", "Lakaran yang siap: bentuk, pintasan, paksi simetri dan titik maksimum.")
          + H3("Solving a problem", "Menyelesaikan masalah")
          + P(f"Back to the vegetable plot of §4: {M(x2 + ' + 5' + x + ' − 84 = 0')} gives {M(x + ' = 7')} or {M(x + ' = −12')}. The equation has two roots, but the situation has one answer: a width cannot be negative, so {M(x + ' = 7')}. The plot is 7 m wide and 12 m long. Look back: 7 × 12 = 84 ✓.",
              f"Kembali kepada batas sayur dalam §4: {M(x2 + ' + 5' + x + ' − 84 = 0')} memberi {M(x + ' = 7')} atau {M(x + ' = −12')}. Persamaan itu mempunyai dua punca, tetapi situasi itu mempunyai satu jawapan: lebar tidak boleh negatif, maka {M(x + ' = 7')}. Batas itu 7 m lebar dan 12 m panjang. Semak semula: 7 × 12 = 84 ✓.")
          + NOTE("Before you write the final answer", "Sebelum menulis jawapan akhir",
                 "Read the question again. A length, a time or a number of objects cannot be negative, and the answer needs its unit. Say why you reject a root.",
                 "Baca soalan sekali lagi. Panjang, masa atau bilangan objek tidak boleh negatif, dan jawapan memerlukan unitnya. Nyatakan sebab anda menolak sesuatu punca.")
          + QC("q6", f"The side of a square is {x} cm, and {M(x2 + ' − 3' + x + ' − 10 = 0')}. The side is", f"Panjang sisi sebuah segi empat sama ialah {x} cm, dan {M(x2 + ' − 3' + x + ' − 10 = 0')}. Panjang sisinya ialah",
               [("a", "5 cm", "5 cm"), ("b", "2 cm", "2 cm"), ("c", "5 cm or 2 cm", "5 cm atau 2 cm")], "a",
               f"{M('(' + x + ' − 5)(' + x + ' + 2) = 0')} gives {M(x + ' = 5')} or {M(x + ' = −2')}. A side cannot be −2 cm, so the side is 5 cm.", f"{M('(' + x + ' − 5)(' + x + ' + 2) = 0')} memberi {M(x + ' = 5')} atau {M(x + ' = −2')}. Sisi tidak boleh −2 cm, maka sisinya 5 cm.")
          + KP([("A sketch shows: shape, <i>y</i>-intercept, <i>x</i>-intercepts, axis of symmetry, maximum or minimum point.", "Lakaran menunjukkan: bentuk, pintasan-<i>y</i>, pintasan-<i>x</i>, paksi simetri, titik maksimum atau minimum."),
                ("The axis of symmetry is midway between the <i>x</i>-intercepts.", "Paksi simetri berada di tengah-tengah dua pintasan-<i>x</i>."),
                ("In a problem, keep only the root that fits the situation, and check it.", "Dalam masalah, ambil punca yang sesuai dengan situasi sahaja, kemudian semak jawapan itu.")]))

    return [("n1", "Quadratic expressions in one variable", "Ungkapan kuadratik dalam satu pemboleh ubah", n1),
            ("n2", "Quadratic functions and their graphs", "Fungsi kuadratik dan grafnya", n2),
            ("n3", "What <i>a</i>, <i>b</i> and <i>c</i> do to the graph", "Kesan <i>a</i>, <i>b</i> dan <i>c</i> terhadap graf", n3),
            ("n4", "From a situation to a quadratic equation", "Daripada situasi kepada persamaan kuadratik", n4),
            ("n5", "Roots, and solving by factorisation", "Punca, dan penyelesaian dengan pemfaktoran", n5),
            ("n6", "Sketching graphs and solving problems", "Melakar graf dan menyelesaikan masalah", n6)]


EXAMPLES_INTRO = (P("Each example is set out the way a full answer is set out: what is given, what is required, the steps, then a check. Try the question on paper first, then open the steps one at a time.",
                    "Setiap contoh disusun seperti jawapan penuh: apa yang diberi, apa yang dikehendaki, langkah-langkah, kemudian semakan. Cuba soalan itu di atas kertas dahulu, kemudian buka langkah satu demi satu.", "lead")
                  + f'<p class="slipnote">{B("The marks beside the steps are suggestions", "Markah di sisi langkah ialah cadangan")} {UNVER}: '
                  + B("K = method, N = value, P = knowledge. They show where marks are usually earned; they are not an official scheme.", "K = kaedah, N = nilai, P = pengetahuan. Markah ini menunjukkan tempat markah biasanya diperoleh; ia bukan skema rasmi.") + "</p>")


def XQ(en, ms):
    return f'<div class="given xq">{B(en, ms)}</div>'


def examples(A):
    y = "<i>y</i>"
    e1 = ("<h2>" + B("Example 1 · Is it a quadratic expression?", "Contoh 1 · Adakah ia ungkapan kuadratik?") + "</h2>" + SP("1.1.1")
          + XQ(f"Determine whether each expression is a quadratic expression in one variable. For each one that is, state the values of <i>a</i>, <i>b</i> and <i>c</i>.<br>(i) {M('6 − ' + x2)} &nbsp; (ii) {M('2<i>p</i><sup>2</sup> + 3<i>q</i> − 1')} &nbsp; (iii) {M(y + '(' + y + ' − 4)')}",
               f"Tentukan sama ada setiap ungkapan berikut ialah ungkapan kuadratik dalam satu pemboleh ubah. Bagi yang ya, nyatakan nilai <i>a</i>, <i>b</i> dan <i>c</i>.<br>(i) {M('6 − ' + x2)} &nbsp; (ii) {M('2<i>p</i><sup>2</sup> + 3<i>q</i> − 1')} &nbsp; (iii) {M(y + '(' + y + ' − 4)')}")
          + GIVEN(("three expressions", "tiga ungkapan"), ("yes or no for each, with a reason; <i>a</i>, <i>b</i>, <i>c</i> where it is quadratic", "ya atau tidak bagi setiap satu, dengan sebab; <i>a</i>, <i>b</i>, <i>c</i> jika kuadratik"))
          + XSTEP(1, "(i): check and write the general form", "(i): semak dan tulis bentuk am", "P1 N1",
                  P(f"One variable, {x}; highest power 2. Yes. In the general form, {M('−' + x2 + ' + 0' + x + ' + 6')}: <i>a</i> = −1, <i>b</i> = 0, <i>c</i> = 6.", f"Satu pemboleh ubah, {x}; kuasa tertinggi 2. Ya. Dalam bentuk am, {M('−' + x2 + ' + 0' + x + ' + 6')}: <i>a</i> = −1, <i>b</i> = 0, <i>c</i> = 6."))
          + XSTEP(2, "(ii): count the variables", "(ii): kira bilangan pemboleh ubah", "P1",
                  P("Two variables, <i>p</i> and <i>q</i>. No: it is not an expression in one variable.", "Dua pemboleh ubah, <i>p</i> dan <i>q</i>. Tidak: ungkapan ini bukan dalam satu pemboleh ubah."))
          + XSTEP(3, "(iii): expand before deciding", "(iii): kembangkan sebelum membuat keputusan", "K1 N1",
                  P(f"{M(y + '(' + y + ' − 4) = ' + y + '<sup>2</sup> − 4' + y)}. One variable; highest power 2. Yes: <i>a</i> = 1, <i>b</i> = −4, <i>c</i> = 0.", f"{M(y + '(' + y + ' − 4) = ' + y + '<sup>2</sup> − 4' + y)}. Satu pemboleh ubah; kuasa tertinggi 2. Ya: <i>a</i> = 1, <i>b</i> = −4, <i>c</i> = 0."))
          + '<div class="xafter">' + ANS("(i) yes: −1, 0, 6. (ii) no. (iii) yes: 1, −4, 0.", "(i) ya: −1, 0, 6. (ii) tidak. (iii) ya: 1, −4, 0.")
          + CHK("An expression in brackets must be expanded first: its form may hide the squared term.", "Ungkapan dalam kurungan mesti dikembangkan dahulu: bentuknya boleh menyembunyikan sebutan kuasa dua.")
          + SCHEME([("(i) recognised, with a reason", "(i) dikenal pasti, dengan sebab", "P1"), ("(i) <i>a</i>, <i>b</i>, <i>c</i>", "(i) <i>a</i>, <i>b</i>, <i>c</i>", "N1"), ("(ii) rejected, with a reason", "(ii) ditolak, dengan sebab", "P1"), ("(iii) expanded", "(iii) dikembangkan", "K1"), ("(iii) <i>a</i>, <i>b</i>, <i>c</i>", "(iii) <i>a</i>, <i>b</i>, <i>c</i>", "N1")], 5) + "</div>")

    e2 = ("<h2>" + B("Example 2 · Solve by factorisation", "Contoh 2 · Selesaikan dengan pemfaktoran") + "</h2>" + SP("1.1.6")
          + XQ(f"Solve the quadratic equation {M('3' + x2 + ' + 7' + x + ' = 6')}.", f"Selesaikan persamaan kuadratik {M('3' + x2 + ' + 7' + x + ' = 6')}.")
          + GIVEN((M(f"3{x2} + 7{x} = 6"), M(f"3{x2} + 7{x} = 6")), ("the two roots", "dua punca"))
          + XSTEP(1, "Write the general form", "Tulis bentuk am", "K1", P(f"Subtract 6 from both sides: {M('3' + x2 + ' + 7' + x + ' − 6 = 0')}.", f"Tolak 6 daripada kedua-dua belah: {M('3' + x2 + ' + 7' + x + ' − 6 = 0')}."))
          + XSTEP(2, "Factorise", "Faktorkan", "K1",
                  P(f"The brackets start with 3{x} and {x}. The last numbers multiply to −6. Trying −2 and 3: the middle term is {M('9' + x + ' − 2' + x + ' = 7' + x)} ✓. So {M('(3' + x + ' − 2)(' + x + ' + 3) = 0')}.",
                    f"Kurungan bermula dengan 3{x} dan {x}. Hasil darab nombor terakhir ialah −6. Cuba −2 dan 3: sebutan tengah ialah {M('9' + x + ' − 2' + x + ' = 7' + x)} ✓. Maka {M('(3' + x + ' − 2)(' + x + ' + 3) = 0')}."))
          + XSTEP(3, "Each factor equals zero", "Setiap faktor sama dengan sifar", "N1 N1",
                  P(f"{M('3' + x + ' − 2 = 0')} gives {M(x + ' = ' + FR('2', '3'))}; {M(x + ' + 3 = 0')} gives {M(x + ' = −3')}.", f"{M('3' + x + ' − 2 = 0')} memberi {M(x + ' = ' + FR('2', '3'))}; {M(x + ' + 3 = 0')} memberi {M(x + ' = −3')}."))
          + '<div class="xafter">' + ANS(f"{M(x + ' = ' + FR('2', '3'))} or {M(x + ' = −3')}", f"{M(x + ' = ' + FR('2', '3'))} atau {M(x + ' = −3')}")
          + CHK(f"{M(x + ' = −3')}: 3(9) + 7(−3) = 27 − 21 = 6 ✓. {M(x + ' = ' + FR('2', '3'))}: {M('3(' + FR('4', '9') + ') + 7(' + FR('2', '3') + ') = ' + FR('4', '3') + ' + ' + FR('14', '3') + ' = 6')} ✓.",
                f"{M(x + ' = −3')}: 3(9) + 7(−3) = 27 − 21 = 6 ✓. {M(x + ' = ' + FR('2', '3'))}: {M('3(' + FR('4', '9') + ') + 7(' + FR('2', '3') + ') = ' + FR('4', '3') + ' + ' + FR('14', '3') + ' = 6')} ✓.")
          + SCHEME([("general form", "bentuk am", "K1"), ("correct factors", "faktor yang betul", "K1"), ("each root", "setiap punca", "N1 N1")], 4) + "</div>")

    e3 = ("<h2>" + B("Example 3 · Sketch the graph", "Contoh 3 · Lakar graf") + "</h2>" + SP("1.1.7")
          + XQ(f"Sketch the graph of {M(fx + ' = ' + x2 + ' − 6' + x + ' + 5')}. Show the intercepts, the axis of symmetry and the turning point.", f"Lakar graf {M(fx + ' = ' + x2 + ' − 6' + x + ' + 5')}. Tunjukkan pintasan, paksi simetri dan titik pusingan.")
          + GIVEN((M(f"{fx} = {x2} − 6{x} + 5"), M(f"{fx} = {x2} − 6{x} + 5")), ("a labelled sketch", "lakaran berlabel"))
          + XSTEP(1, "Shape and <i>y</i>-intercept", "Bentuk dan pintasan-<i>y</i>", "P1", P(f"<i>a</i> = 1 is positive: shape ∪, minimum point. {M('<i>f</i>(0) = 5')}: the graph cuts the <i>y</i>-axis at 5.", f"<i>a</i> = 1 adalah positif: bentuk ∪, titik minimum. {M('<i>f</i>(0) = 5')}: graf memotong paksi-<i>y</i> pada 5."))
          + XSTEP(2, "<i>x</i>-intercepts", "Pintasan-<i>x</i>", "K1 N1", P(f"{M(x2 + ' − 6' + x + ' + 5 = 0')}, so {M('(' + x + ' − 1)(' + x + ' − 5) = 0')}: {M(x + ' = 1')} or {M(x + ' = 5')}.", f"{M(x2 + ' − 6' + x + ' + 5 = 0')}, maka {M('(' + x + ' − 1)(' + x + ' − 5) = 0')}: {M(x + ' = 1')} atau {M(x + ' = 5')}."))
          + XSTEP(3, "Axis of symmetry and minimum point", "Paksi simetri dan titik minimum", "N1", P(f"{M(x + ' = ' + FR('1 + 5', '2') + ' = 3')}. {M('<i>f</i>(3) = 9 − 18 + 5 = −4')}: the minimum point is (3, −4).", f"{M(x + ' = ' + FR('1 + 5', '2') + ' = 3')}. {M('<i>f</i>(3) = 9 − 18 + 5 = −4')}: titik minimum ialah (3, −4)."))
          + XSTEP(4, "Draw and label", "Lukis dan labelkan", "N1", A.fig("sketch2", "The sketch of <i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> − 6<i>x</i> + 5.", "Lakaran <i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> − 6<i>x</i> + 5."))
          + '<div class="xafter">' + CHK(f"The formula gives the same axis: {M(x + ' = −' + FR('(−6)', '2(1)') + ' = 3')} ✓. The <i>y</i>-intercept 5 is above the minimum value −4, as a ∪ shape requires.", f"Rumus memberi paksi yang sama: {M(x + ' = −' + FR('(−6)', '2(1)') + ' = 3')} ✓. Pintasan-<i>y</i> 5 berada di atas nilai minimum −4, selaras dengan bentuk ∪.")
          + SCHEME([("shape ∪ and <i>y</i>-intercept 5", "bentuk ∪ dan pintasan-<i>y</i> 5", "P1"), ("solving <i>f</i>(<i>x</i>) = 0", "menyelesaikan <i>f</i>(<i>x</i>) = 0", "K1"), ("<i>x</i>-intercepts 1 and 5", "pintasan-<i>x</i> 1 dan 5", "N1"), ("minimum point (3, −4)", "titik minimum (3, −4)", "N1"), ("smooth curve through all the points, labelled", "lengkung licin melalui semua titik, berlabel", "N1")], 5) + "</div>")

    e4 = ("<h2>" + B("Example 4 · From a situation to an answer", "Contoh 4 · Daripada situasi kepada jawapan") + "</h2>" + SP("1.1.4", "1.1.8")
          + XQ("Aina cuts a rectangular piece of cardboard. Its length is 3 cm more than twice its width, and its area is 65 cm<sup>2</sup>. Find the width and the length of the cardboard.",
               "Aina memotong sekeping kadbod berbentuk segi empat tepat. Panjangnya 3 cm lebih daripada dua kali lebarnya, dan luasnya 65 cm<sup>2</sup>. Cari lebar dan panjang kadbod itu.")
          + GIVEN(("length = 2 × width + 3 (cm); area = 65 cm<sup>2</sup>", "panjang = 2 × lebar + 3 (cm); luas = 65 cm<sup>2</sup>"), ("the width and the length, in cm", "lebar dan panjang, dalam cm"))
          + XSTEP(1, "Name the unknown and form the equation", "Namakan anu dan bentukkan persamaan", "K1", P(f"Let the width be {x} cm. The length is {M('(2' + x + ' + 3)')} cm. Width × length = area: {M(x + '(2' + x + ' + 3) = 65')}.", f"Katakan lebar ialah {x} cm. Panjang ialah {M('(2' + x + ' + 3)')} cm. Lebar × panjang = luas: {M(x + '(2' + x + ' + 3) = 65')}."))
          + XSTEP(2, "General form", "Bentuk am", "K1", P(f"{M('2' + x2 + ' + 3' + x + ' − 65 = 0')}.", f"{M('2' + x2 + ' + 3' + x + ' − 65 = 0')}."))
          + XSTEP(3, "Factorise and solve", "Faktorkan dan selesaikan", "K1 N1", P(f"{M('(2' + x + ' + 13)(' + x + ' − 5) = 0')}, so {M(x + ' = −' + FR('13', '2'))} or {M(x + ' = 5')}.", f"{M('(2' + x + ' + 13)(' + x + ' − 5) = 0')}, maka {M(x + ' = −' + FR('13', '2'))} atau {M(x + ' = 5')}."))
          + XSTEP(4, "Choose the root that fits", "Pilih punca yang sesuai", "N1", P(f"A width cannot be negative, so {M(x + ' = 5')}. Width = 5 cm; length = 2(5) + 3 = 13 cm.", f"Lebar tidak boleh negatif, maka {M(x + ' = 5')}. Lebar = 5 cm; panjang = 2(5) + 3 = 13 cm."))
          + '<div class="xafter">' + ANS("Width 5 cm, length 13 cm.", "Lebar 5 cm, panjang 13 cm.")
          + CHK("5 × 13 = 65 ✓, and 13 is 3 more than twice 5 ✓.", "5 × 13 = 65 ✓, dan 13 ialah 3 lebih daripada dua kali 5 ✓.")
          + SCHEME([("equation from the situation", "persamaan daripada situasi", "K1"), ("general form", "bentuk am", "K1"), ("factorisation", "pemfaktoran", "K1"), ("both roots", "kedua-dua punca", "N1"), ("negative root rejected; width and length with unit", "punca negatif ditolak; lebar dan panjang dengan unit", "N1")], 5) + "</div>")

    return [("x1", "Is it a quadratic expression?", "Adakah ia ungkapan kuadratik?", e1), ("x2", "Solve by factorisation", "Selesaikan dengan pemfaktoran", e2),
            ("x3", "Sketch the graph", "Lakar graf", e3), ("x4", "From a situation to an answer", "Daripada situasi kepada jawapan", e4)]


# ---- Exercises: Part A (concepts), Part C (find the slip); Part B comes from shared/generators/t4b01.js ----
QUICK = [
    MCQ("a1", "Which of these is NOT a quadratic expression in one variable?", "Yang manakah BUKAN ungkapan kuadratik dalam satu pemboleh ubah?",
        [("a", M("4 − <i>m</i><sup>2</sup>"), M("4 − <i>m</i><sup>2</sup>")), ("b", M(f"{x2} + {FR('1', x)}"), M(f"{x2} + {FR('1', x)}")), ("c", M("2<i>k</i><sup>2</sup> + <i>k</i>"), M("2<i>k</i><sup>2</sup> + <i>k</i>"))], "b",
        f"{M(FR('1', x))} is {x}<sup>−1</sup>: the power is not 0, 1 or 2. The other two have one variable and highest power 2.", f"{M(FR('1', x))} ialah {x}<sup>−1</sup>: kuasanya bukan 0, 1 atau 2. Dua yang lain mempunyai satu pemboleh ubah dan kuasa tertinggi 2.", "1.1.1"),
    MCQ("a2", "Why is a quadratic function a many-to-one relation?", "Mengapakah fungsi kuadratik ialah hubungan banyak kepada satu?",
        [("a", f"One value of {x} gives two values of {fx}.", f"Satu nilai {x} memberi dua nilai {fx}."), ("b", f"Two different values of {x} can give the same value of {fx}.", f"Dua nilai {x} yang berbeza boleh memberi nilai {fx} yang sama."), ("c", f"Every value of {x} gives a different value of {fx}.", f"Setiap nilai {x} memberi nilai {fx} yang berbeza.")], "b",
        "Points at the same height on either side of the axis of symmetry have different inputs and one output. The first option would not be a function at all.", "Titik yang sama tinggi di kedua-dua belah paksi simetri mempunyai input yang berbeza dan satu output. Pilihan pertama bukan fungsi sama sekali.", "1.1.2"),
    MCQ("a3", f"In {M(fx + ' = ' + GEN)}, only <i>c</i> is made larger. The graph", f"Dalam {M(fx + ' = ' + GEN)}, hanya nilai <i>c</i> yang bertambah. Graf itu",
        [("a", "moves up, with the same shape", "bergerak ke atas, dengan bentuk yang sama"), ("b", "becomes narrower", "menjadi lebih sempit"), ("c", "turns upside down", "menjadi terbalik")], "a",
        "<i>c</i> is the <i>y</i>-intercept: every point rises by the same amount. Width and direction belong to <i>a</i>.", "<i>c</i> ialah pintasan-<i>y</i>: setiap titik naik dengan jumlah yang sama. Lebar dan arah ditentukan oleh <i>a</i>.", "1.1.3"),
    MCQ("a4", f"Compared with the graph of {M(fx + ' = ' + x2)}, the graph of {M('<i>g</i>(' + x + ') = 3' + x2)} is", f"Berbanding dengan graf {M(fx + ' = ' + x2)}, graf {M('<i>g</i>(' + x + ') = 3' + x2)} adalah",
        [("a", "wider", "lebih lebar"), ("b", "narrower", "lebih sempit"), ("c", "the same width, but higher", "sama lebar, tetapi lebih tinggi")], "b",
        f"For the same {x}, 3{x2} is three times as high as {x2}, so the curve rises faster and looks narrower. Both pass through the origin.", f"Bagi {x} yang sama, 3{x2} adalah tiga kali lebih tinggi daripada {x2}, maka lengkung naik lebih cepat dan kelihatan lebih sempit. Kedua-duanya melalui asalan.", "1.1.3"),
    MCQ("a5", f"{M(x + ' = 2')} is a root of {M(x2 + ' + ' + x + ' − 6 = 0')} because", f"{M(x + ' = 2')} ialah punca bagi {M(x2 + ' + ' + x + ' − 6 = 0')} kerana",
        [("a", "2 is a factor of 6", "2 ialah faktor bagi 6"), ("b", "substituting 2 gives 4 + 2 − 6 = 0", "penggantian <i>x</i> = 2 memberi 4 + 2 − 6 = 0"), ("c", "the graph cuts the <i>y</i>-axis at 2", "graf memotong paksi-<i>y</i> pada 2")], "b",
        "A root is a value that satisfies the equation. Being a factor of the constant is not enough: 1 is a factor of 6 too, and 1 + 1 − 6 is not 0.", "Punca ialah nilai yang memuaskan persamaan. Menjadi faktor bagi pemalar tidak mencukupi: 1 juga faktor bagi 6, tetapi 1 + 1 − 6 bukan 0.", "1.1.5"),
    MCQ("a6", f"{M('(' + x + ' − 3)(' + x + ' + 5) = 0')} gives", f"{M('(' + x + ' − 3)(' + x + ' + 5) = 0')} memberi",
        [("a", f"{M(x + ' = 3')} or {M(x + ' = −5')}", f"{M(x + ' = 3')} atau {M(x + ' = −5')}"), ("b", f"{M(x + ' = −3')} or {M(x + ' = 5')}", f"{M(x + ' = −3')} atau {M(x + ' = 5')}"), ("c", f"{M(x + ' = 3')} or {M(x + ' = 5')}", f"{M(x + ' = 3')} atau {M(x + ' = 5')}")], "a",
        f"{M(x + ' − 3 = 0')} gives 3, and {M(x + ' + 5 = 0')} gives −5: the sign of the root is opposite to the sign in the bracket.", f"{M(x + ' − 3 = 0')} memberi 3, dan {M(x + ' + 5 = 0')} memberi −5: tanda punca berlawanan dengan tanda dalam kurungan.", "1.1.6"),
]

ERRSPOT = SLIP("c1", f"A pupil solves {M(x2 + ' = 5' + x)}. One line contains the slip. Which one?", f"Seorang murid menyelesaikan {M(x2 + ' = 5' + x)}. Satu baris mengandungi kesilapan. Yang manakah?",
               [(M(f"{x2} = 5{x}"), M(f"{x2} = 5{x}")),
                (f"Divide both sides by {x}: {M(x + ' = 5')}.", f"Bahagi kedua-dua belah dengan {x}: {M(x + ' = 5')}."),
                ("Check: 5<sup>2</sup> = 25 and 5 × 5 = 25 ✓.", "Semak: 5<sup>2</sup> = 25 dan 5 × 5 = 25 ✓."),
                (f"So the equation has one root, {M(x + ' = 5')}.", f"Maka persamaan itu mempunyai satu punca, {M(x + ' = 5')}.")], 2,
               f"Line 2. Dividing by {x} throws away the root {M(x + ' = 0')}. The right way: {M(x2 + ' − 5' + x + ' = 0')}, {M(x + '(' + x + ' − 5) = 0')}, so {M(x + ' = 0')} or {M(x + ' = 5')}. The check in line 3 passes, which is why a lost root is hard to notice.",
               f"Baris 2. Membahagi dengan {x} menghilangkan punca {M(x + ' = 0')}. Cara yang betul: {M(x2 + ' − 5' + x + ' = 0')}, {M(x + '(' + x + ' − 5) = 0')}, maka {M(x + ' = 0')} atau {M(x + ' = 5')}. Semakan pada baris 3 lulus, sebab itulah punca yang hilang sukar disedari.")

# Explorer tasks: (id, (text EN, MS), (how it ticks EN, MS)). The ids are the milestones the Explorer reports.
LAB_TASKS = [
    ("flip", ("Make the graph open downward, then upward again.", "Jadikan graf terbuka ke bawah, kemudian ke atas semula."), ("when <i>a</i> has been negative and then positive", "apabila <i>a</i> pernah negatif dan kemudian positif")),
    ("width", ("Make the curve narrow with <i>a</i> = 3, then wide with <i>a</i> = 0.5.", "Jadikan lengkung sempit dengan <i>a</i> = 3, kemudian lebar dengan <i>a</i> = 0.5."), ("when both values of <i>a</i> have been set", "apabila kedua-dua nilai <i>a</i> telah ditetapkan")),
    ("yint", ("Without touching <i>a</i> or <i>b</i>, make the graph cut the <i>y</i>-axis at −4.", "Tanpa mengubah <i>a</i> atau <i>b</i>, jadikan graf memotong paksi-<i>y</i> pada −4."), ("when <i>c</i> = −4", "apabila <i>c</i> = −4")),
    ("axis", ("Keep <i>a</i> = 1. Put the axis of symmetry at <i>x</i> = 3, then at <i>x</i> = −2.", "Kekalkan <i>a</i> = 1. Letakkan paksi simetri pada <i>x</i> = 3, kemudian pada <i>x</i> = −2."), ("when both positions have been reached with <i>a</i> = 1", "apabila kedua-dua kedudukan dicapai dengan <i>a</i> = 1")),
    ("roots", ("Make a graph whose roots are 1 and 5.", "Hasilkan graf yang puncanya 1 dan 5."), ("when the roots shown are 1 and 5", "apabila punca yang dipaparkan ialah 1 dan 5")),
    ("touch", ("Make the graph touch the <i>x</i>-axis at one point only, then lift it until it has no root.", "Jadikan graf menyentuh paksi-<i>x</i> pada satu titik sahaja, kemudian naikkannya sehingga tiada punca."), ("when both cases have been shown", "apabila kedua-dua kes telah dipaparkan")),
]

# (term EN · term MS, explanation EN, explanation MS)
GLOSSARY = [
    ("quadratic expression · ungkapan kuadratik", f"An expression of the form {M(GEN)} with <i>a</i> ≠ 0: one variable, highest power 2.", f"Ungkapan berbentuk {M(GEN)} dengan <i>a</i> ≠ 0: satu pemboleh ubah, kuasa tertinggi 2."),
    ("variable · pemboleh ubah", "A letter that stands for a number that can change.", "Huruf yang mewakili nombor yang boleh berubah."),
    ("coefficient · pekali", f"The number that multiplies a power of the variable: in 3{x2}, the coefficient is 3.", f"Nombor yang mendarab kuasa pemboleh ubah: dalam 3{x2}, pekalinya ialah 3."),
    ("constant · pemalar", "A term with no variable; its value does not change.", "Sebutan tanpa pemboleh ubah; nilainya tidak berubah."),
    ("general form · bentuk am", f"{M(GEN)} for an expression; {M(GEN + ' = 0')} for an equation.", f"{M(GEN)} bagi ungkapan; {M(GEN + ' = 0')} bagi persamaan."),
    ("quadratic function · fungsi kuadratik", f"{M(fx + ' = ' + GEN)}, <i>a</i> ≠ 0: one output for every input.", f"{M(fx + ' = ' + GEN)}, <i>a</i> ≠ 0: satu output bagi setiap input."),
    ("many-to-one relation · hubungan banyak kepada satu", "A relation in which different inputs can share one output.", "Hubungan yang membolehkan input berbeza berkongsi satu output."),
    ("parabola · parabola", "The curve that is the graph of a quadratic function.", "Lengkung yang merupakan graf fungsi kuadratik."),
    ("axis of symmetry · paksi simetri", f"The vertical line {M(x + ' = −' + FR('<i>b</i>', '2<i>a</i>'))} about which the graph is a mirror image of itself.", f"Garis mencancang {M(x + ' = −' + FR('<i>b</i>', '2<i>a</i>'))} yang membahagi graf kepada dua bahagian yang simetri."),
    ("maximum point · titik maksimum", "The highest point of a graph with the shape ∩ (<i>a</i> &lt; 0).", "Titik tertinggi pada graf berbentuk ∩ (<i>a</i> &lt; 0)."),
    ("minimum point · titik minimum", "The lowest point of a graph with the shape ∪ (<i>a</i> &gt; 0).", "Titik terendah pada graf berbentuk ∪ (<i>a</i> &gt; 0)."),
    ("turning point · titik pusingan", "The maximum or minimum point: where the graph turns back.", "Titik maksimum atau minimum: tempat graf berpatah balik."),
    ("<i>y</i>-intercept · pintasan-<i>y</i>", "Where the graph cuts the <i>y</i>-axis: the value <i>c</i>.", "Tempat graf memotong paksi-<i>y</i>: nilai <i>c</i>."),
    ("<i>x</i>-intercept · pintasan-<i>x</i>", "Where the graph meets the <i>x</i>-axis: a root of the equation.", "Tempat graf bertemu paksi-<i>x</i>: punca persamaan."),
    ("quadratic equation · persamaan kuadratik", f"An equation that can be written as {M(GEN + ' = 0')}, <i>a</i> ≠ 0.", f"Persamaan yang boleh ditulis sebagai {M(GEN + ' = 0')}, <i>a</i> ≠ 0."),
    ("root · punca", "A value of the variable that satisfies the equation.", "Nilai pemboleh ubah yang memuaskan persamaan."),
    ("factorisation · pemfaktoran", "Writing an expression as a product of factors; expansion done backwards.", "Menulis ungkapan sebagai hasil darab faktor; songsangan bagi kembangan."),
    ("sketch · lakaran", "A drawing not to scale that shows the main features of a graph.", "Lukisan tanpa skala yang menunjukkan ciri utama sesuatu graf."),
]


def short_notes(A):
    return ('<div class="snbody">'
            + H3("Expression, function, equation", "Ungkapan, fungsi, persamaan")
            + LI([(f"Expression: {M(GEN)}, <i>a</i> ≠ 0", f"Ungkapan: {M(GEN)}, <i>a</i> ≠ 0"), (f"Function: {M(fx + ' = ' + GEN)}", f"Fungsi: {M(fx + ' = ' + GEN)}"), (f"Equation: {M(GEN + ' = 0')}", f"Persamaan: {M(GEN + ' = 0')}")])
            + H3("Graph", "Graf")
            + LI([("<i>a</i> &gt; 0: ∪, minimum point · <i>a</i> &lt; 0: ∩, maximum point", "<i>a</i> &gt; 0: ∪, titik minimum · <i>a</i> &lt; 0: ∩, titik maksimum"),
                  ("Larger |<i>a</i>|: narrower", "|<i>a</i>| lebih besar: lebih sempit"), ("<i>c</i>: <i>y</i>-intercept", "<i>c</i>: pintasan-<i>y</i>"),
                  (f"Axis of symmetry: {M(x + ' = −' + FR('<i>b</i>', '2<i>a</i>'))} = midpoint of the roots", f"Paksi simetri: {M(x + ' = −' + FR('<i>b</i>', '2<i>a</i>'))} = titik tengah punca")])
            + H3("Roots by factorisation", "Punca dengan pemfaktoran")
            + OL([("General form, 0 on the right", "Bentuk am, 0 di sebelah kanan"), ("Factorise", "Faktorkan"), ("Each factor = 0", "Setiap faktor = 0"), ("Check by substitution", "Semak melalui penggantian")])
            + H3("Sketch", "Lakaran")
            + LI([("shape · <i>y</i>-intercept · <i>x</i>-intercepts · axis of symmetry · turning point", "bentuk · pintasan-<i>y</i> · pintasan-<i>x</i> · paksi simetri · titik pusingan")])
            + H3("Problem solving", "Penyelesaian masalah")
            + LI([("unknown → equation → general form → roots → keep the root that fits → check", "anu → persamaan → bentuk am → punca → ambil punca yang sesuai → semak")])
            + "</div>")


# class mode: what the teacher does with the page in one lesson (not tracked)
INCLASS = [
    ("Slides 1–6 on the projector: expression, function, the two shapes.", "Slides 1–6 pada projektor: ungkapan, fungsi, dua bentuk."),
    ("Explorer on the full screen: pupils predict, then the teacher moves <i>a</i>, <i>b</i>, <i>c</i>.", "Explorer pada skrin penuh: murid meramal, kemudian guru menggerakkan <i>a</i>, <i>b</i>, <i>c</i>."),
    ("Exercises Part B with a set code, 15 minutes on the timer; answers discussed from the answer key.", "Latihan Bahagian B dengan kod set, 15 minit pada pemasa; jawapan dibincangkan daripada skema jawapan."),
]

# ---- the scripted guide (Dr RJ): fixed steps, no chat. Evaluated in the page by shared/guide.js ----
GUIDE_JS = r"""
window.GUIDE = {
  hello: ["Hello, I am Dr RJ. I will take you through this chapter one step at a time. You decide the pace.", "Helo, saya Dr RJ. Saya akan membimbing anda melalui bab ini selangkah demi selangkah. Anda yang menentukan rentaknya."],
  done: ["You have finished every step of this chapter. Well done. Come back to the exercises with new numbers whenever you want more practice.", "Anda telah menyelesaikan semua langkah dalam bab ini. Syabas. Kembali ke latihan dengan nombor baharu bila-bila masa anda mahu berlatih lagi."],
  steps: [
    { id: "recall", pose: "wave", go: "start/recall", target: "#recall",
      text: ["Let us begin with two questions from Form 2. Answer both Recall questions on the Start tab.", "Mari kita mulakan dengan dua soalan dari Tingkatan 2. Jawab kedua-dua soalan Ingat semula pada tab Mula."],
      hint: ["Each question takes one try and is not graded. A wrong answer still shows you the explanation.", "Setiap soalan hanya satu cubaan dan tiada markah diberi. Jawapan yang salah tetap memaparkan penjelasan."],
      need: [{ state: function (S) { return !!(S.qc.r1 && S.qc.r2); } }] },
    { id: "n1", pose: "explain", go: "notes/n1", target: "#n1",
      text: ["Read Notes §1 on quadratic expressions, answer its Quick check, then tick “Mark this section as read”.", "Baca Nota §1 tentang ungkapan kuadratik, jawab Semak pantas di dalamnya, kemudian tandakan kotak “Tandakan seksyen ini sebagai sudah dibaca”."],
      hint: ["Three things to check: one variable, highest power 2, and powers 0, 1 or 2 only.", "Tiga perkara untuk disemak: satu pemboleh ubah, kuasa tertinggi 2, dan kuasa 0, 1 atau 2 sahaja."],
      need: [{ state: function (S) { return !!S.read.n1; } }] },
    { id: "n2", pose: "present", go: "notes/n2", target: "#n2",
      text: ["Read §2 on the graph of a quadratic function and mark it as read.", "Baca §2 tentang graf fungsi kuadratik dan tandakannya sebagai sudah dibaca."],
      hint: ["Look at the sign of <i>a</i> first: it tells you whether the graph has a maximum or a minimum point.", "Lihat tanda <i>a</i> dahulu: tanda itu menunjukkan sama ada graf mempunyai titik maksimum atau minimum."],
      need: [{ state: function (S) { return !!S.read.n2; } }] },
    { id: "flip", pose: "tablet", go: "notes/try-n2", target: "#try-n2",
      text: ["Now try it yourself. Open the Explorer from the box in §2 and turn the graph upside down, then back.", "Sekarang cuba sendiri. Buka Explorer daripada kotak dalam §2 dan terbalikkan graf, kemudian kembalikannya."],
      hint: ["Drag the slider of <i>a</i> below 0, then above 0 again.", "Seret <i>a</i> sehingga kurang daripada 0, kemudian sehingga lebih daripada 0 semula."],
      need: [{ state: function (S) { return !!S.lab.flip; } }] },
    { id: "n3", pose: "think", go: "notes/n3", target: "#n3",
      text: ["Read §3: each of <i>a</i>, <i>b</i> and <i>c</i> does one job. Then do the three Explorer tasks in its box.", "Baca §3: <i>a</i>, <i>b</i> dan <i>c</i> masing-masing mempunyai satu peranan. Kemudian buat tiga tugasan Explorer dalam kotaknya."],
      hint: ["For the axis of symmetry with <i>a</i> = 1, use <i>x</i> = −<i>b</i> ÷ 2. To put it at 3, which <i>b</i> do you need?", "Bagi paksi simetri dengan <i>a</i> = 1, gunakan <i>x</i> = −<i>b</i> ÷ 2. Untuk meletakkannya pada 3, nilai <i>b</i> yang manakah diperlukan?"],
      need: [{ state: function (S) { return !!(S.lab.width && S.lab.yint && S.lab.axis); } }] },
    { id: "n4", pose: "explain", go: "notes/n4", target: "#n4",
      text: ["Read §3 to the end and §4, where a situation becomes an equation. Mark both as read.", "Baca §3 hingga habis dan §4, yang menunjukkan cara suatu situasi ditukar menjadi persamaan. Tandakan kedua-duanya sebagai sudah dibaca."],
      hint: ["A function gives an output for every input. An equation asks which inputs make it true.", "Fungsi memberi output bagi setiap input. Persamaan bertanya input yang manakah menjadikannya benar."],
      need: [{ state: function (S) { return !!(S.read.n3 && S.read.n4); } }] },
    { id: "n5", pose: "present", go: "notes/n5", target: "#n5",
      text: ["Read §5 on roots and factorisation. This is the method you will use most. Mark it as read.", "Baca §5 tentang punca dan pemfaktoran. Inilah kaedah yang paling kerap anda gunakan. Tandakannya sebagai sudah dibaca."],
      hint: ["Read the two traps carefully: never divide by <i>x</i>, and the right side must be 0 before you factorise.", "Baca dua perangkap itu dengan teliti: jangan bahagi dengan <i>x</i>, dan sebelah kanan mesti 0 sebelum anda memfaktorkan."],
      need: [{ state: function (S) { return !!S.read.n5; } }] },
    { id: "x2", pose: "tablet", go: "examples/x2", target: "#x2",
      text: ["See the method written out in full. Open Example 2 and reveal its steps one at a time, to the end.", "Lihat kaedah itu ditulis dengan lengkap. Buka Contoh 2 dan tunjukkan langkahnya satu demi satu, hingga habis."],
      hint: ["Try each step on paper before you reveal it.", "Cuba setiap langkah di atas kertas sebelum anda membukanya."],
      need: [{ state: function (S) { return !!S.read.x2; } }] },
    { id: "b4", pose: "think", go: "exercises/b4", target: "#b4",
      text: ["Your turn. In Exercises, solve B4 until both roots are marked ✓.", "Giliran anda. Dalam Latihan, selesaikan B4 sehingga kedua-dua punca ditanda ✓."],
      hint: ["Open the hints in B4 one at a time. The order of the two roots does not matter.", "Buka petunjuk dalam B4 satu demi satu. Susunan dua punca itu tidak penting."],
      need: [{ state: function (S) { return !!(S.ex.chk.b4 && S.ex.chk.b4.ok); } }] },
    { id: "roots", pose: "tablet", go: "notes/try-n5", target: "#try-n5",
      text: ["See the roots on the graph. Do the two Explorer tasks in the box of §5.", "Lihat punca pada graf. Buat dua tugasan Explorer dalam kotak §5."],
      hint: ["Roots 1 and 5 come from (<i>x</i> − 1)(<i>x</i> − 5). Expand it to find <i>b</i> and <i>c</i>.", "Punca 1 dan 5 datang daripada (<i>x</i> − 1)(<i>x</i> − 5). Kembangkannya untuk mendapatkan <i>b</i> dan <i>c</i>."],
      need: [{ state: function (S) { return !!(S.lab.roots && S.lab.touch); } }] },
    { id: "n6", pose: "explain", go: "notes/n6", target: "#n6",
      text: ["Read §6 on sketching and problem solving, then work through Examples 3 and 4.", "Baca §6 tentang lakaran dan penyelesaian masalah, kemudian ikuti Contoh 3 dan 4."],
      hint: ["In a problem, the equation gives two roots but the situation usually accepts only one.", "Dalam masalah, persamaan memberi dua punca tetapi situasi biasanya menerima satu sahaja."],
      need: [{ state: function (S) { return !!(S.read.n6 && S.read.x3 && S.read.x4); } }] },
    { id: "b8", pose: "think", go: "exercises/b8", target: "#b8",
      text: ["Now a problem of your own: solve B8 until every field is marked ✓.", "Sekarang satu masalah untuk anda: selesaikan B8 sehingga setiap ruang ditanda ✓."],
      hint: ["Name the unknown, write the equation, then keep the root that fits the situation.", "Namakan anu, tulis persamaan, kemudian ambil punca yang sesuai dengan situasi."],
      need: [{ state: function (S) { return !!(S.ex.chk.b8 && S.ex.chk.b8.ok); } }] },
    { id: "c1", pose: "arms-crossed", go: "exercises/c1", target: "#c1",
      text: ["Can you catch a mistake? In Part C, find the line that contains the slip.", "Bolehkah anda mengesan kesilapan? Dalam Bahagian C, cari baris yang mengandungi kesilapan."],
      hint: ["Count the roots. A quadratic equation of this kind should have two.", "Kira bilangan punca. Persamaan kuadratik seperti ini sepatutnya mempunyai dua punca."],
      need: [{ state: function (S) { return !!S.ex.chk.c1; } }] },
    { id: "cando", pose: "thumbs-up", go: "start/cando", target: "#cando",
      text: ["Last step: rate yourself honestly on each line of the can-do checklist.", "Langkah terakhir: nilai diri anda dengan jujur pada setiap baris senarai semak kendiri."],
      hint: ["“Without notes” is the examination condition. Choose it only when you are sure.", "“Tanpa nota” ialah keadaan peperiksaan. Pilih hanya apabila anda yakin."],
      need: [{ state: function (S) { for (var i = 1; i <= 6; i++) if (S.cando["c" + i] == null) return false; return true; } }] }
  ]
};
"""
