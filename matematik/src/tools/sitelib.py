# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia
"""Builder library of JEJAK Matematik (KSSM Mathematics, Form 4 and Form 5, SPM 1449).

A chapter page = the shared engine (inlined) + the chapter's content, authored in Python as bilingual pairs
(src/tools/content_<chapter>.py) + the chapter's exercise generators + the scripted guide. Everything the page
needs is inlined except the fonts, the avatar images, the slide deck and the Explorer, which sit beside it at
relative paths; the folder works on GitHub Pages and from a file alike, and a page makes no request to any other
site.

Brought over on 7 Dec 2026 from the owner's T&L app template (RazinUTM/My_Lectures, SEAA4243-FEM/src/tools/sitelib.py,
MIT, the same holders) and cut down: no code packs, no Python panel, no AI tutor line; added the curriculum tags
(DSKP learning standard, performance level), the "unverified" label on marks, and self-hosted fonts.
"""
import hashlib, html, json, pathlib, re, subprocess

HERE = pathlib.Path(__file__).resolve().parent
SITE = HERE.parent.parent          # src/tools -> matematik
SRC = HERE.parent
SHARED = SITE / "shared"
OUT_EQ = SRC / "eq" / "out"        # rendered equations (git-ignored: rebuilt from the content files)

COURSE = "JEJAK Matematik"
PREFIX = "jejakmat"                # localStorage: jejakmat-prefs, jejakmat-<chapter>-v1, jejakmat-lab-<id>
HOST = "https://people.utm.my/arazin/for-my-students/"
PAGES = "https://razinutm.github.io/jejak/matematik/"
REPO = "https://github.com/RazinUTM/jejak/tree/main/matematik"
LICENCE_URL = "https://github.com/RazinUTM/jejak/blob/main/matematik/LICENSE.md"
EMAIL = "arazin@utm.my"
FORM = {4: ("Form 4", "Tingkatan 4"), 5: ("Form 5", "Tingkatan 5")}

# (form, chapter, slug, title EN, title MS, built). Titles as in the KSSM syllabus; only the built ones are linked.
CHAPTERS = [
    (4, 1, "t4/bab-01", "Quadratic Functions and Equations in One Variable", "Fungsi dan Persamaan Kuadratik dalam Satu Pemboleh Ubah", True),
    (4, 2, "t4/bab-02", "Number Bases", "Asas Nombor", True),
    (4, 3, "t4/bab-03", "Logical Reasoning", "Penaakulan Logik", False),
    (4, 4, "t4/bab-04", "Operations on Sets", "Operasi Set", False),
    (4, 5, "t4/bab-05", "Network in Graph Theory", "Rangkaian dalam Teori Graf", False),
    (4, 6, "t4/bab-06", "Linear Inequalities in Two Variables", "Ketaksamaan Linear dalam Dua Pemboleh Ubah", False),
    (4, 7, "t4/bab-07", "Graphs of Motion", "Graf Gerakan", False),
    (4, 8, "t4/bab-08", "Measures of Dispersion for Ungrouped Data", "Sukatan Serakan Data Tak Terkumpul", False),
    (4, 9, "t4/bab-09", "Probability of Combined Events", "Kebarangkalian Peristiwa Bergabung", False),
    (4, 10, "t4/bab-10", "Consumer Mathematics: Financial Management", "Matematik Pengguna: Pengurusan Kewangan", False),
    (5, 1, "t5/bab-01", "Variation", "Ubahan", False),
    (5, 2, "t5/bab-02", "Matrices", "Matriks", False),
    (5, 3, "t5/bab-03", "Consumer Mathematics: Insurance", "Matematik Pengguna: Insurans", False),
    (5, 4, "t5/bab-04", "Consumer Mathematics: Taxation", "Matematik Pengguna: Percukaian", False),
    (5, 5, "t5/bab-05", "Congruency, Enlargement and Combined Transformations", "Kekongruenan, Pembesaran dan Gabungan Transformasi", False),
    (5, 6, "t5/bab-06", "Ratios and Graphs of Trigonometric Functions", "Nisbah dan Graf Fungsi Trigonometri", False),
    (5, 7, "t5/bab-07", "Measures of Dispersion for Grouped Data", "Sukatan Serakan Data Terkumpul", False),
    (5, 8, "t5/bab-08", "Mathematical Modelling", "Pemodelan Matematik", False),
]

# What is new on the site, newest first: one list for the course, shown on the Feedback tab of every chapter page
NEWS = [
    ("21 Dec 2026 · first draft of Chapter 2 (Number Bases): notes, slides, four examples, exercises A, B and C, the Explorer and the guide.",
     "21 Dis 2026 · draf pertama Bab 2 (Asas Nombor): nota, slides, empat contoh, latihan A, B dan C, Explorer dan panduan."),
    ("14 Dec 2026 · first draft of Chapter 1: notes, slides, four examples, exercises A, B and C, the Explorer and the guide.",
     "14 Dis 2026 · draf pertama Bab 1: nota, slides, empat contoh, latihan A, B dan C, Explorer dan panduan."),
]

# The site is a draft until its release step (licence scan, Malay audit, the university's clearance): every page asks
# search engines not to index it. Written into the head of every page, slide deck and Explorer; remove at release.
NOINDEX = '<meta name="robots" content="noindex">'


# ---- bilingual helpers -------------------------------------------------------
def B(en, ms):
    """Inline pair: both languages in the DOM, the root attribute shows one."""
    return f'<span class="en">{en}</span><span class="ms">{ms}</span>'

def P(en, ms, cls=None):
    c = f' class="{cls}"' if cls else ""
    return f'<p{c}>{B(en, ms)}</p>'

def LI(pairs, cls=None):
    c = f' class="{cls}"' if cls else ""
    return f'<ul{c}>' + "".join(f"<li>{B(e, m)}</li>" for e, m in pairs) + "</ul>"

def OL(pairs, cls=None):
    c = f' class="{cls}"' if cls else ""
    return f'<ol{c}>' + "".join(f"<li>{B(e, m)}</li>" for e, m in pairs) + "</ol>"

def H3(en, ms):
    return f"<h3>{B(en, ms)}</h3>"

def DEF(t_en, t_ms, b_en, b_ms):
    return f'<div class="def"><b class="t">{B(t_en, t_ms)}</b>{B(b_en, b_ms)}</div>'

def NOTE(t_en, t_ms, b_en, b_ms):
    return f'<div class="note"><b class="t">{B(t_en, t_ms)}</b>{B(b_en, b_ms)}</div>'

def OK(t_en, t_ms, b_en, b_ms):
    return f'<div class="ok"><b class="t">{B(t_en, t_ms)}</b>{B(b_en, b_ms)}</div>'

def KP(pairs):
    return ('<details class="kp"><summary>' + B("Key points", "Perkara utama") + "</summary>"
            + "<ul>" + "".join(f"<li>{B(e, m)}</li>" for e, m in pairs) + "</ul></details>")

def SB(inner):
    """Supporting prose, hidden in key-points mode."""
    return f'<div class="sb">{inner}</div>'

def TRY(ids):
    """Marker for a "Try it yourself" box, placed just before the section's KP(): the ids of the Explorer tasks
    (LAB_TASKS) that the section prepares, separated by spaces. Empty on purpose: shared/course.js fills the box
    from the task cards of the Explorer view, so the task text is written once. Every task is placed in exactly
    one box (build_chapter.py checks this)."""
    return f'<aside class="try" data-tasks="{ids}"></aside>'

def SP(*codes):
    """Curriculum tag: the DSKP learning standard(s) a section, example or question serves."""
    return '<p class="sprow">' + "".join(f'<span class="sp" title="DSKP: Standard Pembelajaran {c}" data-tt-en="DSKP learning standard {c}" data-tt-ms="DSKP: Standard Pembelajaran {c}">SP {c}</span>' for c in codes) + "</p>"

def TP(n):
    """Curriculum tag: the performance level an item is pitched at. The levels are the author's suggestion, not yet checked
    by a teacher: the tooltip says so, and so does a note beside every group of them (build_chapter.py)."""
    return (f'<span class="tp" title="Tahap Penguasaan {n} (cadangan, belum disahkan)" data-tt-en="Performance level {n} (suggested, unverified)" '
            f'data-tt-ms="Tahap Penguasaan {n} (cadangan, belum disahkan)">TP{n}</span>')

UNVER = ('<span class="unver" title="Draf: belum disemak oleh guru" data-tt-en="Draft: not yet checked by a teacher" data-tt-ms="Draf: belum disemak oleh guru">'
         + B("unverified", "belum disahkan") + "</span>")

def M(tex_html):
    """Mathematics inside a sentence (plain HTML: <i>x</i><sup>2</sup>)."""
    return f'<span class="mth">{tex_html}</span>'

def FR(a, b):
    """A small upright fraction inside a sentence."""
    return f'<span class="frac"><span>{a}</span><span>{b}</span></span>'

def QC(qid, q_en, q_ms, options, ans, fb_en, fb_ms):
    """Ungraded one-try question inside the notes ("Quick check") or on the Start tab (ids r1, r2: "Recall")."""
    opts = "".join(f'<button class="opt" type="button" data-k="{k}">{B(e, m)}</button>' for k, e, m in options)
    label = (B(f"Recall {qid[1:]}", f"Ingat semula {qid[1:]}") if qid.startswith("r")
             else B("Quick check · not graded", "Semak pantas · tiada markah"))
    return (f'<div class="qc" data-qc="{qid}" data-ans="{ans}" id="{qid}"><div class="h">{label}</div>'
            f'<p>{B(q_en, q_ms)}</p><div class="opts">{opts}</div><p class="fb" role="status" hidden>{B(fb_en, fb_ms)}</p></div>')

def MCQ(qid, q_en, q_ms, options, ans, fb_en, fb_ms, sp=None):
    """Part A of the Exercises: one mark, one try, with the Sure / Not sure choice first."""
    opts = "".join(f'<button class="opt" type="button" data-k="{k}">{B(e, m)}</button>' for k, e, m in options)
    conf = ('<div class="conf"><span>' + B("Before you answer:", "Sebelum menjawab:") + '</span>'
            '<button type="button" data-c="sure">' + B("Sure", "Yakin") + '</button><button type="button" data-c="unsure">' + B("Not sure", "Tidak pasti") + '</button></div>')
    tag = f' <span class="sp">SP {sp}</span>' if sp else ""
    return (f'<div class="q" data-q="{qid}" data-ans="{ans}" id="{qid}"><p><span class="qmeta">{qid.upper()} · 1 ' + B("mark", "markah") + f'</span>{tag}<br>{B(q_en, q_ms)}</p>{conf}'
            f'<div class="opts">{opts}</div><p class="fb" hidden><span class="meta"></span> {B(fb_en, fb_ms)}</p></div>')

def SLIP(qid, q_en, q_ms, lines, ans, fb_en, fb_ms, marks=2):
    """Part C of the Exercises: a worked answer with one wrong line. lines: [(en, ms)] in order; ans: 1-based."""
    rows = "".join(f'<button type="button" data-k="{i + 1}"><span class="ln">{i + 1}</span><span>{B(e, m)}</span></button>' for i, (e, m) in enumerate(lines))
    return (f'<div class="q" data-q="{qid}" data-ans="{ans}" id="{qid}"><p><span class="qmeta">{qid.upper()} · {marks} ' + B("marks", "markah") + f'</span><br>{B(q_en, q_ms)}</p>'
            '<div class="conf"><span>' + B("Before you answer:", "Sebelum menjawab:") + '</span><button type="button" data-c="sure">' + B("Sure", "Yakin") + '</button><button type="button" data-c="unsure">' + B("Not sure", "Tidak pasti") + '</button></div>'
            f'<div class="errline">{rows}</div><p class="fb" hidden><span class="meta"></span> {B(fb_en, fb_ms)}</p></div>')


# ---- worked examples in answer-scheme form: given · required · steps · check ----
def GIVEN(given, required):
    """given, required: (en, ms) pairs."""
    return (f'<dl class="gr"><dt>{B("Given", "Diberi")}</dt><dd>{B(*given)}</dd>'
            f'<dt>{B("Required", "Dikehendaki")}</dt><dd>{B(*required)}</dd></dl>')

def XSTEP(n, t_en, t_ms, marks, body):
    """One numbered step of a model answer with its suggested marks (K = method, N = value, P = knowledge)."""
    mk = f'<span class="mk-badge">{marks}</span>' if marks else ""
    return f'<div class="xstep"><h4><span class="xn">{B("Step", "Langkah")} {n}</span> {B(t_en, t_ms)}{mk}</h4><div class="bd">{body}</div></div>'

def ANS(en, ms):
    return f'<div class="ans"><b>{B("Answer.", "Jawapan.")}</b> {B(en, ms)}</div>'

def CHK(en, ms):
    return f'<p class="chk"><b>{B("Check.", "Semak.")}</b> {B(en, ms)}</p>'

def SCHEME(rows, total):
    """rows: [(what_en, what_ms, marks)] -> the suggested marking table of an example (unverified)."""
    body = "".join(f'<tr><td>{B(e, m)}</td><td class="r num">{mk}</td></tr>' for e, m, mk in rows)
    return (f'<details class="scheme"><summary>{B("Marking scheme (suggested)", "Skema pemarkahan (cadangan)")} · {total} {UNVER}</summary>'
            f'<p class="slipnote">{B("K = method, N = value, P = knowledge. These marks are a draft: they have not yet been checked by an experienced SPM teacher.", "K = kaedah, N = nilai, P = pengetahuan. Markah ini ialah draf: belum disemak oleh guru SPM yang berpengalaman.")}</p>'
            f'<div class="tbl"><table><tr><th>{B("What earns the marks", "Apa yang diberi markah")}</th><th class="r">{B("Marks", "Markah")}</th></tr>{body}'
            f'<tr><td><b>{B("Total", "Jumlah")}</b></td><td class="r num"><b>{total}</b></td></tr></table></div></details>')


# ---- header (rz-tnl-app-template, rz-settings-buttons) ------------------------
def crumbs(rel, form=None, cur=None):
    """Host chain: For My Students › JEJAK Matematik › Form n › current chapter."""
    sep = '<span class="sep" aria-hidden="true">›</span>'
    c = f'<a href="{HOST}">{B("For My Students", "Untuk Pelajar Saya")}</a>{sep}'
    if form is None:
        c += f'<span aria-current="page">{COURSE}</span>'
    else:
        c += f'<a href="{rel}index.html">{COURSE}</a>{sep}<a href="{rel}index.html#t{form}">{B(*FORM[form])}</a>{sep}<span aria-current="page">{cur}</span>'
    return f'<nav class="crumbs" aria-label="Jejak navigasi" data-al-en="Breadcrumb" data-al-ms="Jejak navigasi">{c}</nav>'


CONTACT = (f'<p class="contact" id="hcontact"><img data-avsrc="badge" alt="" aria-hidden="true" width="26" height="26">'
           f'<span class="who">Ahmad Razin Zainal Abidin</span><a href="mailto:{EMAIL}"><svg viewBox="0 0 24 24" aria-hidden="true">'
           f'<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/></svg>{EMAIL}</a></p>')
SEARCH = ('<div class="hsearch" id="hsearch" role="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>'
          '<input id="hq" type="search" autocomplete="off" spellcheck="false" data-ph-en="Search" data-ph-ms="Cari" placeholder="Cari" aria-label="Cari dalam halaman ini" data-al-en="Search this page" data-al-ms="Cari dalam halaman ini" aria-controls="hres" aria-expanded="false">'
          '<div class="hres" id="hres" role="listbox" hidden></div></div>')
PREFS_BTNS = ('<div class="prefs">'
              '<button type="button" id="btn-lang" class="iconbtn langbtn" title="Language">EN</button>'
              '<button type="button" id="btn-theme" class="iconbtn" title="Theme"></button>'
              '<button type="button" id="btn-font" class="iconbtn fontbtn" title="Text size"><span class="aa" aria-hidden="true">A<small>A</small></span><span class="lvl" aria-hidden="true"><i></i><i></i><i></i><i></i></span></button>'
              '{info}</div>')
INFO_BTN = ('<button type="button" id="btn-info" class="iconbtn" data-tt-en="About this screen" data-tt-ms="Tentang skrin ini" aria-label="About this screen" title="About this screen" aria-controls="sguide" aria-expanded="false">'
            '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><path d="M12 7.6h.01"/></svg></button>')


def kicker(form=None):
    f = f' · {B(*FORM[form])}' if form else ""
    return f'<div class="kicker">{COURSE} · KSSM · SPM 1449{f}</div>'


def fold_h1(title_html):
    return (f'<div class="h1row"><h1>{title_html}</h1><button class="foldbtn" id="foldbtn" type="button" aria-controls="hsub" aria-expanded="true">'
            f'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg><span class="vh">Hide description</span></button></div>')


def screen_guide(symbols=True, sp=None):
    """sp: the learning-standard code shown as the example of an SP tag in the list of symbols (a chapter page)."""
    assert sp or not symbols, "screen_guide: the list of symbols needs an example SP code"
    sym = f"""
  <h3>{B("Symbols", "Simbol")}</h3>
  <ul class="sgsym">
    <li><b class="bdx">2/6</b> {B("done out of the total in that tab; it turns green when complete.", "selesai daripada jumlah dalam tab itu; bertukar hijau apabila lengkap.")}</li>
    <li><b>○ ✓ –</b> {B("in the plan on Start: to do, done, and done in class (not tracked here).", "dalam pelan di Mula: belum, selesai, dan dibuat dalam kelas (tidak direkodkan di sini).")}</li>
    <li><b>✓ ✗</b> {B("your answer is right or not yet right. Exercises in Part B can be tried again with new numbers.", "jawapan anda betul atau belum betul. Latihan Bahagian B boleh dicuba semula dengan nombor baharu.")}</li>
    <li><b class="sp">SP {sp}</b> {B("the learning standard of the national curriculum (DSKP) that the item serves.", "standard pembelajaran dalam kurikulum kebangsaan (DSKP) yang dipenuhi oleh item itu.")}</li>
    <li><b class="tp">TP3</b> {B("the performance level (1 to 6) the item is pitched at. The levels are suggestions", "tahap penguasaan (1 hingga 6) yang disasarkan oleh item itu. Tahap ini ialah cadangan")} {UNVER}.</li>
    <li><b>← →</b> {B("previous or next slide in the Slides tab.", "slide sebelum atau seterusnya dalam tab Slides.")}</li>
    <li><b>/</b> {B("jumps to the search box.", "terus ke kotak carian.")}</li>
    <li><b>Esc</b> {B("closes this guide, the tour and the Short notes drawer.", "menutup panduan ini, lawatan berpandu dan laci Nota ringkas.")}</li>
  </ul>""" if symbols else ""
    return f"""
<div class="sgscrim" id="sgscrim" hidden></div>
<div class="sguide" id="sguide" role="dialog" aria-modal="true" aria-labelledby="sgtitle" hidden>
  <div class="sghead"><h2 id="sgtitle"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><path d="M12 7.6h.01"/></svg>{B("About this screen", "Tentang skrin ini")}</h2><button class="iconbtn" type="button" id="sgclose" aria-label="Close">✕</button></div>
  <p class="sglead">{B("Click an area to see where it is on the page, or take the tour (← → to move, Esc to close).", "Klik satu kawasan untuk melihat kedudukannya pada halaman, atau ikuti lawatan berpandu (← → untuk bergerak, Esc untuk tutup).")}</p>
  <ol class="sglist" id="sglist"></ol>{sym}
  <div class="sgfoot"><button class="btn" type="button" id="sgtour">{B("Take the tour", "Ikuti lawatan berpandu")}</button></div>
</div>
<div class="tourring" id="tourring" hidden></div>
<div class="tourcard" id="tourcard" role="dialog" aria-live="polite" hidden>
  <div class="tch"><b id="tctitle"></b><span class="tcn" id="tcn"></span></div>
  <p id="tctext"></p>
  <div class="tcbar"><button class="btn ghost" type="button" id="tcprev">{B("Back", "Kembali")}</button><button class="btn" type="button" id="tcnext">{B("Next", "Seterusnya")}</button><button class="linkbtn" type="button" id="tcclose">{B("Close", "Tutup")}</button></div>
</div>
"""


# [selector, title EN, title MS, text EN, text MS]: the screen guide (ⓘ) and its tour, on a chapter page
REGIONS = [
    [".crumbs", "Where you are", "Di mana anda berada", "The way back: For My Students, the JEJAK Matematik home, the form, this chapter.", "Jalan kembali: Untuk Pelajar Saya, laman utama JEJAK Matematik, tingkatan, bab ini."],
    ["#hcontact", "Who made this", "Siapa yang menghasilkannya", "The author of these pages. Teachers may write to this address about a mistake or a suggestion.", "Pengarang halaman ini. Guru boleh menulis ke alamat ini tentang kesilapan atau cadangan."],
    [".htitle", "This chapter", "Bab ini", "The title and what the chapter covers. The arrow folds the description away.", "Tajuk dan apa yang diliputi oleh bab ini. Anak panah melipat penerangan."],
    ["#hsearch", "Search", "Carian", "Finds sections, slides, examples, exercises, Explorer tasks and glossary terms on this page. Press / to jump here.", "Mencari seksyen, slide, contoh, latihan, tugasan Explorer dan istilah glosari dalam halaman ini. Tekan / untuk terus ke sini."],
    ["#snbtn", "Short notes", "Nota ringkas", "The formulas and steps of the chapter on one sheet, for revision.", "Rumus dan langkah bab ini pada satu helaian, untuk ulang kaji."],
    [".prefs", "Settings", "Tetapan", "Language (BM/EN), light or dark theme, text size (AA: four sizes in turn), a QR code that opens this page on a phone, and this guide. The choice is kept for every chapter.", "Bahasa (BM/EN), tema cerah atau gelap, saiz teks (AA: empat saiz bergilir), kod QR untuk membuka halaman ini di telefon, dan panduan ini. Pilihan disimpan untuk setiap bab."],
    [".navrow", "Tabs", "Tab", "Start, Notes, Slides, Examples, Exercises, Explorer, Glossary and Feedback. A badge shows done out of total.", "Mula, Nota, Slides, Contoh, Latihan, Explorer, Glosari dan Maklum balas. Lencana menunjukkan selesai daripada jumlah."],
    [".prog", "Progress", "Kemajuan", "The mean over the tabs that count. It is your own record, kept in this browser only. It is not a gradebook and nobody else can see it.", "Purata tab yang dikira. Ia rekod anda sendiri, disimpan dalam pelayar ini sahaja. Ia bukan buku gred dan tiada orang lain yang dapat melihatnya."],
    ["main", "Contents", "Kandungan", "The tab you chose. On Start, the plan shows what to do before, in and after class.", "Tab yang anda pilih. Di Mula, pelan menunjukkan apa yang perlu dibuat sebelum, semasa dan selepas kelas."],
    ["#rzguide", "Dr RJ, your guide", "Dr RJ, pemandu anda", "Dr RJ gives one step at a time: Go to takes you there, Hint helps, Skip moves on. The steps are written in advance: there is no chat, and nothing you do is sent anywhere.", "Dr RJ membimbing anda selangkah demi selangkah: Pergi ke membawa anda ke situ, Petunjuk membantu, Langkau meneruskan. Langkah ditulis lebih awal: tiada sembang, dan tiada apa-apa yang anda lakukan dihantar ke mana-mana."],
    ["footer.foot", "Credits and licence", "Kredit dan lesen", "Who made the page, what you may reuse, and what stays in your browser.", "Siapa yang menghasilkan halaman ini, apa yang boleh digunakan semula, dan apa yang kekal dalam pelayar anda."],
]


def prepaint(prefix=PREFIX):
    """Preferences applied before first paint, so the page never flashes in the wrong language, theme or size.
    The page is in Malay until the reader chooses English."""
    return ('<script>(function(){try{var r=document.documentElement,p=JSON.parse(localStorage.getItem("' + prefix + '-prefs")||"null")||{};'
            'var l=p.lang==="en"?"en":"ms";r.setAttribute("data-lang",l);r.lang=l;if(p.theme==="light"||p.theme==="dark")r.setAttribute("data-theme",p.theme);'
            'var f=+p.font||1;r.style.setProperty("--font-scale",String(f));r.style.setProperty("--ts",String(f));'
            'if(p.fold)r.classList.add("subfold")}catch(e){}})();</script>')


COPY_EN = ("© 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia. Free to share and adapt for non-commercial teaching and learning, "
           "with credit (CC BY-NC-SA 4.0); the code is MIT-licensed. The Dr RJ avatar is excepted: see the ")
COPY_MS = ("© 2026 Ahmad Razin Zainal Abidin dan Universiti Teknologi Malaysia. Bebas dikongsi dan diubah suai untuk pengajaran dan pembelajaran bukan komersial, "
           "dengan kredit (CC BY-NC-SA 4.0); kod di bawah lesen MIT. Avatar Dr RJ dikecualikan: lihat ")
PRIVACY = B("No login and no names. Your answers and your progress are stored in this browser only: they are your own record, not a gradebook, and nothing is sent to any server or AI service. Dr RJ is a scripted guide, not a chat.",
            "Tiada log masuk dan tiada nama. Jawapan dan kemajuan anda disimpan dalam pelayar ini sahaja: ia rekod anda sendiri, bukan buku gred, dan tiada apa-apa dihantar ke mana-mana pelayan atau perkhidmatan AI. Dr RJ mengikut skrip yang tetap; ia bukan ruang sembang.")
INDEPENDENT = B("An independent learning resource that follows the KSSM Mathematics syllabus (SPM 1449). It is not published or endorsed by the Ministry of Education Malaysia. Notes, figures and questions are written for this site; none is taken from a textbook or a past paper.",
                "Sumber pembelajaran bebas yang mengikut sukatan Matematik KSSM (SPM 1449). Ia tidak diterbitkan atau disahkan oleh Kementerian Pendidikan Malaysia. Nota, rajah dan soalan ditulis untuk laman ini; tiada yang diambil daripada buku teks atau kertas peperiksaan lepas.")


def footer():
    a = f'<a href="{LICENCE_URL}" target="_blank" rel="noopener">'
    return (f'<footer class="foot"><p class="lect"><img class="fava" data-avsrc="head" alt="" width="40" height="40" decoding="async"><span>{COURSE} · {B("Mathematics KSSM, Form 4 and Form 5", "Matematik KSSM, Tingkatan 4 dan Tingkatan 5")}. '
            f'{B("Author: Assoc. Prof. Ts. Dr. Ahmad Razin Zainal Abidin, Universiti Teknologi Malaysia.", "Pengarang: Prof. Madya Ts. Dr. Ahmad Razin Zainal Abidin, Universiti Teknologi Malaysia.")}</span></p>'
            f'<p>{INDEPENDENT}</p><p>{PRIVACY}</p>'
            f'<p class="copy">{B(COPY_EN + a + "licence</a>.", COPY_MS + a + "lesen</a>.")}</p></footer>')


def vhead(t_en, t_ms, todo_en, todo_ms, counts_en=None, counts_ms=None, aside=""):
    """The same head on every tab: what the tab is for, what to do, and what counts toward progress."""
    c = (f'<p class="counts"><span class="cl">{B("Counts toward progress:", "Dikira dalam kemajuan:")}</span> {B(counts_en, counts_ms)}</p>'
         if counts_en else f'<p class="counts muted">{B("Not counted toward progress.", "Tidak dikira dalam kemajuan.")}</p>')
    return (f'<div class="vhead"><div class="vtxt"><h2>{B(t_en, t_ms)}</h2>'
            f'<p class="todo"><b>{B("What to do", "Apa yang perlu dibuat")}</b> {B(todo_en, todo_ms)}</p>{c}</div>{aside}</div>')


GUIDE_PANEL = f'''<aside class="explain" id="rzguide" aria-label="Dr Razin Junior (RJ)">
  <div class="panelhead"><span class="pdot"></span><span>{B("Guide", "Panduan")} · Dr Razin Junior (RJ)</span></div>
  <section class="guide">
    <div class="rjstage">
      <div class="bubble" id="rjbubble">
        <i class="rjsp" aria-hidden="true"></i><i class="rjshape" aria-hidden="true"></i>
        <span class="tbadge">Dr RJ</span>
        <div class="say" id="rjsay"></div>
        <div class="rjtask" id="rjtask" aria-live="polite"></div>
      </div>
      <img id="rjav" class="rjav" data-avsrc="offer" alt="" aria-hidden="true" decoding="async">
    </div>
    <details class="rjlist" id="rjlist"></details>
    <p class="rjnote">{B("Dr RJ follows a script written in advance. There is no chat and nothing is sent anywhere.", "Dr RJ mengikut skrip yang ditulis lebih awal. Tiada sembang dan tiada apa-apa dihantar ke mana-mana.")}</p>
  </section>
</aside>'''
GUIDE_FAB = '<button type="button" class="rjfab" id="rjfab" aria-label="Dr RJ" title="Dr RJ"><img data-avsrc="badge" alt="" width="40" height="40"></button>'


# ---- assets: equations (MathJax -> SVG at build time) and figures (SVG written by src/figs) -----
def render_eqs(name, items, em=44):
    """items: {key: LaTeX}. Renders into src/eq/out/<name>/ and returns the report."""
    out = OUT_EQ / name; out.mkdir(parents=True, exist_ok=True)
    lst = [{"name": k, "tex": v, "em": em, "color": "#1b2330", "alt": v} for k, v in items.items()]
    (out / "_items.json").write_text(json.dumps(lst))
    r = subprocess.run(["node", str(SRC / "eq" / "render_eq.js"), str(out / "_items.json"), str(out)], capture_output=True, text=True)
    if r.returncode != 0: raise SystemExit("equations: " + r.stderr[-800:])
    rep = json.loads((out / "_report.json").read_text())
    bad = [x for x in rep if x.get("error")]
    if bad: raise SystemExit(f"equations: {bad}")
    return {x["name"]: x for x in rep}


class Assets:
    """Equations of one chapter (rendered from its EQS dict) and its figures (src/figs/out/<name>/)."""
    def __init__(self, name, eqs, figs_dir):
        self.name, self.tex, self.figs = name, eqs, pathlib.Path(figs_dir)
        self.rep = render_eqs(name, eqs)
        self.dir = OUT_EQ / name

    def eq_svg(self, key, scale=0.52, color="currentColor"):
        r = self.rep[key]; s = (self.dir / f"{key}.svg").read_text()
        w, h = r["w"] * scale, r["h"] * scale
        s = re.sub(r'width="[\d.]+" height="[\d.]+"', f'width="{w:.0f}" height="{h:.0f}"', s, count=1)
        for c in ("#1B2330", "#1b2330"):
            s = s.replace(f'fill="{c}"', f'fill="{color}"').replace(f'stroke="{c}"', f'stroke="{color}"')
        return s, w, h

    def eq(self, key, label=None, scale=0.52):
        """A displayed equation: SVG, with its LaTeX kept in data-tex (for copying and for screen readers)."""
        s, w, h = self.eq_svg(key, scale)
        lab = f'<span class="lbl">({label})</span>' if label else ""
        # never shrink below 62 % on a narrow screen: scroll sideways instead, so the symbols stay legible
        s = s.replace("<svg ", f'<svg style="min-width:{0.62 * w:.0f}px" ', 1)
        return f'<div class="eqrow" data-tex="{html.escape(self.tex[key])}"><div class="eqwrap" style="width:{w:.0f}px">{s}</div>{lab}</div>'

    def fig_svg(self, name):
        return (self.figs / f"{name}.svg").read_text()

    @staticmethod
    def _sized(s, width=None):
        """The SVG at the given width (its own width if none), and that width."""
        m = re.search(r'width="([\d.]+)" height="([\d.]+)"', s); w0, h0 = float(m.group(1)), float(m.group(2))
        w = width or w0; h = h0 * w / w0
        return re.sub(r'width="[\d.]+" height="[\d.]+"', f'width="{w:.0f}" height="{h:.0f}"', s, count=1), w

    @staticmethod
    def _renamed(s, suffix):
        """The same SVG with every id (and every reference to one) given a suffix, so that two drawings of one figure
        can sit on one page without sharing an id."""
        for i in re.findall(r'\bid="([^"]+)"', s):
            s = s.replace(f'id="{i}"', f'id="{i}{suffix}"').replace(f"url(#{i})", f"url(#{i}{suffix})").replace(f'href="#{i}"', f'href="#{i}{suffix}"')
            s = re.sub(rf'(aria-(?:labelledby|describedby)="(?:[^"]* )?){re.escape(i)}(?=[ "])', rf"\g<1>{i}{suffix}", s)
        return s

    def fig(self, name, cap_en, cap_ms, width=None):
        """A figure and its caption. A wide figure (over 400) keeps 70 % of its width on a narrow screen and scrolls
        sideways, unless the chapter has drawn it narrow as well (<name>-narrow.svg beside it): then the page holds both
        drawings, and the stylesheet shows the narrow one up to 600 px and the wide one above that and in print (.fig2
        in course.css). The slides take the wide drawing alone, through fig_svg."""
        s, w = self._sized(self.fig_svg(name), width)
        cap = f"<figcaption>{B(cap_en, cap_ms)}</figcaption>"
        narrow = self.figs / f"{name}-narrow.svg"
        if narrow.exists():
            n = self._renamed(self._sized(narrow.read_text())[0], "-n")
            both = re.findall(r'\bid="([^"]+)"', s) + re.findall(r'\bid="([^"]+)"', n)
            assert len(both) == len(set(both)), f"figure {name}: the wide and the narrow drawing share an id"
            assert re.search(r'<svg [^>]*\baria-label="[^"]+"', n) or "<title>" in n, f"figure {name}: the narrow drawing has no accessible name"
            return f'<figure class="fig2" data-fig="{name}"><div class="paper fw">{s}</div><div class="paper fn">{n}</div>{cap}</figure>'
        if w > 400:   # a wide figure keeps 70 % of its width on a narrow screen and scrolls sideways
            s = s.replace("<svg ", f'<svg style="min-width:{0.7 * w:.0f}px" ', 1)
            return f'<figure><div class="paper" style="overflow-x:auto">{s}</div>{cap}</figure>'
        return f'<figure><div class="paper">{s}</div>{cap}</figure>'


# ---- page --------------------------------------------------------------------
def spdx_html():
    return ("<!-- SPDX-License-Identifier: MIT (code) AND CC-BY-NC-SA-4.0 (content); the Dr RJ avatar is excepted, see LICENSE.md\n"
            "     Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia\n"
            "     Generated file: edit src/tools/ and the content files, then rebuild (src/tools/build.sh). -->")


def page(cfg, body, rel, canonical, scripts=()):
    """cfg: {title, description, course (the window.COURSE object)}; rel: path from the page to matematik/;
    scripts: extra inline scripts after the engine, in order (generators, guide)."""
    css = (SHARED / "course.css").read_text(); js = (SHARED / "course.js").read_text()
    annot = (SHARED / "annotate.js").read_text()        # the annotation toolbar: its own script, after the engine
    share = (SHARED / "rz-share.js").read_text()        # the QR button (open this page on a phone): its own script
    extra = "".join(f"<script>\n{s}\n</script>\n" for s in scripts)
    return f"""<!doctype html>
<html lang="ms" data-lang="ms">
<head>
<meta charset="utf-8">
{spdx_html()}
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
{NOINDEX}
<title>{html.escape(cfg['title'])}</title>
{prepaint()}
<meta name="description" content="{html.escape(cfg.get('description', ''))}">
<link rel="canonical" href="{PAGES}{canonical}">
<link rel="stylesheet" href="{rel}shared/fonts/fonts.css">
<style>
{css}
</style>
</head>
<body>
{body}
<script>window.COURSE = {json.dumps(cfg['course'], ensure_ascii=False).replace('</', '<\\/')};
window.RZ_SHARE = {{"site": "{PAGES}", "root": "matematik"}};</script>
<script>
{js}
</script>
{extra}<script>
{annot}</script>
<script>
{share}</script>
</body>
</html>
"""
