# SPDX-License-Identifier: CC-BY-NC-SA-4.0
# Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia
"""Class-mode slides of Form 4 Chapter 1 (Quadratic Functions and Equations in One Variable): 12 slides, 1920 x 1080.

Each slide is one <section> with inline styles (the viewer scales the 1920-wide canvas to the frame). Both languages
are in the slide; the page's language setting shows one. The figures are the ones of the notes (src/figs), the
equations are rendered by MathJax at build time. Written for this site: nothing is taken from a textbook or a paper.
"""
import re
from sitelib import *

BG, INK, ACC, MUTED, LINE, TINT = "#fbfbf8", "#1b2330", "#830f3e", "#5b6472", "#d9d6cc", "#f4ece9"
GOOD, BAD = "#1f6b3a", "#a3271f"
SERIF = "'Source Serif 4', Georgia, serif"
x, x2, fx = "<i>x</i>", "<i>x</i><sup>2</sup>", "<i>f</i>(<i>x</i>)"


def m(h):
    """Mathematics on a slide (serif, no line break)."""
    return f'<span style="font-family:{SERIF};white-space:nowrap">{h}</span>'


def fr(a, b):
    return (f'<span style="display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.1;font-size:.86em;margin:0 .12em">'
            f'<span style="border-bottom:3px solid currentColor;padding:0 .2em">{a}</span><span style="padding:0 .2em">{b}</span></span>')


def fig(A, name, w):
    """A figure of the notes at width w px; its clip-path ids are renamed so the slide copy stands on its own."""
    s = A.fig_svg(name)
    mm = re.search(r'width="([\d.]+)" height="([\d.]+)"', s); w0, h0 = float(mm.group(1)), float(mm.group(2))
    s = re.sub(r'width="[\d.]+" height="[\d.]+"', f'width="{w:.0f}" height="{h0 * w / w0:.0f}"', s, count=1)
    s = re.sub(r'\b(id="|url\(#)cp(\d+)', r'\1dk-cp\2', s)
    return f'<div style="background:#fff;border:2px solid {LINE};border-radius:18px;padding:18px;display:inline-block">{s}</div>'


def eq(A, key, scale=1.0, color=INK):
    return A.eq_svg(key, scale, color)[0]


def box(inner, w=None, bg="#fff", border=LINE, pad="26px 32px"):
    wd = f"width:{w}px;" if w else ""
    return f'<div style="{wd}background:{bg};border:2px solid {border};border-radius:18px;padding:{pad};box-sizing:border-box">{inner}</div>'


def ask(en, ms):
    """A question for the class: the teacher asks before moving on."""
    return (f'<div style="background:{TINT};border-left:10px solid {ACC};border-radius:0 18px 18px 0;padding:22px 30px;font-size:38px;line-height:1.3">'
            f'<b style="color:{ACC};font-size:26px;letter-spacing:.08em;text-transform:uppercase;display:block;margin-bottom:6px">{B("Ask the class", "Tanya kelas")}</b>{B(en, ms)}</div>')


def slide(i, n, sp, title, body):
    """sp: the learning standards served, e.g. "SP 1.1.1"; title: (en, ms)."""
    return (f'<section style="background:{BG};color:{INK};padding:64px 96px 0">'
            f'<div style="font-size:26px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:{ACC}">{B("Form 4 · Chapter 1", "Tingkatan 4 · Bab 1")} · {sp}</div>'
            f'<h2 style="font-size:66px;line-height:1.12;margin-top:10px;letter-spacing:-.01em">{B(*title)}</h2>'
            f'<div style="width:150px;height:8px;background:{ACC};border-radius:4px;margin:22px 0 34px"></div>'
            f'<div style="font-size:40px;line-height:1.36">{body}</div>'
            f'<div style="position:absolute;left:96px;right:96px;bottom:34px;display:flex;justify-content:space-between;font-size:24px;color:{MUTED}">'
            f'<span>{COURSE} · KSSM · SPM 1449</span><span>{i} / {n}</span></div></section>')


def cols(left, right, lw=900, gap=60):
    return f'<div style="display:flex;gap:{gap}px;align-items:flex-start"><div style="width:{lw}px;flex:none">{left}</div><div style="flex:1;min-width:0">{right}</div></div>'


def ul(items, size=40, gap=16):
    return f'<ul style="font-size:{size}px;padding-left:1.1em">' + "".join(f'<li style="margin-bottom:{gap}px">{B(e, s)}</li>' for e, s in items) + "</ul>"


def ol(items, size=40, gap=16):
    return f'<ol style="font-size:{size}px;padding-left:1.2em">' + "".join(f'<li style="margin-bottom:{gap}px">{B(e, s)}</li>' for e, s in items) + "</ol>"


def yn(ok):
    return f'<b style="color:{GOOD if ok else BAD}">{"✓" if ok else "✗"}</b>'


def slides(A):
    N = 12
    S = []

    # 1 · title
    t_en, t_ms = "Quadratic Functions and Equations in One Variable", "Fungsi dan Persamaan Kuadratik dalam Satu Pemboleh Ubah"
    flow = [("1", "Expression", "Ungkapan"), ("2", "Function and graph", "Fungsi dan graf"), ("3", "Equation and roots", "Persamaan dan punca"), ("4", "Sketch and solve", "Lakar dan selesaikan")]
    chips = "".join(f'<div style="flex:1;background:#fff;border:2px solid {LINE};border-radius:18px;padding:22px 26px"><b style="font-size:44px;color:{ACC};display:block">{k}</b><span style="font-size:34px">{B(e, s)}</span></div>' for k, e, s in flow)
    S.append((t_en, t_ms,
              f'<section style="background:{BG};color:{INK}"><div style="position:absolute;left:0;top:0;bottom:0;width:36px;background:{ACC}"></div>'
              f'<div style="padding:150px 110px 0 146px">'
              f'<div style="font-size:30px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:{ACC}">{COURSE} · {B("Mathematics KSSM · Form 4 · Chapter 1", "Matematik KSSM · Tingkatan 4 · Bab 1")}</div>'
              f'<h1 style="font-size:104px;line-height:1.08;margin-top:26px;letter-spacing:-.02em;max-width:1500px">{B(t_en, t_ms)}</h1>'
              f'<p style="font-size:38px;color:{MUTED};margin-top:30px">SK 1.1 · SP 1.1.1 – 1.1.8</p>'
              f'<div style="display:flex;gap:26px;margin-top:86px">{chips}</div></div></section>'))

    # 2 · quadratic expression
    rows = [(f"3{x2} − 7", True, ("one variable, highest power 2", "satu pemboleh ubah, kuasa tertinggi 2")),
            ("5 − 2<i>t</i> + <i>t</i><sup>2</sup>", True, ("the order does not matter", "susunan tidak penting")),
            (f"{x2} + 2{x}<i>y</i>", False, ("two variables", "dua pemboleh ubah")),
            (f"{x2} + {fr('3', x)}", False, ("a power that is not 0, 1 or 2", "kuasa yang bukan 0, 1 atau 2"))]
    tbl = "".join(f'<tr><td style="border:0;border-bottom:2px solid {LINE};padding:16px 14px;font-size:44px">{m(e)}</td><td style="border:0;border-bottom:2px solid {LINE};padding:16px 14px;font-size:48px;text-align:center">{yn(ok)}</td>'
                  f'<td style="border:0;border-bottom:2px solid {LINE};padding:16px 14px;font-size:32px;color:{MUTED}">{B(*why)}</td></tr>' for e, ok, why in rows)
    S.append(("Quadratic expression in one variable", "Ungkapan kuadratik dalam satu pemboleh ubah",
              slide(2, N, "SP 1.1.1", ("Quadratic expression in one variable", "Ungkapan kuadratik dalam satu pemboleh ubah"),
                    cols(box(f'<div style="margin:6px 0 26px">{eq(A, "gen", 1.25)}</div>'
                             + ol([("one variable", "satu pemboleh ubah"), ("highest power 2", "kuasa tertinggi 2"), ("powers 0, 1 or 2 only", "kuasa 0, 1 atau 2 sahaja")], 42, 12)),
                         f'<table style="width:100%"><tbody>{tbl}</tbody></table>', 760))))

    # 3 · a, b, c
    S.append(("The values of a, b and c", "Nilai a, b dan c",
              slide(3, N, "SP 1.1.1", ("The values of <i>a</i>, <i>b</i> and <i>c</i>", "Nilai <i>a</i>, <i>b</i> dan <i>c</i>"),
                    f'<p style="font-size:42px">{B("Write the general form first. Each term keeps its sign.", "Tulis bentuk am dahulu. Setiap sebutan mengekalkan tandanya.")}</p>'
                    f'<div style="display:flex;align-items:center;gap:40px;margin:44px 0 40px;font-size:72px">{m("7 − 3" + x2 + " + 4" + x)}<span style="color:{ACC}">→</span>{m("−3" + x2 + " + 4" + x + " + 7")}</div>'
                    f'<div style="display:flex;gap:30px;font-size:60px">' + "".join(box(m(t), 360, "#fff", ACC, "18px 30px") for t in ("<i>a</i> = −3", "<i>b</i> = 4", "<i>c</i> = 7")) + "</div>"
                    f'<div style="margin-top:50px">{ask("9 − <i>k</i><sup>2</sup>: what are <i>a</i>, <i>b</i> and <i>c</i>?", "9 − <i>k</i><sup>2</sup>: apakah <i>a</i>, <i>b</i> dan <i>c</i>?")}</div>')))

    # 4 · many-to-one
    S.append(("A quadratic function is a many-to-one relation", "Fungsi kuadratik ialah hubungan banyak kepada satu",
              slide(4, N, "SP 1.1.2", ("A quadratic function: many-to-one", "Fungsi kuadratik: banyak kepada satu"),
                    cols(fig(A, "many", 800),
                         f'<div style="margin-bottom:30px">{eq(A, "func", 0.95)}</div>'
                         f'<p style="font-size:50px;margin-bottom:10px">{m("<i>f</i>(−2) = 5")}</p><p style="font-size:50px;margin-bottom:34px">{m("<i>f</i>(4) = 5")}</p>'
                         + ul([("Two different inputs, one output.", "Dua input berbeza, satu output."), ("Never one input with two outputs.", "Tidak pernah satu input dengan dua output.")], 40), 850))))

    # 5 · two shapes
    S.append(("The two shapes of the graph", "Dua bentuk graf",
              slide(5, N, "SP 1.1.2", ("The graph is a parabola: two shapes", "Graf ialah parabola: dua bentuk"),
                    f'<div style="text-align:center">{fig(A, "shapes", 1140)}</div>'
                    f'<div style="display:flex;gap:40px;margin-top:26px;font-size:44px;justify-content:center">'
                    f'{box(m("<i>a</i> &gt; 0") + " · ∪ · " + B("minimum point", "titik minimum"), 800, "#fff", LINE, "16px 30px")}'
                    f'{box(m("<i>a</i> &lt; 0") + " · ∩ · " + B("maximum point", "titik maksimum"), 800, "#fff", LINE, "16px 30px")}</div>')))

    # 6 · axis of symmetry
    S.append(("The axis of symmetry", "Paksi simetri",
              slide(6, N, "SP 1.1.2", ("The axis of symmetry", "Paksi simetri"),
                    cols(box(f'<p style="font-size:34px;color:{MUTED};margin-bottom:14px">{B("From the coefficients", "Daripada pekali")}</p>{eq(A, "axis", 1.35)}'
                             f'<p style="font-size:34px;color:{MUTED};margin:34px 0 14px">{B("From two points at the same height", "Daripada dua titik yang sama tinggi")}</p>{eq(A, "mid", 1.35)}'),
                         f'<p style="font-size:46px;margin-bottom:26px">{m(fx + " = " + x2 + " − 2" + x + " − 3")}</p>'
                         f'<p style="font-size:46px;margin-bottom:22px">{m(x + " = −" + fr("(−2)", "2(1)") + " = 1")}</p>'
                         f'<p style="font-size:46px;margin-bottom:22px">{m("<i>f</i>(1) = 1 − 2 − 3 = −4")}</p>'
                         f'<p style="font-size:42px;margin-bottom:34px">{B("Minimum point: (1, −4)", "Titik minimum: (1, −4)")}</p>'
                         + ask("Where is the axis of symmetry of " + m(fx + " = −2" + x2 + " + 8" + x + " + 1") + "?", "Di manakah paksi simetri bagi " + m(fx + " = −2" + x2 + " + 8" + x + " + 1") + "?"), 700))))

    # 7 · a, b, c and the graph
    S.append(("What a, b and c do to the graph", "Kesan a, b dan c terhadap graf",
              slide(7, N, "SP 1.1.3", ("What <i>a</i>, <i>b</i> and <i>c</i> do to the graph", "Kesan <i>a</i>, <i>b</i> dan <i>c</i> terhadap graf"),
                    f'<div style="text-align:center">{fig(A, "abc", 1360)}</div>'
                    f'<div style="display:flex;gap:26px;margin-top:22px;font-size:34px;line-height:1.3">'
                    f'{box("<b><i>a</i></b> · " + B("direction and width", "arah dan lebar"), 560, "#fff", LINE, "14px 24px")}'
                    f'{box("<b><i>b</i></b> · " + B("with <i>a</i>: the axis of symmetry", "bersama <i>a</i>: paksi simetri"), 600, "#fff", LINE, "14px 24px")}'
                    f'{box("<b><i>c</i></b> · " + B("the <i>y</i>-intercept", "pintasan-<i>y</i>"), 520, "#fff", LINE, "14px 24px")}</div>'
                    f'<p style="font-size:34px;color:{ACC};font-weight:600;margin-top:20px">{B("Predict first, then check in the Explorer.", "Ramal dahulu, kemudian semak dalam Explorer.")}</p>')))

    # 8 · situation to equation
    S.append(("From a situation to a quadratic equation", "Daripada situasi kepada persamaan kuadratik",
              slide(8, N, "SP 1.1.4", ("From a situation to an equation", "Daripada situasi kepada persamaan"),
                    cols(fig(A, "plot", 800) + f'<p style="font-size:36px;margin-top:22px">{B("The length is 5 m more than the width. The area is 84 m<sup>2</sup>.", "Panjang 5 m lebih daripada lebar. Luasnya 84 m<sup>2</sup>.")}</p>',
                         ol([("Unknown: the width is " + m(x + " m") + ".", "Anu: lebar ialah " + m(x + " m") + "."),
                             ("Other quantity: the length is " + m("(" + x + " + 5) m") + ".", "Kuantiti lain: panjang ialah " + m("(" + x + " + 5) m") + "."),
                             ("Relation: " + m(x + "(" + x + " + 5) = 84"), "Hubungan: " + m(x + "(" + x + " + 5) = 84")),
                             ("General form: " + m(x2 + " + 5" + x + " − 84 = 0"), "Bentuk am: " + m(x2 + " + 5" + x + " − 84 = 0"))], 42, 26), 850))))

    # 9 · roots
    S.append(("The roots of a quadratic equation", "Punca persamaan kuadratik",
              slide(9, N, "SP 1.1.5", ("Roots: the values that satisfy the equation", "Punca: nilai yang memuaskan persamaan"),
                    f'<div style="display:flex;gap:44px;align-items:center;margin-bottom:26px">{eq(A, "geneq", 0.95)}'
                    f'<p style="font-size:36px;color:{MUTED}">{B("On the graph, the roots are the <i>x</i>-intercepts.", "Pada graf, punca ialah pintasan-<i>x</i>.")}</p></div>'
                    f'<div style="text-align:center">{fig(A, "roots", 1500)}</div>')))

    # 10 · factorisation
    S.append(("Solving by factorisation", "Menyelesaikan dengan pemfaktoran",
              slide(10, N, "SP 1.1.6", ("Solving by factorisation", "Menyelesaikan dengan pemfaktoran"),
                    cols(ol([("General form: 0 on the right.", "Bentuk am: 0 di sebelah kanan."), ("Factorise the left side.", "Faktorkan sebelah kiri."), ("Each factor = 0.", "Setiap faktor = 0."), ("Check by substitution.", "Semak melalui penggantian.")], 44, 24)
                         + f'<div style="margin-top:26px;font-size:34px;color:{BAD};font-weight:600">{B("Never divide both sides by " + x + ": a root is lost.", "Jangan bahagi kedua-dua belah dengan " + x + ": satu punca akan hilang.")}</div>',
                         box(f'<p style="font-size:52px;margin-bottom:22px">{m(x2 + " + 5" + x + " − 84 = 0")}</p>'
                             f'<p style="font-size:52px;margin-bottom:22px">{m("(" + x + " + 12)(" + x + " − 7) = 0")}</p>'
                             f'<p style="font-size:52px;margin-bottom:22px">{m(x + " = −12")} &nbsp;{B("or", "atau")}&nbsp; {m(x + " = 7")}</p>'
                             f'<p style="font-size:34px;color:{GOOD}">{B("Check", "Semak")}: 49 + 35 − 84 = 0 ✓ &nbsp; 144 − 60 − 84 = 0 ✓</p>'), 800))))

    # 11 · sketch
    S.append(("Sketching the graph", "Melakar graf",
              slide(11, N, "SP 1.1.7", ("A sketch shows five things", "Lakaran menunjukkan lima perkara"),
                    cols(f'<p style="font-size:48px;margin-bottom:24px">{m(fx + " = −" + x2 + " + 2" + x + " + 8")}</p>'
                         + ol([("Shape: " + m("<i>a</i> &lt; 0") + ", so ∩", "Bentuk: " + m("<i>a</i> &lt; 0") + ", maka ∩"),
                               ("<i>y</i>-intercept: 8", "Pintasan-<i>y</i>: 8"),
                               ("<i>x</i>-intercepts: −2 and 4", "Pintasan-<i>x</i>: −2 dan 4"),
                               ("Axis of symmetry: " + m(x + " = 1"), "Paksi simetri: " + m(x + " = 1")),
                               ("Maximum point: (1, 9)", "Titik maksimum: (1, 9)")], 42, 18),
                         fig(A, "sketch", 720), 900))))

    # 12 · problem and hand-over to the exercises
    S.append(("Solving a problem, then your turn", "Menyelesaikan masalah, kemudian giliran anda",
              slide(12, N, "SP 1.1.8", ("Two roots, one answer", "Dua punca, satu jawapan"),
                    cols(f'<p style="font-size:48px;margin-bottom:20px">{m(x2 + " + 5" + x + " − 84 = 0")}</p>'
                         f'<p style="font-size:48px;margin-bottom:28px">{m(x + " = 7")} &nbsp;{B("or", "atau")}&nbsp; <span style="color:{BAD};text-decoration:line-through">{m(x + " = −12")}</span></p>'
                         + ul([("A width cannot be negative.", "Lebar tidak boleh negatif."), ("The plot is 7 m by 12 m.", "Batas itu 7 m × 12 m."), ("Look back: 7 × 12 = 84 ✓", "Semak semula: 7 × 12 = 84 ✓")], 42, 14),
                         box(f'<b style="font-size:30px;letter-spacing:.08em;text-transform:uppercase;color:{ACC}">{B("Your turn", "Giliran anda")}</b>'
                             f'<p style="font-size:46px;margin:14px 0 20px">{B("Exercises · Part B", "Latihan · Bahagian B")}</p>'
                             f'<p style="font-size:38px;margin-bottom:16px">{B("Set code", "Kod set")}: <span style="display:inline-block;width:300px;border-bottom:4px solid {INK}">&nbsp;</span></p>'
                             f'<p style="font-size:38px">{B("Time: 15 minutes", "Masa: 15 minit")}</p>', None, TINT, ACC, "30px 36px"), 880))))
    assert len(S) == N
    return S
