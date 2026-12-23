# SPDX-License-Identifier: CC-BY-NC-SA-4.0
# Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia
"""Class-mode slides of Form 4 Chapter 2 (Number Bases): 12 slides, 1920 x 1080.

Each slide is one <section> with inline styles (the viewer scales the 1920-wide canvas to the frame). Both languages
are in the slide; the page's language setting shows one. The figures are the ones of the notes (src/figs), and the
examples, numbers and Malay terms are those of the notes (content_t4b02.py), so the class sees on the screen what
the pupils read at home. Same frame, colours and helpers as deck_t4b01.py; body text is 40 px or more. Written for
this site: nothing is taken from a textbook or a paper.
"""
import re
from sitelib import *
from content_t4b02 import delang

BG, INK, ACC, MUTED, LINE, TINT = "#fbfbf8", "#1b2330", "#830f3e", "#5b6472", "#d9d6cc", "#f4ece9"
GOOD, BAD = "#1f6b3a", "#a3271f"
SERIF = "'Source Serif 4', Georgia, serif"
HEAD = "#f3efec"                     # the header cells of a chart, as in the figures
b, k, n = "<i>b</i>", "<i>k</i>", "<i>n</i>"


# heard, not seen: the word before a base, so that assistive technology reads "43 base 5", not "435", as in the notes.
# slides/deck.html is also opened on its own, with no style sheet, so the hiding is written inline.
HIDE = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap"
VH = f'<span style="{HIDE}">{B(" base ", " asas ")}</span>'
DNEST = {VH: (f'<span style="{HIDE}"> base </span>', f'<span style="{HIDE}"> asas </span>')}


def N(digits, base, big=False):
    """A numeral with its base as a subscript, as in the notes: N("2304", 5) -> 2304<sub>5</sub>. In running text the
    browser's subscript (83 %) stays legible from the back of the room; a numeral set large (big=True) gets a smaller
    one, so that 43<sub>5</sub> cannot be read as 435."""
    return f'{digits}<sub style="font-size:.6em">{VH}{base}</sub>' if big else f"{digits}<sub>{VH}{base}</sub>"


def m(h):
    """Mathematics on a slide (serif, no line break)."""
    return f'<span style="font-family:{SERIF};white-space:nowrap">{h}</span>'


def nw(h):
    """Numbers that must stay on one line (in the text face)."""
    return f'<span style="white-space:nowrap">{h}</span>'


# The notes draw every figure 640 units wide. The ladder fills only the left part of that width, so on a slide it is
# shown without its empty side margins: its digits are then about 37 px high instead of 28 px. Measured in the
# browser with the site fonts, in both languages, its drawing spans x 98 to 534 of the viewBox "0 0 640 364". A figure
# that has been redrawn since (another viewBox) is shown whole.
TRIM = {"ladder": ("0 0 640 364", 74, 558)}


def fig(A, name, w):
    """A figure of the notes at width w px; its clip-path ids are renamed so the slide copy stands on its own."""
    s = A.fig_svg(name)
    mm = re.search(r'width="([\d.]+)" height="([\d.]+)"', s); w0, h0 = float(mm.group(1)), float(mm.group(2))
    t = TRIM.get(name)
    if t and f'viewBox="{t[0]}"' in s:
        vb, x0, x1 = t
        s = s.replace(f'viewBox="{vb}"', f'viewBox="{x0} 0 {x1 - x0} {h0:g}"', 1)
        w0 = x1 - x0
    s = re.sub(r'width="[\d.]+" height="[\d.]+"', f'width="{w:.0f}" height="{h0 * w / w0:.0f}"', s, count=1)
    s = re.sub(r'\b(id="|url\(#)cp(\d+)', r'\1dk-cp\2', s)
    return f'<div style="background:#fff;border:2px solid {LINE};border-radius:18px;padding:18px;display:inline-block">{s}</div>'


def eq(A, key, scale=1.0, color=INK):
    return A.eq_svg(key, scale, color)[0]


def box(inner, w=None, bg="#fff", border=LINE, pad="26px 32px"):
    wd = f"width:{w}px;" if w else ""
    return f'<div style="{wd}background:{bg};border:2px solid {border};border-radius:18px;padding:{pad};box-sizing:border-box">{inner}</div>'


def label(en, ms, color=ACC):
    """The small capitals at the top of a box."""
    return f'<b style="color:{color};font-size:26px;letter-spacing:.08em;text-transform:uppercase;display:block;margin-bottom:6px">{B(en, ms)}</b>'


def ask(en, ms):
    """A question for the class: the teacher asks before moving on."""
    return (f'<div style="background:{TINT};border-left:10px solid {ACC};border-radius:0 18px 18px 0;padding:22px 30px;font-size:40px;line-height:1.3">'
            f'{label("Ask the class", "Tanya kelas")}{B(en, ms)}</div>')


def mistake(en, ms):
    """A common mistake, in the colour of a wrong answer."""
    return (f'<div style="background:#fff;border:2px solid {LINE};border-left:10px solid {BAD};border-radius:0 18px 18px 0;padding:20px 30px;font-size:40px;line-height:1.3">'
            f'{label("Common mistake", "Kesilapan lazim", BAD)}{B(en, ms)}</div>')


def slide(i, n, sp, title, body):
    """sp: the learning standards served, e.g. "SP 2.1.1"; title: (en, ms)."""
    return (f'<section style="background:{BG};color:{INK};padding:64px 96px 0">'
            f'<div style="font-size:26px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:{ACC}">{B("Form 4 · Chapter 2", "Tingkatan 4 · Bab 2")} · {sp}</div>'
            f'<h2 style="font-size:66px;line-height:1.12;margin-top:10px;letter-spacing:-.01em">{B(*title)}</h2>'
            f'<div style="width:150px;height:8px;background:{ACC};border-radius:4px;margin:22px 0 34px"></div>'
            f'<div style="font-size:40px;line-height:1.36">{body}</div>'
            f'<div style="position:absolute;left:96px;right:96px;bottom:34px;display:flex;justify-content:space-between;font-size:24px;color:{MUTED}">'
            f'<span>{COURSE} · KSSM · SPM 1449</span><span>{i} / {n}</span></div></section>')


def cols(left, right, lw=900, gap=60):
    return f'<div style="display:flex;gap:{gap}px;align-items:flex-start"><div style="width:{lw}px;flex:none">{left}</div><div style="flex:1;min-width:0">{right}</div></div>'


def row(*parts, gap=40, align="stretch", fill=False):
    """Boxes side by side, sharing the width; fill: every box as tall as the tallest one."""
    cell = "display:grid" if fill else "display:flex;flex-direction:column"
    return f'<div style="display:flex;gap:{gap}px;align-items:{align}">' + "".join(f'<div style="flex:1;min-width:0;{cell}">{p}</div>' for p in parts) + "</div>"


def ul(items, size=40, gap=16):
    return f'<ul style="font-size:{size}px;padding-left:1.1em">' + "".join(f'<li style="margin-bottom:{gap}px">{B(e, s)}</li>' for e, s in items) + "</ul>"


def ol(items, size=40, gap=16):
    return f'<ol style="font-size:{size}px;padding-left:1.2em">' + "".join(f'<li style="margin-bottom:{gap}px">{B(e, s)}</li>' for e, s in items) + "</ol>"


def yn(ok):
    return f'<b style="color:{GOOD if ok else BAD}">{"✓" if ok else "✗"}</b>'


def p(en, ms, size=40, style=""):
    return f'<p style="font-size:{size}px;{style}">{B(en, ms)}</p>'


def chart(places, digits):
    """A place-value chart as in the notes (§3): the place values above, the digits under them."""
    cell = f"border:2px solid {LINE};text-align:center;min-width:108px;padding:6px 18px"
    top = "".join(f'<td style="{cell};background:{HEAD};color:{MUTED};font-size:40px">{v}</td>' for v in places)
    low = "".join(f'<td style="{cell};background:#fff;color:{ACC};font-size:58px;font-weight:600;line-height:1.2">{d}</td>' for d in digits)
    return f'<table style="width:auto;border-collapse:collapse"><tbody><tr>{top}</tr><tr>{low}</tr></tbody></table>'


def valuechart():
    """The table of the notes' figure "placechart" (2304 base 5) at projector sizes: the figure's row names are too
    small to read from the back of a classroom when it is scaled to a slide. Same rows, numbers and words."""
    c0 = f"border:2px solid {LINE};text-align:center;vertical-align:middle;padding:4px 6px"
    c = f"{c0};width:160px"                # one width for every place, as in the figure
    lab = f"border:2px solid {LINE};background:{HEAD};text-align:left;vertical-align:middle;padding:4px 18px;font-weight:600;white-space:nowrap"
    powers = "".join(f'<td style="{c};background:{HEAD};color:{MUTED}">5<sup>{e}</sup></td>' for e in (3, 2, 1, 0))
    places = "".join(f'<td style="{c}">{v}</td>' for v in (125, 25, 5, 1))
    digits = "".join(f'<td style="{c};color:{ACC};font-size:58px;font-weight:600;line-height:1.2">{d}</td>' for d in (2, 3, 0, 4))
    values = "".join(f'<td style="{c};line-height:1.2"><div style="color:{MUTED};white-space:nowrap">{d} × {v}</div>'
                     f'<div style="font-size:52px;font-weight:600">{d * v}</div></td>' for d, v in ((2, 125), (3, 25), (0, 5), (4, 1)))
    total = f'<td colspan="4" style="{c0}">250 + 75 + 0 + 4 = <b>329</b></td>'
    rows = [("", "", powers), ("Place value", "Nilai tempat", places), ("Digit", "Digit", digits),
            ("Digit value", "Nilai digit", values), ("Number value", "Nilai nombor", total)]
    trs = "".join(f'<tr><td style="{lab}">{B(en, ms) if en else ""}</td>{cells}</tr>' for en, ms, cells in rows)
    return (f'<table style="width:auto;border-collapse:collapse;background:#fff;font-size:40px;line-height:1.3;font-variant-numeric:tabular-nums">'
            f'<tbody>{trs}</tbody></table>'
            f'<p style="font-size:48px;font-weight:600;margin-top:18px">{N("2304", 5)} = {N("329", 10)}</p>')


def colform(rows, base):
    """A sum or a difference in column form (bentuk lazim), drawn as CF() draws it in the notes. rows: [(kind, sign,
    digits)], kind "pv" for the place values above the columns, "cy" for the small figures (each column of the top
    number after regrouping), "n" for a number, "res" for the answer under the rule; one entry per column. In a
    subtraction, each digit of the top number whose column changes is crossed out, as in the notes. The rule is
    one bar across all the columns: drawn as the top border of each cell, it shows a seam at every cell edge on a
    scaled screen."""
    trs, top = "", True
    cy = next((c for kind, _, c in rows if kind == "cy"), None) if any(s == "−" for _, s, _ in rows) else None
    first = next(c for kind, _, c in rows if kind == "n")
    for kind, sign, cells in rows:
        if kind == "cy" and cy:  # a small figure only above a column that changes
            cells = ["" if c == first[i] else c for i, c in enumerate(cells)]
        if kind == "n" and top and cy:
            cells = [f'<s style="text-decoration-thickness:5px;color:{MUTED}">{c}</s>' if cy[i] not in ("", c) else c for i, c in enumerate(cells)]
        if kind == "n":
            top = False
        if kind == "pv":
            st = f"font-size:40px;color:{MUTED};padding:0 26px 4px"
        elif kind == "cy":
            st = f"font-size:50px;font-weight:600;color:{ACC};padding:0 26px"
        else:
            st = "font-size:84px;line-height:1.15;padding:0 26px" + (";font-weight:600" if kind == "res" else "")
        if kind == "res":
            trs += f'<tr><td colspan="{len(cells) + 2}" style="border:0;padding:0 0 10px"><div style="height:5px;background:{INK}"></div></td></tr>'
        # every cell on the baseline of its row, so that the base in the last cell sits low, as a subscript
        bs = f'<sub style="font-size:.6em">{VH}{base}</sub>' if kind in ("n", "res") else ""
        trs += (f'<tr><td style="border:0;{st};vertical-align:baseline;text-align:right;padding-right:10px">{sign}</td>'
                + "".join(f'<td style="border:0;{st};vertical-align:baseline;text-align:center">{c}</td>' for c in cells)
                + f'<td style="border:0;{st};vertical-align:baseline;text-align:left;padding-left:0">{bs}</td></tr>')
    return f'<table style="width:auto;border-collapse:collapse;font-variant-numeric:tabular-nums"><tbody>{trs}</tbody></table>'


def working(rows, size=44):
    """Lines of working with their = signs in one column: rows [(left side, right side)]."""
    tr = "".join(f'<tr><td style="border:0;padding:3px 0;text-align:right">{lt}</td><td style="border:0;padding:3px 18px;text-align:center">=</td>'
                 f'<td style="border:0;padding:3px 0;text-align:left">{rt}</td></tr>' for lt, rt in rows)
    return f'<table style="width:auto;border-collapse:collapse;font-family:{SERIF};font-size:{size}px;line-height:1.3"><tbody>{tr}</tbody></table>'


def slides(A):
    NS = 12
    S = []

    # 1 · title: one number written in five bases is the question the chapter answers
    t_en, t_ms = "Number Bases", "Asas Nombor"
    # a term never breaks across two lines, and no line holds one word alone
    flow = [("1", "Numerals and place&nbsp;value", "Angka dan nilai&nbsp;tempat"), ("2", "Converting between&nbsp;bases", "Penukaran antara&nbsp;asas"),
            ("3", "Addition and&nbsp;subtraction", "Penambahan dan&nbsp;penolakan"), ("4", "Solving problems", "Penyelesaian masalah")]
    chips = "".join(f'<div style="flex:1;background:#fff;border:2px solid {LINE};border-radius:18px;padding:22px 26px"><b style="font-size:44px;color:{ACC};display:block">{c}</b><span style="font-size:40px;line-height:1.3;display:block">{B(e, s)}</span></div>' for c, e, s in flow)
    same = " = ".join(N(d, base, True) for d, base in (("23", 10), ("10111", 2), ("212", 3), ("43", 5), ("27", 8)))
    S.append((t_en, t_ms,
              f'<section style="background:{BG};color:{INK}"><div style="position:absolute;left:0;top:0;bottom:0;width:36px;background:{ACC}"></div>'
              f'<div style="padding:130px 110px 0 146px">'
              f'<div style="font-size:30px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:{ACC}">{COURSE} · {B("Mathematics KSSM · Form 4 · Chapter 2", "Matematik KSSM · Tingkatan 4 · Bab 2")}</div>'
              f'<h1 style="font-size:120px;line-height:1.08;margin-top:26px;letter-spacing:-.02em">{B(t_en, t_ms)}</h1>'
              f'<p style="font-size:40px;color:{MUTED};margin-top:22px">SK 2.1 · SP 2.1.1 – 2.1.4</p>'
              f'<p style="font-size:64px;font-weight:600;color:{ACC};margin-top:54px">{nw(same)}</p>'
              f'<p style="font-size:40px;margin-top:6px">{B("One number, five numerals. How?", "Satu nombor, lima angka. Bagaimana?")}</p>'
              f'<div style="display:flex;gap:26px;margin-top:64px">{chips}</div></div></section>'))

    # 2 · the collection process
    S.append(("The collection process", "Proses pengumpulan",
              slide(2, NS, "SP 2.1.1", ("The collection process", "Proses pengumpulan"),
                    cols(fig(A, "collect", 1000),
                         box(p("The base of a number is the size of the groups used to count it.",
                               "Asas sesuatu nombor ialah saiz kumpulan yang digunakan untuk membilangnya."), None, "#fff", ACC, "22px 30px")
                         + p(f"In base {b}, a full group of {b} moves one place to the left.",
                             f"Dalam asas {b}, kumpulan {b} yang penuh beralih satu tempat ke kiri.", 40, "margin:30px 0 34px")
                         + ask("Collect the same 23 marbles in&nbsp;threes. What is the&nbsp;numeral?",
                               "Kumpulkan 23 biji guli yang&nbsp;sama tiga-tiga. Apakah&nbsp;angkanya?"), 1040))))

    # 3 · the digits of base b, and how a numeral is read
    digs = "".join(f'<div style="flex:1;background:#fff;border:2px solid {LINE};border-radius:18px;padding:12px 26px">'
                   f'<span style="display:block;font-size:40px;color:{MUTED}">{B("Base " + bs, "Asas " + bs)}</span>'
                   f'<span style="display:block;font-size:54px;font-weight:600;line-height:1.25">{ds}</span></div>'
                   for bs, ds in (("2", "0, 1"), ("3", "0, 1, 2"), ("5", "0, 1, 2, 3, 4"), ("8", "0, 1, …, 7")))
    read = (f'<p style="font-size:40px;font-weight:600;color:{ACC}">{B("Reading a numeral", "Membaca angka")}</p>'
            f'<div style="display:flex;align-items:center;gap:44px;margin-top:4px">'
            f'<span style="font-size:120px;font-weight:600;line-height:1.1">{N("43", 5, True)}</span><div>'
            f'<p style="font-size:44px">{yn(True)} {B("“four three base five”", "“empat tiga asas lima”")}</p>'
            f'<p style="font-size:44px;margin-top:8px">{yn(False)} {B("“forty-three”", "“empat puluh tiga”")}</p></div></div>')
    S.append(("The digits of base b, and reading a numeral", "Digit dalam asas b, dan membaca angka",
              slide(3, NS, "SP 2.1.1", (f"The digits of base {b}, and reading a numeral", f"Digit dalam asas {b}, dan membaca angka"),
                    p(f"Base {b} uses exactly {b} digits: " + m(f"0, 1, 2, …, {b} − 1"), f"Asas {b} menggunakan tepat {b} digit: " + m(f"0, 1, 2, …, {b} − 1"), 48)
                    + f'<div style="display:flex;gap:24px;margin:22px 0 22px">{digs}</div>'
                    + p("No digit 5 in base five: five ones already make one group of five, in the next place.",
                        "Tiada digit 5 dalam asas lima: lima sa sudah menjadi satu kumpulan lima di tempat seterusnya.")
                    + f'<div style="margin-top:40px">'
                    + cols(read, ask(f"Which is NOT a number in base&nbsp;5?<br>{nw(N('4031', 5) + ' &nbsp;·&nbsp; ' + N('2150', 5) + ' &nbsp;·&nbsp; ' + N('1004', 5))}",
                                     f"Yang manakah BUKAN nombor dalam&nbsp;asas&nbsp;5?<br>{nw(N('4031', 5) + ' &nbsp;·&nbsp; ' + N('2150', 5) + ' &nbsp;·&nbsp; ' + N('1004', 5))}"), 820)
                    + "</div>")))

    # 4 · place values (blocks of base five)
    S.append(("Place values in base b", "Nilai tempat dalam asas b",
              slide(4, NS, "SP 2.1.1", (f"Place values in base {b}", f"Nilai tempat dalam asas {b}"),
                    f'<div style="text-align:center">{fig(A, "blocks", 1080)}</div>'
                    f'<div style="margin-top:26px">'
                    + row(box(f'<div style="margin:2px 0 12px">{eq(A, "pv", 1.25)}</div>'
                              + p(f"In every base the first place on the right is the ones&nbsp;place: {m(b + '<sup>0</sup> = 1')}.",
                                  f"Dalam setiap asas, tempat pertama di&nbsp;sebelah&nbsp;kanan ialah tempat&nbsp;sa: {m(b + '<sup>0</sup> = 1')}."), None, "#fff", LINE, "18px 30px"),
                          ask("What are the first four place&nbsp;values&nbsp;of&nbsp;base&nbsp;3?", "Apakah empat nilai tempat pertama bagi&nbsp;asas&nbsp;3?"))
                    + "</div>")))

    # 5 · place value, digit value and number value of 2304 base 5
    S.append(("Place value, digit value and number value", "Nilai tempat, nilai digit dan nilai nombor",
              slide(5, NS, "SP 2.1.1", ("Place value, digit value and number value", "Nilai tempat, nilai digit dan nilai nombor"),
                    cols(valuechart(),
                         box(p("<b>Digit value</b> = digit × place&nbsp;value", "<b>Nilai digit</b> = digit × nilai&nbsp;tempat", 40, "margin-bottom:18px")
                             + p("<b>Number value</b> = the sum of the digit&nbsp;values, in base&nbsp;ten", "<b>Nilai nombor</b> = hasil tambah nilai&nbsp;digit, dalam asas&nbsp;sepuluh"),
                             None, "#fff", ACC, "22px 30px")
                         + p("The 0 adds nothing, but it keeps the&nbsp;places.", "Digit 0 tidak menambah nilai, tetapi mengekalkan&nbsp;tempat.", 40, "margin:30px 0 34px")
                         + ask(f"Is {N('234', 5)} the same number as&nbsp;{N('2304', 5)}?", f"Adakah {N('234', 5)} nombor yang sama dengan&nbsp;{N('2304', 5)}?"), 960))))

    # 6 · base ten to base b, method 1: repeated division
    S.append(("Method 1: repeated division", "Kaedah 1: pembahagian berulang",
              slide(6, NS, "SP 2.1.2", ("Method 1: repeated division", "Kaedah 1: pembahagian berulang"),
                    cols(fig(A, "ladder", 740),
                         p(f"Base ten to base {b}:", f"Asas sepuluh kepada asas {b}:", 40, f"font-weight:600;color:{ACC};margin-bottom:10px")
                         + ol([(f"Divide by {b}. Write the quotient and the&nbsp;remainder.", f"Bahagi dengan {b}. Tulis hasil bahagi dan&nbsp;baki."),
                               (f"Divide the quotient by {b} again, until the quotient is 0.", f"Bahagi hasil bahagi itu dengan {b} lagi, sehingga hasil bahagi menjadi 0."),
                               ("Read the remainders from the bottom up.", "Baca baki dari bawah ke atas.")], 40, 14)
                         + f'<div style="margin-top:26px">'
                         + mistake(f"Reading downward. For 11 in base&nbsp;2 the remainders are 1, 1, 0, 1: upward {nw(N('1011', 2) + ' = 11 ' + yn(True))}, downward {nw(N('1101', 2) + ' = 13 ' + yn(False))}",
                                   f"Membaca dari&nbsp;atas&nbsp;ke&nbsp;bawah. Bagi 11 dalam asas&nbsp;2, bakinya ialah 1, 1, 0, 1: dari&nbsp;bawah&nbsp;ke&nbsp;atas {nw(N('1011', 2) + ' = 11 ' + yn(True))}, dari&nbsp;atas&nbsp;ke&nbsp;bawah {nw(N('1101', 2) + ' = 13 ' + yn(False))}")
                         + "</div>", 780))))

    # 7 · base ten to base b, method 2: by place values
    def part(en, ms, places, digits, line):
        return (f'<div><p style="font-size:40px;font-weight:600;color:{ACC};margin-bottom:12px">{B(en, ms)}</p>' + chart(places, digits)
                + f'<p style="font-size:44px;margin-top:16px">{nw(line)}</p></div>')
    S.append(("Method 2: by place values", "Kaedah 2: menggunakan nilai tempat",
              slide(7, NS, "SP 2.1.2", ("Method 2: by place values", "Kaedah 2: menggunakan nilai tempat"),
                    p("List the place values up to the number. From the left, take each one as many times as it fits into what is left.",
                      "Senaraikan nilai tempat hingga nombor itu. Dari kiri, ambil setiap nilai tempat sebanyak yang boleh daripada baki yang tinggal.")
                    + f'<div style="display:flex;gap:80px;margin:30px 0 34px">'
                    + part("45 in base 2", "45 dalam asas 2", ("32", "16", "8", "4", "2", "1"), "101101", "45 = 32 + 8 + 4 + 1 = " + N("101101", 2))
                    + part("45 in base 3", "45 dalam asas 3", ("27", "9", "3", "1"), "1200", "45 = 1 × 27 + 2 × 9 = " + N("1200", 3)) + "</div>"
                    + row(p(f"Check by converting back: {nw(N('1200', 3) + ' = 27 + 18 + 0 + 0 = 45 ' + yn(True))}",
                            f"Semak dengan menukar semula: {nw(N('1200', 3) + ' = 27 + 18 + 0 + 0 = 45 ' + yn(True))}", 40, f"color:{GOOD};font-weight:600"),
                          ask("Write 19 in base 3.", "Tulis 19 dalam asas 3."), align="center"))))

    # 8 · base two and base eight: groups of three
    S.append(("Base two and base eight: groups of three", "Asas dua dan asas lapan: kumpulan tiga digit",
              slide(8, NS, "SP 2.1.2", ("Base two and base eight: groups of three", "Asas dua dan asas lapan: kumpulan tiga digit"),
                    cols(fig(A, "group3", 860)
                         + f'<div style="margin-top:24px">' + ask(f"{N('11010', 2)} in base&nbsp;8?", f"{N('11010', 2)} dalam asas&nbsp;8?") + "</div>",
                         f'<p style="font-size:40px"><span style="font-size:60px;font-weight:600;color:{ACC}">{m("8 = 2<sup>3</sup>")}:</span> '
                         f'{B("three digits of base two make one digit of base eight.", "tiga digit asas dua membentuk satu digit asas lapan.")}</p>'
                         + f'<div style="margin:18px 0 10px">'
                         + ol([("Group the digits in threes from the right.", "Kumpulkan tiga-tiga digit dari kanan."),
                               ("Fill the last group with zeros in&nbsp;front.", "Lengkapkan kumpulan terakhir dengan sifar di&nbsp;hadapannya."),
                               ("Read each group with 4, 2, 1.", "Baca setiap kumpulan dengan 4, 2, 1.")], 40, 10)
                         + "</div>"
                         + box(label("Base 8 to base 2", "Asas 8 kepada asas 2")
                               + p("Write each digit as three digits, keeping every zero:", "Tulis setiap digit sebagai tiga digit, dengan mengekalkan setiap sifar:")
                               + f'<p style="font-size:44px;margin-top:8px">{nw(N("53", 8) + " → 101 · 011 → " + N("101011", 2))}</p>', None, "#fff", LINE, "18px 30px"), 900))))

    # 9 · addition with regrouping
    S.append(("Addition with regrouping", "Penambahan dengan mengumpul semula",
              slide(9, NS, "SP 2.1.3", ("Addition with regrouping", "Penambahan dengan mengumpul semula"),
                    f'<div style="text-align:center">{fig(A, "carry", 1160)}</div>'
                    f'<div style="margin-top:26px">'
                    + row(box(p(f"A column total of {b} or more: write {nw('the total − ' + b)}, and regroup 1 to the&nbsp;left.",
                                f"Jumlah lajur {b} atau lebih: tulis {nw('jumlah − ' + b)}, dan kumpul semula 1 ke&nbsp;kiri."), None, "#fff", ACC, "18px 30px"),
                          box(p(f"Check through base ten: {nw('73 + 42 = 115 = ' + N('430', 5) + ' ' + yn(True))}",
                                f"Semak melalui asas sepuluh: {nw('73 + 42 = 115 = ' + N('430', 5) + ' ' + yn(True))}"), None, "#fff", LINE, "18px 30px"), fill=True)
                    + "</div>")))

    # 10 · subtraction with regrouping, across a 0
    cf = colform([("pv", "", ["5<sup>2</sup>", "5<sup>1</sup>", "5<sup>0</sup>"]), ("cy", "", "347"), ("n", "", "402"), ("n", "−", "143"), ("res", "", "204")], 5)
    two5 = "dua&nbsp;puluh&nbsp;lima"            # one number (twenty-five): never split across two lines
    S.append(("Subtraction with regrouping", "Penolakan dengan mengumpul semula",
              slide(10, NS, "SP 2.1.3", ("Subtraction with regrouping", "Penolakan dengan mengumpul semula"),
                    cols(box(cf + p("Crossed out: the digits that change. Small figures: each column after&nbsp;regrouping.", "Dicoret: digit yang berubah. Angka kecil: setiap lajur selepas mengumpul&nbsp;semula.", 40, f"color:{MUTED};margin-top:14px;line-height:1.3"),
                             None, "#fff", LINE, "20px 30px 24px"),
                         ol([(f"Ones: 3 cannot be taken from 2, and the fives column holds 0. First regroup 1 from the twenty-fives: {nw('4 becomes 3')}, the fives get&nbsp;5.",
                              f"Lajur&nbsp;sa: 3 tidak boleh ditolak daripada 2, dan lajur&nbsp;lima mempunyai 0. Kumpul semula 1 daripada lajur&nbsp;{two5} dahulu: {nw('4 menjadi 3')}, lajur&nbsp;lima mendapat&nbsp;5."),
                             (f"Regroup 1 from the fives: {nw('5 becomes 4')}, the ones get {nw('2 + 5 = 7')}, and {nw('7 − 3 = 4')}.",
                              f"Kumpul semula 1 daripada lajur&nbsp;lima: {nw('5 menjadi 4')}, lajur&nbsp;sa menjadi {nw('2 + 5 = 7')}, dan {nw('7 − 3 = 4')}."),
                             (f"Fives: {nw('4 − 4 = 0')}. Twenty-fives: {nw('3 − 1 = 2')}.", f"Lajur&nbsp;lima: {nw('4 − 4 = 0')}. Lajur&nbsp;{two5}: {nw('3 − 1 = 2')}.")], 40, 14)
                         + p(f"A regrouped 1 is worth 5 here, not ten: {nw('2 + 5 = 7')}, not twelve.", f"1 yang dikumpul semula bernilai 5 di sini, bukan sepuluh: {nw('2 + 5 = 7')}, bukan dua&nbsp;belas.", 40, f"color:{BAD};font-weight:600;margin:20px 0 14px")
                         + p(f"Check: {nw('102 − 48 = 54 = ' + N('204', 5) + ' ' + yn(True))}", f"Semak: {nw('102 − 48 = 54 = ' + N('204', 5) + ' ' + yn(True))}", 40, f"color:{GOOD};font-weight:600"), 600))))

    # 11 · an unknown digit, an unknown base
    def unknown(en, ms, given_en, given_ms, rows, chk_en, chk_ms):
        return box(label(en, ms)
                   + p(given_en, given_ms, 48, "margin:8px 0 14px")
                   + working(rows, 48)
                   + p(chk_en, chk_ms, 40, f"color:{GOOD};font-weight:600;margin-top:14px"), None, "#fff", LINE, "22px 32px")
    S.append(("An unknown digit or an unknown base", "Digit atau asas yang tidak diketahui",
              slide(11, NS, "SP 2.1.4", ("An unknown digit or an unknown base", "Digit atau asas yang tidak diketahui"),
                    row(unknown("Unknown digit", "Digit yang tidak diketahui",
                                f"Given {m('2' + k + N('3', 5) + ' = ' + N('73', 10))}, find {k}.", f"Diberi {m('2' + k + N('3', 5) + ' = ' + N('73', 10))}, cari {k}.",
                                [(f"2 × 5<sup>2</sup> + {k} × 5<sup>1</sup> + 3 × 5<sup>0</sup>", "73"), (f"50 + 5{k} + 3", "73"), (f"5{k}", "20"), (k, "4")],
                                f"Check: 4 is less than 5 {yn(True)}", f"Semak: 4 kurang daripada 5 {yn(True)}"),
                        unknown("Unknown base", "Asas yang tidak diketahui",
                                f"Given {m(N('213', n) + ' = ' + N('58', 10))}, find {n}.", f"Diberi {m(N('213', n) + ' = ' + N('58', 10))}, cari {n}.",
                                [(f"2{n}<sup>2</sup> + {n} + 3", "58"), (f"2{n}<sup>2</sup> + {n} − 55", "0"), (f"(2{n} + 11)({n} − 5)", "0"),
                                 (n, f"5 &nbsp;{B('or', 'atau')}&nbsp; −11/2")],
                                f"A base is a whole number greater than 3: {nw(n + ' = 5 ' + yn(True))}<br>{nw(N('213', 5) + ' = 50 + 5 + 3 = 58 ' + yn(True))}",
                                f"Asas ialah nombor bulat yang lebih besar daripada 3: {nw(n + ' = 5 ' + yn(True))}<br>{nw(N('213', 5) + ' = 50 + 5 + 3 = 58 ' + yn(True))}"), fill=True)
                    + p("Every digit must be less than the base, and a base is a whole number.", "Setiap digit mesti kurang daripada asas, dan asas ialah nombor bulat.", 44, f"color:{ACC};font-weight:600;margin-top:28px"))))

    # 12 · summary, and an exit question for the end of the lesson: 1022 base 3 = 55 base 6 = 35, 100100 base 2 = 36
    S.append(("Summary and exit question", "Rumusan dan soalan penutup",
              slide(12, NS, "SP 2.1.1 – 2.1.4", ("Summary and exit question", "Rumusan dan soalan penutup"),
                    cols(ul([(f"Base {b}: the digits from 0 to {b} − 1; place values 1, {b}, {b}<sup>2</sup>, {b}<sup>3</sup>, …", f"Asas {b}: digit dari 0 hingga {b} − 1; nilai tempat 1, {b}, {b}<sup>2</sup>, {b}<sup>3</sup>, …"),
                             ("Digit value = digit × place value; their sum is the number&nbsp;value.", "Nilai digit = digit × nilai tempat; hasil tambahnya ialah nilai&nbsp;nombor."),
                             (f"Base ten to base {b}: divide by {b}, read the remainders from the bottom up.", f"Asas sepuluh kepada asas {b}: bahagi dengan {b}, baca baki dari bawah ke atas."),
                             ("Base 2 and base 8: groups of three from the right; base&nbsp;4: pairs.", "Asas 2 dan asas 8: kumpulan tiga digit dari kanan; asas&nbsp;4: dua-dua digit."),
                             (f"Add and subtract in column form: a regrouped 1 is worth&nbsp;{b}, not&nbsp;ten.", f"Tambah dan tolak dalam bentuk lazim: 1&nbsp;yang&nbsp;dikumpul&nbsp;semula bernilai {b}, bukan&nbsp;sepuluh."),
                             ("Check: every digit is less than the base; convert back.", "Semak: setiap digit kurang daripada asas; tukar semula.")], 40, 14),
                         box(label("Exit question", "Soalan penutup")
                             + p("Which is the&nbsp;largest?", "Yang manakah paling&nbsp;besar?", 44, "margin:10px 0 22px")
                             + "".join(f'<p style="font-size:68px;font-weight:600;line-height:1.3">{x}</p>' for x in (N("1022", 3, True), N("55", 6, True), N("100100", 2, True)))
                             + p("Show your working.", "Tunjukkan jalan kerja anda.", 40, f"color:{MUTED};margin-top:22px"), None, TINT, ACC, "28px 36px"), 1060))))
    assert len(S) == NS
    # no pair of language spans inside another: the hidden word of each numeral in the language around it
    return [(te, tm, delang(sec, DNEST)) for te, tm, sec in S]
