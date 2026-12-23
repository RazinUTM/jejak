# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia
"""Figures of Form 4 Chapter 2 (Number Bases), written to out/t4b02/.

Original drawings made from the mathematics; the numbers are this site's own (build spec, section 9). Each figure
works out what it draws (the collection, the place values, the repeated division, the groups of three, the column
sum) and checks it before the file is written, so a drawn number cannot drift from its definition.
Each figure is drawn twice from the same worked-out numbers:
  <name>.svg          640 px wide, for a wide screen, print and the slides; its text is 13 px or more;
  <name>-narrow.svg   340 wide, for a phone, where the page shows it instead (src/tools/sitelib.py): the same
                      mathematics, laid out so that every result stands under the picture, not to its right, and no
                      text is smaller than 14 units, about 13.6 px in a column of 330 px.
Both carry the same accessible name in English and in Malay (figlib.figure), in which a numeral of another base is
read digit by digit with its base in words. Like the figures of Chapter 1 they sit on the light "paper" panel in
both themes, so the colours are fixed.
    python3 src/figs/figs_t4b02.py
"""
import math, pathlib, re
from figlib import *

OUT = pathlib.Path(__file__).resolve().parent / "out" / "t4b02"; OUT.mkdir(parents=True, exist_ok=True)
RULE, HEAD = "#c9c1bc", "#f3efec"                          # table rules, header cells
BLUE_T, BLUE_L, BLUE_D, BLUE_F = "#dbe7f5", "#eef4fb", "#bcd2ec", "#f4f8fd"   # tints of BLUE
ACC_T = "#f6e1e8"                                           # tint of ACC
NW, LO = 340, 14                                            # the narrow variants: their width, their smallest text
WORD = {2: ("two", "dua"), 3: ("three", "tiga"), 4: ("four", "empat"), 5: ("five", "lima"), 6: ("six", "enam"),
        7: ("seven", "tujuh"), 8: ("eight", "lapan"), 9: ("nine", "sembilan"), 10: ("ten", "sepuluh")}


def save(name, wide, narrow):
    """Write both variants, once the narrow one is checked: NW wide, no text under LO units, the same name."""
    vb = re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"', narrow)
    assert vb and float(vb.group(1)) == NW, f"{name}-narrow: not {NW} wide"
    small = sorted({float(v) for v in re.findall(r'font-size="([\d.]+)"', narrow) if float(v) < LO})
    assert not small, f"{name}-narrow: text of {small} units"
    lab = lambda s: re.search(r'aria-label="[^"]*" data-al-en="[^"]*" data-al-ms="[^"]*"', s).group(0)
    assert lab(wide) == lab(narrow), f"{name}: the two variants have different names"
    (OUT / f"{name}.svg").write_text(wide); (OUT / f"{name}-narrow.svg").write_text(narrow)
    print("fig", name, len(wide) // 1024, "kB, narrow", vb.group(2), "high,", len(narrow) // 1024, "kB")


# ---- accessible names: a numeral of another base is read digit by digit, then its base (Notes §1) ----
def say(digits, base):
    """say("43", 5) -> ("4 3 base five", "4 3 asas lima")"""
    d = " ".join(str(digits))
    return f"{d} base {WORD[base][0]}", f"{d} asas {WORD[base][1]}"


def andl(xs, ms=False):
    """250, 75, 0 and 4 / 250, 75, 0 dan 4"""
    xs = [str(x) for x in xs]
    return xs[0] if len(xs) == 1 else ", ".join(xs[:-1]) + (" dan " if ms else " and ") + xs[-1]


# ---- small drawing helpers (coordinates in px of the drawing) ----
def f1(v):
    s = f"{v:.1f}"
    return s[:-2] if s.endswith(".0") else s


def tx(x, y, s, size=15, anchor="middle", color=INK, weight=None, opacity=None):
    w = f' font-weight="{weight}"' if weight else ""
    o = f' opacity="{opacity}"' if opacity is not None else ""
    return f'<text x="{f1(x)}" y="{f1(y)}" font-size="{size}" text-anchor="{anchor}" fill="{color}"{w}{o}>{s}</text>'


def num(digits, base, size, after="", lo=13):
    """A numeral with its base as a subscript, inside a <text> of font size `size`: num("43", 5, 22). Text that
    follows it in the same <text> goes in `after`, so that it is set back on the baseline (figlib.sub). The
    subscript is never smaller than `lo`: 13 in the wide figures, LO in the narrow ones."""
    return f"{digits}{sub(base, max(lo, round(size * 0.65)), after)}"


def pw(b, e, size, after="", lo=13):
    """The power b^e, inside a <text> of font size `size`; text that follows it goes in `after` (figlib.sup)."""
    return f"{b}{sup(e, max(lo, round(size * 0.72)), after)}"


def line(d, color=INK, w=1.6, extra=""):
    return f'<path d="{d}" stroke="{color}" stroke-width="{w}" fill="none"{extra}/>'


def rect(x, y, w, h, stroke=RULE, fill="none", sw=1.2, rx=0):
    r = f' rx="{f1(rx)}"' if rx else ""
    st = f' stroke="{stroke}" stroke-width="{sw}"' if stroke != "none" else ""
    return f'<rect x="{f1(x)}" y="{f1(y)}" width="{f1(w)}" height="{f1(h)}"{r} fill="{fill}"{st}/>'


def circ(cx, cy, r, fill, stroke="none", sw=1.4):
    st = f' stroke="{stroke}" stroke-width="{sw}"' if stroke != "none" else ""
    return f'<circle cx="{f1(cx)}" cy="{f1(cy)}" r="{f1(r)}" fill="{fill}"{st}/>'


def arrow(pts, color=MUTED, w=1.8, size=9):
    """A polyline through pts with a filled head at the last point (arrows are drawn, not typed: the
    self-hosted font has no arrow glyphs)."""
    (xa, ya), (xb, yb) = pts[-2], pts[-1]
    a = math.atan2(yb - ya, xb - xa)
    xe, ye = xb - 0.6 * size * math.cos(a), yb - 0.6 * size * math.sin(a)
    d = "M" + "L".join(f"{f1(x)} {f1(y)}" for x, y in pts[:-1]) + f"L{f1(xe)} {f1(ye)}"
    hd = (f"M{f1(xb)} {f1(yb)}L{f1(xb + size * math.cos(a + 2.7))} {f1(yb + size * math.sin(a + 2.7))}"
          f"L{f1(xb + size * math.cos(a - 2.7))} {f1(yb + size * math.sin(a - 2.7))}Z")
    return line(d, color, w, ' stroke-linejoin="round"') + f'<path d="{hd}" fill="{color}"/>'


# 1 · the collection process: the same 23 marbles in groups of ten and in groups of five
def marbles(n, b, q, r, numeral, title, glab, cx, y_title, rows, ty, hh, bh, y_head, y_digit, y_num, lo):
    """One way of collecting: the n marbles in rows of ten (a gap after the fifth) with a loop round each full group
    of b, the count as a two-place chart (groups | ones) and the numeral. Coordinates are the caller's."""
    PITCH, R, GAP, PAD = 21, 8, 18, 6
    xs = cx - (9 * PITCH + GAP) / 2
    pos = [(xs + (j % 10) * PITCH + (GAP if j % 10 >= 5 else 0), rows[j // 10]) for j in range(n)]
    out = [tx(cx, y_title, title, 16, weight=600)]
    for g in range(q):                        # a loop around each full group of b marbles
        grp = pos[g * b:(g + 1) * b]
        assert len(grp) == b and len({y for _, y in grp}) == 1, "a group lies in one row"
        x0, x1 = grp[0][0] - R - PAD, grp[-1][0] + R + PAD; y0 = grp[0][1] - R - PAD
        out.append(rect(x0, y0, x1 - x0, 2 * (R + PAD), BLUE, BLUE_F, 1.8, rx=R + PAD))
    for j, (x, y) in enumerate(pos):
        left = j >= q * b                     # not in a full group: left over
        out.append(circ(x, y, R, ACC_T if left else BLUE_T, ACC if left else BLUE, 1.5)
                   + circ(x - 2.6, y - 2.6, 2.2, "#ffffff"))
    assert sum(1 for j in range(n) if j >= q * b) == r
    # the count as a two-place chart: groups | ones, then the numeral
    w0, w1 = 150, 80; x0 = cx - (w0 + w1) / 2
    out.append(rect(x0, ty, w0 + w1, hh, "none", HEAD) + rect(x0, ty, w0 + w1, hh + bh, RULE, "none", 1.3)
               + line(f"M{f1(x0 + w0)} {ty}v{hh + bh}M{f1(x0)} {ty + hh}h{w0 + w1}", RULE, 1.3))
    out.append(tx(x0 + w0 / 2, ty + y_head, glab, 15, color=MUTED) + tx(x0 + w0 + w1 / 2, ty + y_head, T("ones", "sa"), 15, color=MUTED))
    out.append(tx(x0 + w0 / 2, ty + y_digit, str(q), 26, color=BLUE, weight=600) + tx(x0 + w0 + w1 / 2, ty + y_digit, str(r), 26, color=ACC, weight=600))
    out.append(tx(cx, y_num, num(numeral, b, 28, lo=lo), 28, weight=600))
    return out


def collect():
    n, ways = 23, []
    for b, title, glab in ((10, T("Base ten", "Asas sepuluh"), T("groups of ten", "kumpulan sepuluh")),
                           (5, T("Base five", "Asas lima"), T("groups of five", "kumpulan lima"))):
        q, r = divmod(n, b)
        assert q * b + r == n and 0 < q < b, "one round of collecting gives a two-digit numeral"
        numeral = f"{q}{r}"; assert int(numeral, b) == n
        ways.append((b, q, r, numeral, title, glab))
    (_, q10, r10, n10, _, _), (_, q5, r5, n5, _, _) = ways
    assert n10 == str(n) and n5 == "43"
    name = (f"The same {n} marbles collected in two ways. In groups of ten: {q10} groups and {r10} left over, which gives {n} in base ten. "
            f"In groups of five: {q5} groups and {r5} left over, which gives {say(n5, 5)[0]}.",
            f"{n} biji guli yang sama dikumpulkan dengan dua cara. Dalam kumpulan sepuluh: {q10} kumpulan dan baki {r10} biji, hasilnya {n} dalam asas sepuluh. "
            f"Dalam kumpulan lima: {q5} kumpulan dan baki {r5} biji, hasilnya {say(n5, 5)[1]}.")
    # wide: the two ways side by side
    out = [line("M320 16V292", GRID, 1.2)]
    for (b, q, r, numeral, title, glab), cx in zip(ways, (160, 480)):
        out += marbles(n, b, q, r, numeral, title, glab, cx, 30, (66, 100, 138), 166, 30, 46, 20, 62, 284, 13)
    # narrow: one above the other
    P, nar = 276, []
    for k, (b, q, r, numeral, title, glab) in enumerate(ways):
        y = k * P
        if k: nar.append(line(f"M24 {y - 8}H{NW - 24}", GRID, 1.2))
        nar += marbles(n, b, q, r, numeral, title, glab, NW / 2, y + 24, (y + 52, y + 86, y + 124), y + 146, 28, 42, 19, 58, y + 252, LO)
    save("collect", figure(640, 306, out, name), figure(NW, P + 270, nar, name))


# 2 · base-five blocks: unit, long, flat and cube, each five times the one on its right
def cuboid(x, yb, nw, nh, nd, s, k):
    """nw x nh x nd unit cubes of edge s in an oblique view (depth drawn at 45 degrees, scale k), front face from x
    to x + nw*s, standing on the line y = yb."""
    W, H, dx = nw * s, nh * s, nd * s * k; yt = yb - H
    o = [f'<path d="M{f1(x)} {f1(yt)}H{f1(x + W)}L{f1(x + W + dx)} {f1(yt - dx)}H{f1(x + dx)}Z" fill="{BLUE_L}"/>',
         f'<path d="M{f1(x + W)} {f1(yt)}L{f1(x + W + dx)} {f1(yt - dx)}V{f1(yb - dx)}L{f1(x + W)} {f1(yb)}Z" fill="{BLUE_D}"/>',
         rect(x, yt, W, H, "none", BLUE_T)]
    g = ""
    for i in range(1, nw):                    # front columns, continued across the top
        g += f"M{f1(x + i * s)} {f1(yb)}V{f1(yt)}l{f1(dx)} {f1(-dx)}"
    for j in range(1, nh):                    # front rows, continued across the side
        g += f"M{f1(x)} {f1(yb - j * s)}H{f1(x + W)}l{f1(dx)} {f1(-dx)}"
    for m in range(1, nd):                    # layers in depth, on the top and on the side
        t = m * s * k
        g += f"M{f1(x + t)} {f1(yt - t)}H{f1(x + W + t)}V{f1(yb - t)}"
    if g: o.append(line(g, BLUE, 0.9, ' opacity=".55"'))
    o.append(line(f"M{f1(x)} {f1(yt)}H{f1(x + W)}V{f1(yb)}H{f1(x)}ZM{f1(x)} {f1(yt)}l{f1(dx)} {f1(-dx)}H{f1(x + W + dx)}"
                  f"V{f1(yb - dx)}L{f1(x + W)} {f1(yb)}M{f1(x + W)} {f1(yt)}l{f1(dx)} {f1(-dx)}", BLUE, 1.5, ' stroke-linejoin="round"'))
    return "".join(o)


def blocks():
    b, s, k, yb = 5, 19, 0.354, 158
    cols = ((85, 3, (5, 5, 5), T("cube", "kubus"), ("cube", "kubus")), (250, 2, (5, 5, 1), T("flat", "kepingan"), ("flat", "kepingan")),
            (410, 1, (1, 5, 1), T("long", "batang"), ("long", "batang")), (555, 0, (1, 1, 1), "unit", ("unit", "unit")))
    for _, e, (nw, nh, nd), _, _ in cols:
        assert nw * nh * nd == b ** e, "the block holds b^e units"
    up = cols[::-1]                           # unit, long, flat, cube
    assert [e for _, e, _, _, _ in up] == [0, 1, 2, 3]
    B5 = WORD[b][0].capitalize(), WORD[b][1].capitalize()
    name = (f"Base-{WORD[b][0]} blocks: " + andl([f"a {w[0]} is {b ** e}" for _, e, _, _, w in up]) + f", which are {b} to the power " + andl([e for _, e, _, _, _ in up]) + ". "
            + andl([f"{B5[0] if i == 0 else WORD[b][0]} {lo[0]}s make a {hi[0]}" for i, ((*_, lo), (*_, hi)) in enumerate(zip(up, up[1:]))]) + ".",
            f"Blok asas {WORD[b][1]}: " + andl([f"satu {w[1]} ialah {b ** e}" for _, e, _, _, w in up], True) + f", iaitu {b} kuasa " + andl([e for _, e, _, _, _ in up], True) + ". "
            + andl([f"{B5[1] if i == 0 else WORD[b][1]} {lo[1]} membentuk satu {hi[1]}" for i, ((*_, lo), (*_, hi)) in enumerate(zip(up, up[1:]))], True) + ".")
    # wide: in a row, the cube on the left, as the places of a numeral
    out, shape = [], []
    for cx, e, (nw, nh, nd), lab, _ in cols:
        W, dx = nw * s, nd * s * k; x = cx - (W + dx) / 2
        out.append(cuboid(x, yb, nw, nh, nd, s, k)); shape.append((x, W, dx))
        out.append(tx(cx, yb + 34, lab, 16, weight=600) + tx(cx, yb + 64, f"{b ** e} = {pw(b, e, 19)}", 19))
    right = lambda x, W, dx, h: x + W + min(h, dx)    # the right edge of a block, h px above the line it stands on
    for L, Rb in zip(shape, shape[1:]):             # each block is b of the block on its right
        out.append(arrow([(Rb[0] - 8, yb - 10), (right(*L, 10) + 8, yb - 10)], MUTED, 1.8, 9)
                   + tx((right(*L, 34) + Rb[0]) / 2, yb - 22, f"× {b}", 15, color=MUTED))
    # narrow: one above the other, the cube on top, each block b of the block under it
    s2, XB, XT, y, prev, nar = 15, 84, 184, 16, None, []
    for _, e, (nw, nh, nd), lab, _ in cols:
        W, H, dx = nw * s2, nh * s2, nd * s2 * k
        ybb = y + H + dx                      # the block spans y (the back of its top face) to ybb
        nar.append(cuboid(XB - (W + dx) / 2, ybb, nw, nh, nd, s2, k))
        ym = ybb - H / 2                      # the middle of its front face
        nar.append(tx(XT, ym - 6, lab, 16, "start", weight=600) + tx(XT, ym + 22, f"{b ** e} = {pw(b, e, 19, lo=LO)}", 19, "start"))
        if prev is not None:
            nar.append(arrow([(XB, y - 6), (XB, prev + 6)], MUTED, 1.8, 9) + tx(XB + 12, (y + prev) / 2 + 5, f"× {b}", 15, "start", MUTED))
        prev, y = ybb, ybb + 38
    save("blocks", figure(640, 238, out, name), figure(NW, round(prev + 28), nar, name))


# 3 · 2304 in base five in a place-value chart
def placechart():
    b, digits = 5, "2304"; n = len(digits)
    pv = [b ** (n - 1 - i) for i in range(n)]
    dv = [int(d) * p for d, p in zip(digits, pv)]
    total = sum(dv)
    assert all(int(d) < b for d in digits) and total == int(digits, b) == 329 and dv == [250, 75, 0, 4]
    name = (f"A place-value chart of {say(digits, b)[0]}. The place values are {andl(pv)}. Each digit times its place value gives the digit values {andl(dv)}, "
            f"and the digit values add up to the number value, {total}.",
            f"Carta nilai tempat bagi {say(digits, b)[1]}. Nilai tempatnya ialah {andl(pv, True)}. Hasil darab setiap digit dengan nilai tempatnya memberi nilai digit {andl(dv, True)}, "
            f"dan hasil tambah nilai digit ialah nilai nombor, iaitu {total}.")
    # wide: one column per place, as the digits stand in the numeral
    x0, w0, w = 16, 156, 112; xe = x0 + w0 + n * w
    ys = [14]
    for h in (38, 46, 50, 64, 50): ys.append(ys[-1] + h)
    cxs = [x0 + w0 + (i + 0.5) * w for i in range(n)]
    out = [rect(x0, ys[0], w0, ys[-1] - ys[0], "none", HEAD), rect(x0 + w0, ys[0], n * w, ys[1] - ys[0], "none", HEAD)]
    g = "".join(f"M{x0} {y}H{xe}" for y in ys[1:-1]) + "".join(f"M{x0 + w0 + i * w} {ys[0]}V{ys[4]}" for i in range(n))
    out.append(line(g, RULE, 1.3) + rect(x0, ys[0], xe - x0, ys[-1] - ys[0], RULE, "none", 1.5))
    for r, lab in enumerate((T("Place value", "Nilai tempat"), "Digit", T("Digit value", "Nilai digit"),
                             T("Number value", "Nilai nombor")), start=1):
        out.append(tx(x0 + 12, (ys[r] + ys[r + 1]) / 2 + 5, lab, 15, "start", weight=600))
    for i, cx in enumerate(cxs):
        out.append(tx(cx, ys[0] + 26, pw(b, n - 1 - i, 18), 18, color=MUTED))
        out.append(tx(cx, ys[1] + 30, str(pv[i]), 20))
        out.append(tx(cx, ys[2] + 34, digits[i], 26, color=ACC, weight=700))
        out.append(tx(cx, ys[3] + 23, f"{digits[i]} × {pv[i]}", 15, color=MUTED) + tx(cx, ys[3] + 51, str(dv[i]), 22, color=BLUE, weight=600))
    out.append(tx(x0 + w0 + n * w / 2, ys[4] + 32, " + ".join(map(str, dv)) + f' = <tspan font-weight="700">{total}</tspan>', 20))
    out.append(tx(320, ys[5] + 42, num(digits, b, 24, " = " + num(str(total), 10, 24)), 24, weight=600))
    # narrow: the chart turned round, one row per place from b^3 down to b^0, the number value under it
    cw = (118, 76, 126); xl = [10]
    for c in cw: xl.append(xl[-1] + c)
    ccx = [(xl[i] + xl[i + 1]) / 2 for i in range(3)]
    yr = [12, 48] + [48 + 58 * (i + 1) for i in range(n)]     # the header, then the rows of the places
    yf = [yr[-1], yr[-1] + 32, yr[-1] + 76]                      # the number value: its label, then its sum
    nar = [rect(xl[0], yr[0], xl[3] - xl[0], yr[1] - yr[0], "none", HEAD), rect(xl[0], yf[0], xl[3] - xl[0], yf[1] - yf[0], "none", HEAD)]
    g = "".join(f"M{xl[0]} {y}H{xl[3]}" for y in yr[1:] + yf[1:2]) + "".join(f"M{x} {yr[0]}V{yr[-1]}" for x in xl[1:3])
    nar.append(line(g, RULE, 1.3) + rect(xl[0], yr[0], xl[3] - xl[0], yf[2] - yr[0], RULE, "none", 1.5))
    for c, lab in zip(ccx, (T("Place value", "Nilai tempat"), "Digit", T("Digit value", "Nilai digit"))):
        nar.append(tx(c, yr[0] + 23, lab, 15, weight=600))
    for i in range(n):
        yt = yr[1 + i]
        nar.append(tx(ccx[0], yt + 23, pw(b, n - 1 - i, 16, lo=LO), 16, color=MUTED) + tx(ccx[0], yt + 48, str(pv[i]), 20))
        nar.append(tx(ccx[1], yt + 38, digits[i], 26, color=ACC, weight=700))
        nar.append(tx(ccx[2], yt + 23, f"{digits[i]} × {pv[i]}", 15, color=MUTED) + tx(ccx[2], yt + 49, str(dv[i]), 22, color=BLUE, weight=600))
    nar.append(tx(xl[0] + 12, yf[0] + 21, T("Number value", "Nilai nombor"), 15, "start", weight=600))
    nar.append(tx(NW / 2, yf[1] + 29, " + ".join(map(str, dv)) + f' = <tspan font-weight="700">{total}</tspan>', 20))
    nar.append(tx(NW / 2, yf[2] + 40, num(digits, b, 24, " = " + num(str(total), 10, 24, lo=LO), lo=LO), 24, weight=600))
    save("placechart", figure(640, ys[5] + 62, out, name), figure(NW, yf[2] + 60, nar, name))


# 4 · repeated division of 45 by 2, as written on paper; the remainders read upward
def ladder():
    n, b = 45, 2
    seq, q = [(n, None)], n                   # (quotient, remainder of the division that gave it)
    while q:
        q, r = divmod(q, b); seq.append((q, r))
    digits = "".join(str(r) for _, r in reversed(seq[1:]))
    assert [r for _, r in seq[1:]] == [1, 0, 1, 1, 0, 1] and digits == "101101" and int(digits, b) == n
    qs, rs = [v for v, _ in seq[1:]], [r for _, r in seq[1:]]
    name = (f"Repeated division of {n} by {b}. The quotients are {andl(qs)}, and the remainders are {andl(rs)}. "
            f"Read from the bottom up, the remainders give {say(digits, b)[0]}.",
            f"Pembahagian berulang {n} dengan {b}. Hasil bahaginya ialah {andl(qs, True)}, dan bakinya ialah {andl(rs, True)}. "
            f"Baki yang dibaca dari bawah ke atas memberi {say(digits, b)[1]}.")

    def steps(xd, xbar, xn, xr, ys, size, under):
        """The divisions, one row each: divisor, the number divided, the bar and line, the remainder."""
        o, g = [], ""
        for i, (v, r) in enumerate(seq):
            y = ys[i]
            o.append(tx(xn, y, str(v), size, "end"))
            if v:                             # a division follows: divisor, bar and line
                o.append(tx(xd, y, str(b), size, "end"))
                g += f"M{xbar} {y - 28 if i == 0 else ys[i - 1] + 13}V{y + 13}H{xn + under}"
            if r is not None:
                o.append(tx(xr, y, str(r), size, color=ACC, weight=700))
        return o + [line(g, INK, 1.8) + tx(xr, ys[0], T("remainder", "baki"), 16, color=MUTED)]
    # wide: the arrow leads from the last remainder up to the first, then right to the numeral
    X = 72
    xd, xbar, xn, xr, xa = X + 40, X + 52, X + 130, X + 210, X + 252
    ys = [58 + 46 * i for i in range(len(seq))]
    out = steps(xd, xbar, xn, xr, ys, 24, 18)
    top = ys[1] - 8                           # from the last remainder up to the first, then to the numeral
    out.append(arrow([(xa, ys[-1] + 5), (xa, top), (xa + 54, top)], ACC, 2.2, 11))
    out.append(tx(xa + 66, top + 11, num(digits, b, 32), 32, "start", ACC, 700))
    out.append(tx(xa + 16, (ys[1] + ys[-1]) / 2 + 6, T("read upward", "baca dari bawah ke atas"), 18, "start", ACC))
    # narrow: the arrow goes up beside the remainders; what they read is written under the ladder
    yn = [46 + 42 * i for i in range(len(seq))]
    nar = steps(70, 82, 162, 228, yn, 24, 18)
    nar.append(arrow([(272, yn[-1] + 5), (272, yn[1] - 22)], ACC, 2.2, 11))
    nar.append(tx(NW / 2, yn[-1] + 48, T("read upward", "baca dari bawah ke atas"), 18, color=ACC))
    nar.append(tx(NW / 2, yn[-1] + 92, num(digits, b, 32, lo=LO), 32, color=ACC, weight=700))
    save("ladder", figure(640, ys[-1] + 30, out, name), figure(NW, yn[-1] + 122, nar, name))


# 5 · base two to base eight: groups of three from the right, the last group filled with zeros
def group3():
    data = []
    for s in ("101101", "1101011"):
        pad = (-len(s)) % 3; p = "0" * pad + s
        groups = [p[i:i + 3] for i in range(0, len(p), 3)]
        vals = [int(gr, 2) for gr in groups]
        res = "".join(map(str, vals))
        assert int(res, 8) == int(s, 2) and res == format(int(s, 2), "o")
        data.append((s, pad, groups, vals, res))
    assert [d[4] for d in data] == ["55", "153"] and [d[1] for d in data] == [0, 2]
    ZEROS = {1: ("the zero written in front only fills the last group", "sifar yang ditulis di hadapan hanya melengkapkan kumpulan terakhir"),
             2: ("the two zeros written in front only fill the last group", "dua sifar yang ditulis di hadapan hanya melengkapkan kumpulan terakhir")}
    each = [[f"{say(s, 2)[i]} {('gives the groups', 'memberi kumpulan')[i]} {andl([' '.join(g) for g in groups], i == 1)}, "
             f"{('worth', 'yang bernilai')[i]} {andl(vals, i == 1)}, {('so', 'maka')[i]} {say(res, 8)[i]}" + (f"; {ZEROS[pad][i]}" if pad else "")
             for s, pad, groups, vals, res in data] for i in (0, 1)]
    name = ("Base two to base eight, in groups of three digits from the right, each group read with the place values 4, 2 and 1. " + ". ".join(each[0]) + ".",
            "Penukaran daripada asas dua kepada asas lapan dengan pengumpulan tiga-tiga digit dari kanan; setiap kumpulan dibaca dengan nilai tempat 4, 2 dan 1. " + ". ".join(each[1]) + ".")
    BW, BH, GAP, DP = 82, 40, 14, 22

    def groups_row(XR, yc, groups, vals, pad):
        """The groups of one numeral, right-aligned at XR: the digits in a box, the place values 4, 2, 1 under them,
        then the value of the group. A zero written only to fill the last group is muted."""
        o, m = [], len(groups)
        bx = [XR - (m - gi) * BW - (m - 1 - gi) * GAP for gi in range(m)]
        yw, yv = yc + 42, yc + 76
        for gi, x in enumerate(bx):
            o.append(rect(x, yc - BH / 2, BW, BH, BLUE, BLUE_F, 1.6, rx=8))
            for k in range(3):
                faint = gi == 0 and k < pad   # a zero written only to fill the last group
                o.append((tx(x + 19 + DP * k, yc + 8, groups[gi][k], 22, color=MUTED, weight=400) if faint else tx(x + 19 + DP * k, yc + 8, groups[gi][k], 22, weight=600))
                         + tx(x + 19 + DP * k, yw, str((4, 2, 1)[k]), 15, color=MUTED))
            o.append(tx(x + BW / 2, yv, str(vals[gi]), 26, color=BLUE, weight=700))
        return o, bx, yv
    # wide: the numeral, its groups and the result on one line each
    XR = 470
    out = [tx(XR - BW - GAP / 2, 22, T("groups of three, from the right", "kumpulan tiga digit, dari kanan"), 15, color=MUTED),
           arrow([(XR, 36), (XR - 2 * BW - GAP, 36)], MUTED, 1.6, 8), line("M24 190H616", GRID, 1.2)]
    for (s, pad, groups, vals, res), yc in zip(data, (86, 236)):
        o, bx, yv = groups_row(XR, yc, groups, vals, pad); out += o
        out.append(tx(bx[0] - 50, yc + 8, num(s, 2, 22), 22, "end", weight=600) + arrow([(bx[0] - 42, yc), (bx[0] - 8, yc)]))
        out.append(arrow([(XR + 14, yv - 9), (XR + 48, yv - 9)]) + tx(XR + 58, yv, num(res, 8, 26), 26, "start", ACC, 700))
    # narrow: the numeral above its groups, the result under them
    XN = 318
    nar = [tx(XN - BW - GAP / 2, 22, T("groups of three, from the right", "kumpulan tiga digit, dari kanan"), 15, color=MUTED),
           arrow([(XN, 36), (XN - 2 * BW - GAP, 36)], MUTED, 1.6, 8)]
    for k, ((s, pad, groups, vals, res), yc) in enumerate(zip(data, (104, 306))):
        if k: nar.append(line(f"M24 {yc - 74}H{NW - 24}", GRID, 1.2))
        o, bx, yv = groups_row(XN, yc, groups, vals, pad); nar += o
        mid = (bx[0] + XN) / 2
        nar.append(tx(mid, yc - 36, num(s, 2, 22, lo=LO), 22, weight=600))
        nar.append(arrow([(mid - 58, yv + 29), (mid - 24, yv + 29)]) + tx(mid - 14, yv + 38, num(res, 8, 26, lo=LO), 26, "start", ACC, 700))
    save("group3", figure(640, 330, out, name), figure(NW, 306 + 76 + 62, nar, name))


# 6 · 243 + 132 in base five in column form, with the regrouped 1s above
def carry():
    b, top, bot = 5, "243", "132"; n = len(top)
    work, cin, res = [], 0, ""
    for i in range(n):                        # column i holds b^i; work from the right
        a, c = int(top[-1 - i]), int(bot[-1 - i]); t = a + c + cin
        work.append((i, a, c, cin, t)); res = str(t % b) + res; cin = t // b
    assert cin == 0 and res == "430" and int(res, b) == int(top, b) + int(bot, b) == 115
    assert [w[4] for w in work] == [5, 8, 4] and [w[3] for w in work] == [0, 1, 1]
    PLUS, EQ = ("plus", "tambah"), ("equals", "sama dengan")

    def spoken(i):
        out = []
        for _, a, c, cin_, t in work:
            terms = f" {PLUS[i]} ".join(map(str, [a, c] + ([cin_] if cin_ else [])))
            if t >= b:
                out.append(f"{terms} {EQ[i]} {t}, {('which is', 'iaitu')[i]} {say(f'{t // b}{t % b}', b)[i]}: "
                           + (f"write {t % b} and regroup {t // b}." if i == 0 else f"tulis {t % b} dan kumpul semula {t // b}."))
            else:
                out.append(f"{terms} {EQ[i]} {t}: " + (f"write {t}." if i == 0 else f"tulis {t}."))
        return " ".join(out)
    name = (f"{say(top, b)[0]} plus {say(bot, b)[0]} in column form, column by column from the right. {spoken(0)} So the sum is {say(res, b)[0]}.",
            f"{say(top, b)[1]} tambah {say(bot, b)[1]} dalam bentuk lazim, lajur demi lajur dari kanan. {spoken(1)} Maka hasil tambahnya ialah {say(res, b)[1]}.")

    def column_form(XC, yh, yc, y1, y2, yl, yr, lo):
        cx = lambda i: XC[n - 1 - i]
        o = []
        for i, a, c, cin_, t in work:
            o.append(tx(cx(i), yh, pw(b, i, 16, lo=lo), 16, color=MUTED))
            if cin_: o.append(tx(cx(i), yc, str(cin_), 18, color=ACC, weight=700))
            o.append(tx(cx(i), y1, str(a), 30) + tx(cx(i), y2, str(c), 30) + tx(cx(i), yr, res[n - 1 - i], 30, weight=700))
        for y in (y1, y2, yr):
            o.append(tx(XC[-1] + 13, y, sub(b, 19), 30, "start", weight=700 if y == yr else None))
        o.append(tx(XC[0] - 52, y2, "+", 30) + line(f"M{XC[0] - 68} {yl}H{XC[-1] + 40}", INK, 2))
        return o

    def notes(xn, y0, dy, lo):
        """What happens in each column, from the right: the sum, then what is written and regrouped."""
        o = []
        for k, (i, a, c, cin_, t) in enumerate(work):
            y = y0 + dy * k
            s = f"{a} + {c}" + (f" + {cin_}" if cin_ else "") + f" = {t}" + (" = " + num(f"{t // b}{t % b}", b, 19, lo=lo) if t >= b else "")
            o.append(tx(xn, y, pw(b, i, 17, lo=lo), 17, "start", MUTED, 600) + tx(xn + 34, y, s, 19, "start"))
            if t >= b:
                note = T(f'write {t % b}, <tspan fill="{ACC}">regroup {t // b}</tspan>', f'tulis {t % b}, <tspan fill="{ACC}">kumpul semula {t // b}</tspan>')
            else:
                note = T(f"write {t}", f"tulis {t}")
            o.append(tx(xn + 34, y + 30, note, 16, "start", MUTED))
        return o
    # wide: the column form on the left, what happens in each column on its right
    out = column_form((150, 202, 254), 36, 76, 120, 164, 186, 228, 13) + notes(346, 70, 66, 13)
    # narrow: what happens in each column under the column form
    nar = column_form((134, 186, 238), 30, 64, 106, 148, 168, 208, LO) + notes(70, 260, 62, LO)
    save("carry", figure(640, 252, out, name), figure(NW, 260 + 2 * 62 + 48, nar, name))


if __name__ == "__main__":
    collect(); blocks(); placechart(); ladder(); group3(); carry()
