# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia
"""Figures of Form 4 Chapter 1 (Quadratic Functions and Equations in One Variable), written to out/t4b01/.

Original drawings made from the mathematics; the functions and numbers are this site's own.
    python3 src/figs/figs_t4b01.py
"""
import pathlib
from figlib import *

OUT = pathlib.Path(__file__).resolve().parent / "out" / "t4b01"; OUT.mkdir(parents=True, exist_ok=True)


def save(name, svg):
    (OUT / f"{name}.svg").write_text(svg); print("fig", name, len(svg) // 1024, "kB")


# 1 · the two shapes: a > 0 (minimum point) and a < 0 (maximum point), each with its axis of symmetry
def shapes():
    a = Panel(300, 250, (-2, 7), (-6, 7)).axes()
    a.vline(2.5, color=BLUE, y0=-5.2, y1=6.6).curve(lambda x: (x - 2.5) ** 2 - 4).point(2.5, -4)
    a.text(2.5, -4, T("minimum point", "titik minimum"), dx=10, dy=15, anchor="start", size=12.5)
    a.text(2.5, 3.2, T("axis of symmetry", "paksi simetri"), dx=14, anchor="middle", size=12, color=BLUE, rot=-90)
    b = Panel(300, 250, (-2, 7), (-7, 6)).axes()
    b.vline(2.5, color=BLUE, y0=-6.6, y1=5.2).curve(lambda x: -(x - 2.5) ** 2 + 4).point(2.5, 4)
    b.text(2.5, 4, T("maximum point", "titik maksimum"), dx=10, dy=-8, anchor="start", size=12.5)
    b.text(2.5, -3.4, T("axis of symmetry", "paksi simetri"), dx=14, anchor="middle", size=12, color=BLUE, rot=-90)
    save("shapes", figure(640, 290, [caption(150, 20, it("a") + " &gt; 0"), caption(490, 20, it("a") + " &lt; 0"), a.g(0, 34), b.g(340, 34)],
                          ("The two shapes of the graph of a quadratic function", "Dua bentuk graf fungsi kuadratik")))


# 2 · many-to-one: two different x give the same f(x)
def many():
    p = Panel(420, 300, (-4, 6), (-5.5, 9)).grid(1, 1).axes()
    f = lambda x: x * x - 2 * x - 3
    p.curve(f).vline(1, color=BLUE, y0=-5.2, y1=8.6)
    p.hline(5, color=GOLD, x0=-2, x1=4, dash="6 4", width=1.6).vline(-2, color=GOLD, y0=0, y1=5, dash="3 3").vline(4, color=GOLD, y0=0, y1=5, dash="3 3")
    p.point(-2, 5, GOLD).point(4, 5, GOLD).ticks(xs=(-2, 4), ys=(5,))
    p.text(-2, 5, "(−2, 5)", dx=-8, dy=-8, anchor="end", size=12.5).text(4, 5, "(4, 5)", dx=8, dy=-8, anchor="start", size=12.5)
    p.text(1, 8.6, it("x") + " = 1", dx=6, dy=6, anchor="start", size=12.5, color=BLUE)
    p.text(1, 5, T("3 units", "3 unit"), dx=-52, dy=-6, size=11.5, color=GOLD).text(1, 5, T("3 units", "3 unit"), dx=52, dy=-6, size=11.5, color=GOLD)
    p.text(5.2, -4.6, it("f") + "(" + it("x") + ") = " + it("x") + "² − 2" + it("x") + " − 3", anchor="end", size=12.5, color=ACC)
    save("many", figure(420, 300, [p.g()], ("Two different inputs give the same output", "Dua input yang berbeza memberi output yang sama")))


# 3 · what a, b and c do: three small panels
def abc():
    A = Panel(250, 240, (-4, 4), (-5, 8)).axes()
    for k, (a_, col, lab) in enumerate(((2, ACC, "2"), (1, BLUE, "1"), (0.4, GREEN, "0.4"))):
        A.curve(lambda x, a_=a_: a_ * x * x, color=col).text(-3.95, -2.0 - 1.1 * k, it("a") + " = " + lab, size=12, color=col, anchor="start", weight=600)
    A.curve(lambda x: -x * x, color=GOLD).text(3.95, -4.2, it("a") + " = −1", size=12, color=GOLD, anchor="end", weight=600)
    Bp = Panel(250, 240, (-4, 4), (-6.6, 8)).axes()
    for b_, col, lab in ((-4, ACC, "−4"), (0, BLUE, "0"), (4, GREEN, "4")):
        Bp.curve(lambda x, b_=b_: x * x + b_ * x, color=col)
        if b_: Bp.vline(-b_ / 2, color=col, y0=-5.0, y1=-4.0, dash="3 3")
        Bp.text(-b_ / 2, -6.2, it("b") + " = " + lab, size=12, color=col, weight=600, dx=0 if b_ > 0 else (17 if b_ == 0 else 12))   # b = 0: clear of the axis
    C = Panel(250, 240, (-4, 4), (-5, 8)).axes()
    for c_, col, lab in ((3, ACC, "3"), (0, BLUE, "0"), (-3, GREEN, "−3")):
        C.curve(lambda x, c_=c_: 0.6 * x * x + c_, color=col).point(0, c_, col, r=3.4).text(0, c_, it("c") + " = " + lab, dx=9, dy=14, size=12, color=col, anchor="start", weight=600)
    save("abc", figure(790, 290, [caption(125, 20, T("change " + it("a"), "ubah " + it("a"))), caption(395, 20, T("change " + it("b"), "ubah " + it("b"))), caption(665, 20, T("change " + it("c"), "ubah " + it("c"))),
                                 A.g(0, 36), Bp.g(270, 36), C.g(540, 36)], ("The effect of a, b and c on the graph", "Kesan a, b dan c terhadap graf")))


# 4 · roots are where the graph meets the x-axis: two, one, none
def roots():
    ps = []
    for k, (f, pts, cap) in enumerate(((lambda x: (x - 1) * (x - 4), (1, 4), T("two different roots", "dua punca berbeza")),
                                         (lambda x: (x - 2.5) ** 2, (2.5,), T("two equal roots", "dua punca sama")),
                                         (lambda x: (x - 2.5) ** 2 + 2, (), T("no real root", "tiada punca nyata")))):
        p = Panel(240, 220, (-1, 6), (-3.5, 7)).axes(origin=False)
        p.curve(f)
        for x in pts: p.point(x, 0, BLUE, r=4.5)
        ps += [caption(120 + 260 * k, 20, cap), p.g(260 * k, 34)]
    save("roots", figure(760, 268, ps, ("A quadratic equation can have two different roots, two equal roots or no real root", "Persamaan kuadratik boleh mempunyai dua punca berbeza, dua punca sama atau tiada punca nyata")))


# 5 · from a situation to an equation: a rectangular plot, x by (x + 5), area 84 m²
def plot():
    w, h = 420, 230; x0, y0, rw, rh = 70, 40, 280, 130
    s = (f'<rect x="{x0}" y="{y0}" width="{rw}" height="{rh}" fill="#eaf3ea" stroke="{GREEN}" stroke-width="2"/>'
         + "".join(f'<path d="M{x0 + 20 + 40 * i} {y0 + 14}v{rh - 28}" stroke="{GREEN}" stroke-width="1" opacity=".45"/>' for i in range(7))
         + f'<text x="{x0 + rw / 2}" y="{y0 + rh / 2 + 5}" font-size="15" text-anchor="middle" fill="{INK}" font-weight="600">{T("area", "luas")} = 84 m²</text>'
         + f'<path d="M{x0} {y0 + rh + 22}h{rw}m-7 -4l7 4l-7 4M{x0 + 7} {y0 + rh + 18}l-7 4l7 4" stroke="{INK}" stroke-width="1.2" fill="none"/>'
         + f'<text x="{x0 + rw / 2}" y="{y0 + rh + 44}" font-size="14" text-anchor="middle" fill="{INK}">({it("x")} + 5) m</text>'
         + f'<path d="M{x0 - 22} {y0}v{rh}m-4 -7l4 7l4 -7M{x0 - 26} {y0 + 7}l4 -7l4 7" stroke="{INK}" stroke-width="1.2" fill="none"/>'
         + f'<text x="{x0 - 32}" y="{y0 + rh / 2 + 5}" font-size="14" text-anchor="end" fill="{INK}">{it("x")} m</text>')
    save("plot", figure(w, h, [s], ("A rectangular plot whose length is 5 m more than its width", "Batas sayur berbentuk segi empat tepat yang panjangnya 5 m lebih daripada lebarnya")))


# 6 · a finished sketch: f(x) = −x² + 2x + 8
def sketch():
    p = Panel(420, 330, (-4, 6), (-4, 11)).axes()
    f = lambda x: -x * x + 2 * x + 8
    p.vline(1, color=BLUE, y0=-3.6, y1=10.6).curve(f)
    p.point(-2, 0).point(4, 0).point(0, 8).point(1, 9)
    p.text(-2, 0, "−2", dx=12, dy=17, size=13).text(4, 0, "4", dx=-10, dy=17, size=13).text(0, 8, "8", dx=-9, dy=-4, anchor="end", size=13)
    p.text(1, 9, "(1, 9)", dx=8, dy=-8, anchor="start", size=13).text(1, -3.6, it("x") + " = 1", dx=6, dy=0, anchor="start", size=12.5, color=BLUE)
    save("sketch", figure(420, 330, [p.g()], ("Sketch of f(x) = −x² + 2x + 8", "Lakaran f(x) = −x² + 2x + 8")))


# 7 · the sketch of Example 3: f(x) = x² − 6x + 5
def sketch2():
    p = Panel(420, 330, (-2, 8), (-6, 9)).axes()
    f = lambda x: x * x - 6 * x + 5
    p.vline(3, color=BLUE, y0=-5.6, y1=8.6).curve(f)
    p.point(1, 0).point(5, 0).point(0, 5).point(3, -4)
    p.text(1, 0, "1", dx=10, dy=-8, size=13).text(5, 0, "5", dx=-10, dy=-8, size=13).text(0, 5, "5", dx=-9, dy=4, anchor="end", size=13)
    p.text(3, -4, "(3, −4)", dx=8, dy=16, anchor="start", size=13).text(3, 8.6, it("x") + " = 3", dx=6, dy=10, anchor="start", size=12.5, color=BLUE)
    save("sketch2", figure(420, 330, [p.g()], ("Sketch of f(x) = x² − 6x + 5", "Lakaran f(x) = x² − 6x + 5")))


if __name__ == "__main__":
    shapes(); many(); abc(); roots(); plot(); sketch(); sketch2()
