# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia
"""Figures of Form 4 Chapter 2 (Number Bases), written to out/t4b02/.

Original drawings made from the mathematics; the numbers are this site's own (build spec, section 9). Each figure
works out what it draws (the collection, the place values, the repeated division, the groups of three, the column
sum) and checks it before the file is written, so a drawn number cannot drift from its definition.
Drawn 640 px wide; the text is 13 px or more so that it stays legible when a phone shows the figure about 340 px
wide. Like the figures of Chapter 1 they sit on the light "paper" panel in both themes, so the colours are fixed.
    python3 src/figs/figs_t4b02.py
"""
import math, pathlib
from figlib import *

OUT = pathlib.Path(__file__).resolve().parent / "out" / "t4b02"; OUT.mkdir(parents=True, exist_ok=True)
RULE, HEAD = "#c9c1bc", "#f3efec"                          # table rules, header cells
BLUE_T, BLUE_L, BLUE_D, BLUE_F = "#dbe7f5", "#eef4fb", "#bcd2ec", "#f4f8fd"   # tints of BLUE
ACC_T = "#f6e1e8"                                           # tint of ACC


def save(name, svg):
    (OUT / f"{name}.svg").write_text(svg); print("fig", name, len(svg) // 1024, "kB")


# ---- small drawing helpers (coordinates in px of the 640-wide drawing) ----
def f1(v):
    s = f"{v:.1f}"
    return s[:-2] if s.endswith(".0") else s


def tx(x, y, s, size=15, anchor="middle", color=INK, weight=None, opacity=None):
    w = f' font-weight="{weight}"' if weight else ""
    o = f' opacity="{opacity}"' if opacity is not None else ""
    return f'<text x="{f1(x)}" y="{f1(y)}" font-size="{size}" text-anchor="{anchor}" fill="{color}"{w}{o}>{s}</text>'


def num(digits, base, size, after=""):
    """A numeral with its base as a subscript, inside a <text> of font size `size`: num("43", 5, 22). Text that
    follows it in the same <text> goes in `after`, so that it is set back on the baseline (figlib.sub)."""
    return f"{digits}{sub(base, max(13, round(size * 0.65)), after)}"


def pw(b, e, size, after=""):
    """The power b^e, inside a <text> of font size `size`; text that follows it goes in `after` (figlib.sup)."""
    return f"{b}{sup(e, max(13, round(size * 0.72)), after)}"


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
def collect():
    n, PITCH, R, GAP, PAD = 23, 21, 8, 18, 6
    ROWS = (66, 100, 138)                     # the marbles lie in rows of ten, with a gap after the fifth
    out = [line("M320 16V292", GRID, 1.2)]
    for b, cx, title, glab in ((10, 160, T("Base ten", "Asas sepuluh"), T("groups of ten", "kumpulan sepuluh")),
                               (5, 480, T("Base five", "Asas lima"), T("groups of five", "kumpulan lima"))):
        q, r = divmod(n, b)
        assert q * b + r == n and 0 < q < b, "one round of collecting gives a two-digit numeral"
        xs = cx - (9 * PITCH + GAP) / 2
        pos = [(xs + (j % 10) * PITCH + (GAP if j % 10 >= 5 else 0), ROWS[j // 10]) for j in range(n)]
        out.append(tx(cx, 30, title, 16, weight=600))
        for g in range(q):                    # a loop around each full group of b marbles
            grp = pos[g * b:(g + 1) * b]
            assert len(grp) == b and len({y for _, y in grp}) == 1, "a group lies in one row"
            x0, x1 = grp[0][0] - R - PAD, grp[-1][0] + R + PAD; y0 = grp[0][1] - R - PAD
            out.append(rect(x0, y0, x1 - x0, 2 * (R + PAD), BLUE, BLUE_F, 1.8, rx=R + PAD))
        for j, (x, y) in enumerate(pos):
            left = j >= q * b                 # not in a full group: left over
            out.append(circ(x, y, R, ACC_T if left else BLUE_T, ACC if left else BLUE, 1.5)
                       + circ(x - 2.6, y - 2.6, 2.2, "#ffffff"))
        assert sum(1 for j in range(n) if j >= q * b) == r
        # the count as a two-place chart: groups | ones, then the numeral
        w0, w1, ty = 150, 80, 166; x0 = cx - (w0 + w1) / 2
        out.append(rect(x0, ty, w0 + w1, 30, "none", HEAD) + rect(x0, ty, w0 + w1, 76, RULE, "none", 1.3)
                   + line(f"M{f1(x0 + w0)} {ty}v76M{f1(x0)} {ty + 30}h{w0 + w1}", RULE, 1.3))
        out.append(tx(x0 + w0 / 2, ty + 20, glab, 15, color=MUTED) + tx(x0 + w0 + w1 / 2, ty + 20, T("ones", "sa"), 15, color=MUTED))
        out.append(tx(x0 + w0 / 2, ty + 62, str(q), 26, color=BLUE, weight=600) + tx(x0 + w0 + w1 / 2, ty + 62, str(r), 26, color=ACC, weight=600))
        numeral = f"{q}{r}"; assert int(numeral, b) == n
        out.append(tx(cx, 284, num(numeral, b, 28), 28, weight=600))
    save("collect", figure(640, 306, out, "The same 23 marbles collected in groups of ten give 23 in base ten; in groups of five they give 43 in base five"))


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
    cols = ((85, 3, (5, 5, 5), T("cube", "kubus")), (250, 2, (5, 5, 1), T("flat", "kepingan")),
            (410, 1, (1, 5, 1), T("long", "batang")), (555, 0, (1, 1, 1), "unit"))
    out, shape = [], []
    for cx, e, (nw, nh, nd), name in cols:
        assert nw * nh * nd == b ** e, "the block holds b^e units"
        W, dx = nw * s, nd * s * k; x = cx - (W + dx) / 2
        out.append(cuboid(x, yb, nw, nh, nd, s, k)); shape.append((x, W, dx))
        out.append(tx(cx, yb + 34, name, 16, weight=600) + tx(cx, yb + 64, f"{b ** e} = {pw(b, e, 19)}", 19))
    right = lambda x, W, dx, h: x + W + min(h, dx)    # the right edge of a block, h px above the line it stands on
    for L, Rb in zip(shape, shape[1:]):             # each block is b of the block on its right
        out.append(arrow([(Rb[0] - 8, yb - 10), (right(*L, 10) + 8, yb - 10)], MUTED, 1.8, 9)
                   + tx((right(*L, 34) + Rb[0]) / 2, yb - 22, f"× {b}", 15, color=MUTED))
    save("blocks", figure(640, 238, out, "Base-five blocks: a unit is 1, a long is 5, a flat is 25 and a cube is 125, each five times the block on its right"))


# 3 · 2304 in base five in a place-value chart
def placechart():
    b, digits = 5, "2304"; n = len(digits)
    pv = [b ** (n - 1 - i) for i in range(n)]
    dv = [int(d) * p for d, p in zip(digits, pv)]
    total = sum(dv)
    assert all(int(d) < b for d in digits) and total == int(digits, b) == 329 and dv == [250, 75, 0, 4]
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
    save("placechart", figure(640, ys[5] + 62, out, "2304 in base five in a place-value chart: the digit values 250, 75, 0 and 4 add up to 329"))


# 4 · repeated division of 45 by 2, as written on paper; the remainders read upward
def ladder():
    n, b = 45, 2
    seq, q = [(n, None)], n                   # (quotient, remainder of the division that gave it)
    while q:
        q, r = divmod(q, b); seq.append((q, r))
    digits = "".join(str(r) for _, r in reversed(seq[1:]))
    assert [r for _, r in seq[1:]] == [1, 0, 1, 1, 0, 1] and digits == "101101" and int(digits, b) == n
    X = 72
    xd, xbar, xn, xr, xa = X + 40, X + 52, X + 130, X + 210, X + 252
    ys = [58 + 46 * i for i in range(len(seq))]
    out, g = [], ""
    for i, (v, r) in enumerate(seq):
        y = ys[i]
        out.append(tx(xn, y, str(v), 24, "end"))
        if v:                                 # a division follows: divisor, bar and line
            out.append(tx(xd, y, str(b), 24, "end"))
            g += f"M{xbar} {y - 28 if i == 0 else ys[i - 1] + 13}V{y + 13}H{xn + 18}"
        if r is not None:
            out.append(tx(xr, y, str(r), 24, color=ACC, weight=700))
    out.append(line(g, INK, 1.8) + tx(xr, ys[0], T("remainder", "baki"), 16, color=MUTED))
    top = ys[1] - 8                           # from the last remainder up to the first, then to the numeral
    out.append(arrow([(xa, ys[-1] + 5), (xa, top), (xa + 54, top)], ACC, 2.2, 11))
    out.append(tx(xa + 66, top + 11, num(digits, b, 32), 32, "start", ACC, 700))
    out.append(tx(xa + 16, (ys[1] + ys[-1]) / 2 + 6, T("read upward", "baca dari bawah ke atas"), 18, "start", ACC))
    save("ladder", figure(640, ys[-1] + 30, out, "Repeated division of 45 by 2: the remainders read upward give 101101 in base two"))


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
    XR, BW, BH, GAP, DP = 470, 82, 40, 14, 22
    out = [tx(XR - BW - GAP / 2, 22, T("groups of three, from the right", "kumpulan tiga digit, dari kanan"), 15, color=MUTED),
           arrow([(XR, 36), (XR - 2 * BW - GAP, 36)], MUTED, 1.6, 8), line("M24 190H616", GRID, 1.2)]
    for (s, pad, groups, vals, res), yc in zip(data, (86, 236)):
        m = len(groups)
        bx = [XR - (m - gi) * BW - (m - 1 - gi) * GAP for gi in range(m)]
        yw, yv = yc + 42, yc + 76
        for gi, x in enumerate(bx):
            out.append(rect(x, yc - BH / 2, BW, BH, BLUE, BLUE_F, 1.6, rx=8))
            for k in range(3):
                faint = gi == 0 and k < pad   # a zero written only to fill the last group
                out.append(tx(x + 19 + DP * k, yc + 8, groups[gi][k], 22, weight=600, opacity=.3 if faint else None)
                           + tx(x + 19 + DP * k, yw, str((4, 2, 1)[k]), 15, color=MUTED))
            out.append(tx(x + BW / 2, yv, str(vals[gi]), 26, color=BLUE, weight=700))
        out.append(tx(bx[0] - 50, yc + 8, num(s, 2, 22), 22, "end", weight=600) + arrow([(bx[0] - 42, yc), (bx[0] - 8, yc)]))
        out.append(arrow([(XR + 14, yv - 9), (XR + 48, yv - 9)]) + tx(XR + 58, yv, num(res, 8, 26), 26, "start", ACC, 700))
    save("group3", figure(640, 330, out, "Base two to base eight in groups of three from the right: 101101 gives 55 and 1101011 gives 153"))


# 6 · 243 + 132 in base five in column form, with the regrouped 1s above
def carry():
    b, top, bot = 5, "243", "132"; n = len(top)
    work, cin, res = [], 0, ""
    for i in range(n):                        # column i holds b^i; work from the right
        a, c = int(top[-1 - i]), int(bot[-1 - i]); t = a + c + cin
        work.append((i, a, c, cin, t)); res = str(t % b) + res; cin = t // b
    assert cin == 0 and res == "430" and int(res, b) == int(top, b) + int(bot, b) == 115
    assert [w[4] for w in work] == [5, 8, 4] and [w[3] for w in work] == [0, 1, 1]
    XC = (150, 202, 254)                      # column centres from the left: b^2, b^1, b^0
    cx = lambda i: XC[n - 1 - i]
    yh, yc, y1, y2, yl, yr = 36, 76, 120, 164, 186, 228
    out = []
    for i, a, c, cin_, t in work:
        out.append(tx(cx(i), yh, pw(b, i, 16), 16, color=MUTED))
        if cin_: out.append(tx(cx(i), yc, str(cin_), 18, color=ACC, weight=700))
        out.append(tx(cx(i), y1, str(a), 30) + tx(cx(i), y2, str(c), 30) + tx(cx(i), yr, res[n - 1 - i], 30, weight=700))
    for y in (y1, y2, yr):
        out.append(tx(XC[-1] + 13, y, sub(b, 19), 30, "start", weight=700 if y == yr else None))
    out.append(tx(XC[0] - 52, y2, "+", 30) + line(f"M{XC[0] - 68} {yl}H{XC[-1] + 40}", INK, 2))
    xn = 346
    for k, (i, a, c, cin_, t) in enumerate(work):
        y = 70 + 66 * k
        s = f"{a} + {c}" + (f" + {cin_}" if cin_ else "") + f" = {t}" + (" = " + num(f"{t // b}{t % b}", b, 19) if t >= b else "")
        out.append(tx(xn, y, pw(b, i, 17), 17, "start", MUTED, 600) + tx(xn + 34, y, s, 19, "start"))
        if t >= b:
            say = T(f'write {t % b}, <tspan fill="{ACC}">regroup {t // b}</tspan>', f'tulis {t % b}, <tspan fill="{ACC}">kumpul semula {t // b}</tspan>')
        else:
            say = T(f"write {t}", f"tulis {t}")
        out.append(tx(xn + 34, y + 30, say, 16, "start", MUTED))
    save("carry", figure(640, 252, out, "243 base five plus 132 base five in column form, with the regrouped 1s above, gives 430 base five"))


if __name__ == "__main__":
    collect(); blocks(); placechart(); ladder(); group3(); carry()
