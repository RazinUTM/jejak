# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia
"""A small SVG writer for the figures of JEJAK Matematik: axes, curves, points and bilingual labels.

Every figure is drawn here from the mathematics (no figure is copied from a textbook). The figures sit on a light
"paper" panel in both themes, so the colours are fixed. A label is written once per language:
T("axis of symmetry", "paksi simetri") gives two <tspan>s, and the page shows the one of the chosen language.
The figure's accessible name is given the same way, as a pair: figure(w, h, parts, (EN, MS)).
"""
import html
INK, MUTED, GRID = "#1b2330", "#6b6468", "#e4ded9"
ACC, BLUE, GOLD, GREEN = "#830f3e", "#1f5fa8", "#b9770e", "#237a4d"
FONT = "'IBM Plex Sans', system-ui, sans-serif"


def T(en, ms):
    return f'<tspan class="en">{en}</tspan><tspan class="ms">{ms}</tspan>'


def it(s):
    return f'<tspan font-style="italic">{s}</tspan>'


def shift(size):
    """How far a subscript of font size `size` (px) drops below the baseline, or a superscript rises above it, in
    user units: half the line height of IBM Plex Sans (ascent 1.025 em plus descent 0.275 em, each rounded to whole
    pixels). That is where Chromium places baseline-shift="sub" and "super", which the figures were drawn and checked
    with; written as dy, the same offset holds in every browser (Firefox ignores baseline-shift in SVG text)."""
    return ((1025 * size + 500) // 1000 + (275 * size + 500) // 1000) / 2


def sub(s, size, after=""):
    """A subscript inside a <text>, at font size `size` (px): the base of a numeral, 43 + sub(5, 14) for 43 in base
    five. It is moved down with dy. Text that follows it in the same <text> must be passed as `after`, which is
    moved back up onto the baseline: "2304" + sub(5, 16, " = 329" + sub(10, 16))."""
    d = shift(size)
    return f'<tspan dy="{d:g}" font-size="{size}">{s}</tspan>' + (f'<tspan dy="{-d:g}">{after}</tspan>' if after else "")


def sup(s, size, after=""):
    """A superscript inside a <text>, at font size `size` (px): an index, 5 + sup(3, 13) for 5 cubed. Written as a
    tspan rather than a Unicode superscript, which the self-hosted font lacks for 0. It is moved up with dy; text
    that follows it in the same <text> must be passed as `after`, which is moved back down onto the baseline."""
    d = shift(size)
    return f'<tspan dy="{-d:g}" font-size="{size}">{s}</tspan>' + (f'<tspan dy="{d:g}">{after}</tspan>' if after else "")


class Panel:
    """One set of axes of w x h pixels showing x in xr and y in yr."""
    _n = 0

    def __init__(self, w, h, xr, yr, pad=(30, 14, 18, 26)):
        self.w, self.h, self.xr, self.yr = w, h, xr, yr
        self.l, self.r, self.t, self.b = pad
        Panel._n += 1; self.id = f"cp{Panel._n}"
        self.out = [f'<clipPath id="{self.id}"><rect x="{self.l}" y="{self.t - 4}" width="{w - self.l - self.r}" height="{h - self.t - self.b + 8}"/></clipPath>']

    def X(self, x): return self.l + (x - self.xr[0]) / (self.xr[1] - self.xr[0]) * (self.w - self.l - self.r)
    def Y(self, y): return self.t + (self.yr[1] - y) / (self.yr[1] - self.yr[0]) * (self.h - self.t - self.b)

    def grid(self, dx=1, dy=1):
        g = ""
        x = int(self.xr[0] // dx) * dx
        while x <= self.xr[1]:
            if x >= self.xr[0]: g += f'M{self.X(x):.1f} {self.t}V{self.h - self.b}'
            x += dx
        y = int(self.yr[0] // dy) * dy
        while y <= self.yr[1]:
            if y >= self.yr[0]: g += f'M{self.l} {self.Y(y):.1f}H{self.w - self.r}'
            y += dy
        self.out.append(f'<path d="{g}" stroke="{GRID}" stroke-width="1" fill="none"/>'); return self

    def axes(self, xl="x", yl="f(x)", origin=True):
        x0, y0 = self.X(0), self.Y(0)
        self.out.append(f'<g stroke="{INK}" stroke-width="1.3" fill="none"><path d="M{self.l - 6} {y0:.1f}H{self.w - self.r + 8}m-7 -4l7 4l-7 4"/>'
                        f'<path d="M{x0:.1f} {self.h - self.b + 6}V{self.t - 10}m-4 7l4 -7l4 7"/></g>')
        self.raw_text(self.w - self.r + 8, y0 + 16, it(xl), anchor="end")
        self.raw_text(x0 + 8, self.t - 2, it(yl), anchor="start")
        if origin: self.raw_text(x0 - 6, y0 + 15, "O", anchor="end", italic=True)
        return self

    def ticks(self, xs=(), ys=()):
        for x in xs:
            self.out.append(f'<path d="M{self.X(x):.1f} {self.Y(0) - 3:.1f}v6" stroke="{INK}" stroke-width="1.2"/>')
            self.raw_text(self.X(x), self.Y(0) + 16, str(x).replace("-", "−"), size=12)
        for y in ys:
            self.out.append(f'<path d="M{self.X(0) - 3:.1f} {self.Y(y):.1f}h6" stroke="{INK}" stroke-width="1.2"/>')
            self.raw_text(self.X(0) - 7, self.Y(y) + 4, str(y).replace("-", "−"), size=12, anchor="end")
        return self

    def curve(self, f, color=ACC, width=2.4, dash=None, x0=None, x1=None, n=120):
        x0 = self.xr[0] if x0 is None else x0; x1 = self.xr[1] if x1 is None else x1
        ylo, yhi = self.yr[0] - 0.6 * (self.yr[1] - self.yr[0]), self.yr[1] + 0.6 * (self.yr[1] - self.yr[0])
        d, pen = "", False
        for i in range(n + 1):
            x = x0 + (x1 - x0) * i / n; y = f(x)
            if y < ylo or y > yhi: pen = False; continue
            d += f'{"L" if pen else "M"}{self.X(x):.1f} {self.Y(y):.1f}'; pen = True
        da = f' stroke-dasharray="{dash}"' if dash else ""
        self.out.append(f'<path d="{d}" stroke="{color}" stroke-width="{width}" fill="none" stroke-linejoin="round" stroke-linecap="round" clip-path="url(#{self.id})"{da}/>'); return self

    def vline(self, x, color=INK, dash="5 4", y0=None, y1=None, width=1.1):
        y0 = self.yr[0] if y0 is None else y0; y1 = self.yr[1] if y1 is None else y1
        self.out.append(f'<path d="M{self.X(x):.1f} {self.Y(y0):.1f}V{self.Y(y1):.1f}" stroke="{color}" stroke-width="{width}" stroke-dasharray="{dash}" fill="none"/>'); return self

    def hline(self, y, color=INK, dash="5 4", x0=None, x1=None, width=1.1):
        x0 = self.xr[0] if x0 is None else x0; x1 = self.xr[1] if x1 is None else x1
        self.out.append(f'<path d="M{self.X(x0):.1f} {self.Y(y):.1f}H{self.X(x1):.1f}" stroke="{color}" stroke-width="{width}" stroke-dasharray="{dash}" fill="none"/>'); return self

    def point(self, x, y, color=ACC, r=4, hollow=False):
        self.out.append(f'<circle cx="{self.X(x):.1f}" cy="{self.Y(y):.1f}" r="{r}" fill="{"#fbfbf8" if hollow else color}" stroke="{color}" stroke-width="1.6"/>'); return self

    def raw_text(self, px, py, s, size=13, anchor="middle", color=INK, italic=False, weight=None, rot=None):
        st = (' font-style="italic"' if italic else "") + (f' font-weight="{weight}"' if weight else "") + (f' transform="rotate({rot} {px:.1f} {py:.1f})"' if rot else "")
        self.out.append(f'<text x="{px:.1f}" y="{py:.1f}" font-size="{size}" text-anchor="{anchor}" fill="{color}"{st}>{s}</text>'); return self

    def text(self, x, y, s, dx=0, dy=0, **kw):
        return self.raw_text(self.X(x) + dx, self.Y(y) + dy, s, **kw)

    def arrow(self, x0, y0, x1, y1, color=MUTED):
        """From data point (x0, y0) to (x1, y1), with a small head at the end."""
        import math
        ax, ay, bx, by = self.X(x0), self.Y(y0), self.X(x1), self.Y(y1); a = math.atan2(by - ay, bx - ax)
        h = "".join(f'M{bx:.1f} {by:.1f}L{bx - 7 * math.cos(a + s):.1f} {by - 7 * math.sin(a + s):.1f}' for s in (0.45, -0.45))
        self.out.append(f'<path d="M{ax:.1f} {ay:.1f}L{bx:.1f} {by:.1f}{h}" stroke="{color}" stroke-width="1.2" fill="none"/>'); return self

    def g(self, dx=0, dy=0):
        return f'<g transform="translate({dx},{dy})">' + "".join(self.out) + "</g>"


def figure(w, h, parts, name):
    """parts: strings (panels already placed with Panel.g, or raw SVG). name: (EN, MS), the figure's accessible name
    in plain text, one per language. It is written as the aria-label in Malay, the page's first language, with
    data-al-en and data-al-ms beside it: shared/course.js puts the one of the chosen language into the aria-label
    whenever the language changes, as it does for every element that carries data-al-*. A numeral of another base is
    written digit by digit with its base in words, as Notes §1 of Chapter 2 reads it ("4 3 base five"), so that a
    screen reader says it that way. There is no <title>: it would show a tooltip in one language only, and next to an
    aria-label a screen reader may read it out as a description in the other language."""
    en, ms = name
    assert en.strip() and ms.strip() and en != ms, "a figure needs a name in each language"
    q = lambda s: html.escape(s, quote=True)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" '
            f'aria-label="{q(ms)}" data-al-en="{q(en)}" data-al-ms="{q(ms)}" font-family="{FONT}">' + "".join(parts) + "</svg>\n")


def caption(x, y, s, size=13, anchor="middle", color=INK, weight=600):
    return f'<text x="{x}" y="{y}" font-size="{size}" text-anchor="{anchor}" fill="{color}" font-weight="{weight}">{s}</text>'
