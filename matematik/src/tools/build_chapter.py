# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia
"""Build one chapter page:  python3 build_chapter.py content_t4b01

Reads the chapter's content module (notes, examples, concept questions, glossary, guide steps), its exercise
generators (shared/generators/<chapter>.js: titles, marks and curriculum tags come from that file, so they are
written once), its slide deck (src/tools/deck_<chapter>.py) and its Explorer (src/labs/<id>.html), and writes
<form>/<chapter>/index.html, <form>/<chapter>/slides/deck.html and labs/<id>.html.

The texts of the page around the content that differ from chapter to chapter come from the content module's PART;
each has a default, so a module without it still builds:
  PART["sk"]           the content standard(s) of the DSKP card, "1.1" or a list (default: from the DSKP codes)
  PART["sp_example"]   the SP code shown as an example in the screen guide's list of symbols (default: the first)
  PART["typing"]       (EN, MS) how an answer of Part B is typed (default: nothing added)
  PART["search_eg"]    (EN, MS) words to try when a search of the page finds nothing (default: none suggested)
  PART["lab"]["todo"]  (EN, MS) the Explorer tab's "What to do"; {n} stands for the number of tasks
  PART["lab"]["class"] (EN, MS) the Explorer line of "In class, on the projector", after "Explorer: "

Adapted on 7 Dec 2026 from the owner's T&L app template (RazinUTM/My_Lectures, SEAA4243-FEM/src/tools/build_part.py,
MIT, the same holders).
"""
import importlib, json, re, subprocess, sys
from sitelib import *

mod = importlib.import_module(sys.argv[1])
PART = mod.PART
OUT = SITE / PART["slug"]; OUT.mkdir(parents=True, exist_ok=True)
REL = "../" * PART["slug"].count("/") + "../"            # from the page to matematik/
A = Assets(PART["eqs"], mod.EQS, SRC / "figs" / "out" / PART["figs"])
FORM_N, CH = PART["form"], PART["ch"]
LAB = PART["lab"]

# ---- the chapter's own texts of the page shell (see the docstring), with their defaults --------------------------
SK = PART.get("sk") or sorted({".".join(d[0].split(".")[:2]) for d in mod.DSKP}, key=lambda c: [int(x) for x in c.split(".")])
SK = [SK] if isinstance(SK, str) else list(SK)
if any(not any(d[0].startswith(c + ".") for c in SK) for d in mod.DSKP):
    raise SystemExit(f"{sys.argv[1]}: a learning standard in DSKP is not under the content standard(s) {SK}")
SP_EG = PART.get("sp_example") or mod.DSKP[0][0]
TYPING, SEARCH_EG = PART.get("typing"), PART.get("search_eg")
LAB_TODO = LAB.get("todo") or ("Say what you expect before each change, then do the {n} tasks. On a phone, open the Explorer in its own tab.",
                               "Nyatakan jangkaan anda sebelum setiap perubahan, kemudian buat {n} tugasan. Di telefon, buka Explorer dalam tab baharu.")
LAB_CLASS = LAB.get("class") or ("full screen, so that the whole class sees each change.", "skrin penuh, supaya seluruh kelas melihat setiap perubahan.")


def and_list(items, word):
    return items[0] if len(items) == 1 else ", ".join(items[:-1]) + f" {word} " + items[-1]


SK_EN = ("Content standard " if len(SK) == 1 else "Content standards ") + and_list([f"SK {c}" for c in SK], "and") + "."
SK_MS = "Standard kandungan " + and_list([f"SK {c}" for c in SK], "dan") + "."

# ---- the exercise generators: one source for titles, marks, SP and TP --------------------------------
GEN_JS = SHARED / "generators" / f'{PART["gen"]}.js'
r = subprocess.run(["node", "-e", "const g=require(process.argv[1]);console.log(JSON.stringify({version:g.version,chapter:g.chapter,"
                    "items:g.order.map(id=>({id,title:g.specs[id].title,marks:g.specs[id].marks,sp:g.specs[id].sp,tp:g.specs[id].tp}))}))", str(GEN_JS)],
                   capture_output=True, text=True)
if r.returncode != 0: raise SystemExit("generators: " + r.stderr[-600:])
GEN = json.loads(r.stdout)
if GEN["chapter"] != PART["id"]: raise SystemExit(f'generators: chapter {GEN["chapter"]} is not {PART["id"]}')

# ---- content ----------------------------------------------------------------------------------------
NOTES = mod.notes(A)
EXAMPLES = mod.examples(A)
minutes = PART["minutes"]; total_min = sum(minutes.values())
task_ids = [t[0] for t in mod.LAB_TASKS]
tried = [t for _, _, _, body in NOTES for ids in re.findall(r'<aside class="try" data-tasks="([^"]*)"', body) for t in ids.split()]
if sorted(tried) != sorted(task_ids):
    raise SystemExit(f"{sys.argv[1]}: the TRY() boxes list {sorted(tried)}, the Explorer tasks are {sorted(task_ids)}")
# every learning standard of the map is served by at least one exercise
served = {g["sp"] for g in GEN["items"]} | set(re.findall(r'class="sp">SP ([\d.]+)<', "".join(mod.QUICK)))
miss = [d[0] for d in mod.DSKP if d[0] not in served and d[0] not in "".join(b for _, _, _, b in EXAMPLES)]
if miss: raise SystemExit(f"{sys.argv[1]}: no exercise or example carries SP {miss}")

# ---- slide deck (class mode): a fragment beside the page, also inlined so the page works from a file ----
deck = importlib.import_module(f'deck_{PART["id"]}')
SLIDES = deck.slides(A)                                  # [(title EN, title MS, <section>…</section>)]
deck_html = "\n".join(f'<div class="sl" data-title="{html.escape(te)}" data-title-ms="{html.escape(tm)}">{sec}</div>' for te, tm, sec in SLIDES)
(OUT / "slides").mkdir(exist_ok=True)
# deck.html is a fragment with no head of its own: a meta at its start is placed in the head when the file is opened alone
(OUT / "slides" / "deck.html").write_text(spdx_html() + "\n" + NOINDEX + "\n" + deck_html)
nslides = len(SLIDES)

# ---- Explorer: the task list is injected from LAB_TASKS, so the task text is written once ----------------
lab_src = (SRC / "labs" / f'{LAB["id"]}.html').read_text()
lab_tasks = json.dumps([{"id": i, "en": t[0], "ms": t[1]} for i, t, _ in mod.LAB_TASKS], ensure_ascii=False)
if "/*TASKS*/[]" not in lab_src: raise SystemExit("Explorer source: no /*TASKS*/[] placeholder")
# the source is code only (MIT); the built Explorer also holds the task texts of the content file (CC BY-NC-SA), and its
# first comment says so, as a built page's does (LICENSE.md)
LAB_SPDX = "<!-- SPDX-License-Identifier: MIT\n"
if lab_src.count(LAB_SPDX) != 1: raise SystemExit("Explorer source: its first comment must begin with one SPDX MIT line")
lab_out = lab_src.replace(LAB_SPDX, "<!-- SPDX-License-Identifier: MIT (code) AND CC-BY-NC-SA-4.0 (content: the task texts, written in from "
                          f"src/tools/{sys.argv[1]}.py), see LICENSE.md\n", 1).replace("/*TASKS*/[]", lab_tasks.replace("</", "<\\/"))
(SITE / "labs").mkdir(exist_ok=True)
(SITE / "labs" / f'{LAB["id"]}.html').write_text(lab_out)

marks_a, marks_b, marks_c = len(mod.QUICK), sum(g["marks"] for g in GEN["items"]), 2
title_en, title_ms = PART["title"]
cfg = {"title": f"{COURSE} · {FORM[FORM_N][1]} · Bab {CH}: {title_ms}", "description": PART["sub"][1],
       "course": {"prefix": PREFIX, "prefs": f"{PREFIX}-prefs", "key": f'{PREFIX}-{PART["id"]}-v1', "chapter": PART["id"], "lang": "ms",
                  "avatarBase": REL + "shared/avatar/", "notes": [n[0] for n in NOTES], "slides": nslides, "examples": [x[0] for x in EXAMPLES],
                  "lab": {"id": LAB["id"], "milestones": [{"id": t} for t in task_ids]}, "cando": len(mod.CANDO), "targetMin": PART["target_min"],
                  "regions": REGIONS, "slideTitles": [[te, tm] for te, tm, _ in SLIDES],
                  "titles": [f"Chapter {CH}: {title_en}", f"Bab {CH}: {title_ms}"], "course": COURSE, "form": list(FORM[FORM_N]), "genVersion": GEN["version"],
                  "wsNote": ["original questions written for this site; the marks and the performance levels (TP) are suggestions, not yet checked by an SPM teacher", "soalan asal yang ditulis untuk laman ini; markah dan tahap penguasaan (TP) ialah cadangan, belum disemak oleh guru SPM"],
                  **({"searchEg": list(SEARCH_EG)} if SEARCH_EG else {})}}

# neighbours in the syllabus order
pos = [c[2] for c in CHAPTERS].index(PART["slug"])
prev_c = next((c for c in reversed(CHAPTERS[:pos]) if c[5]), None)
after = CHAPTERS[pos + 1] if pos + 1 < len(CHAPTERS) else None


def tab(view, en, ms, badge=True):
    return (f'<button class="tab" role="tab" data-view="{view}" id="t-{view}">{B(en, ms)}' + (f'<span class="bd" data-bd="{view}"></span>' if badge else "") + '</button>')


HOME = REL + "index.html"
head = f'''
<div class="wrap">
<header class="top" id="hdr">
  <div class="hrow">
    {crumbs(REL, FORM_N, B(f"Chapter {CH}", f"Bab {CH}"))}
    {CONTACT}
  </div>
  <div class="hmain">
    <div class="htitle">
      {kicker(FORM_N)}
      {fold_h1(f'<span class="lab">{B(f"Chapter {CH}", f"Bab {CH}")} ·</span> {B(title_en, title_ms)}')}
      <p class="sub" id="hsub">{B(*PART["sub"])}</p>
    </div>
    <div class="tools">
      {SEARCH}
      <button class="toolbtn" id="snbtn" type="button" aria-controls="drawer" aria-expanded="false">{B("Short notes", "Nota ringkas")}</button>
      {PREFS_BTNS.format(info=INFO_BTN)}
    </div>
  </div>
</header>
<div class="navwrap" id="navwrap">
  <div class="navrow">
    <a class="homeicon" href="{HOME}" title="{COURSE}" aria-label="{COURSE}"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M3 9.5 10 3.5l7 6"/><path d="M5 8.2V16.5h3.6v-4.2h2.8v4.2H15V8.2"/></svg></a>
    <nav class="tabs" role="tablist" aria-label="Bahagian halaman" data-al-en="Sections" data-al-ms="Bahagian halaman">
      {tab("start", "Start", "Mula", False)}{tab("notes", "Notes", "Nota")}{tab("slides", "Slides", "Slides")}{tab("examples", "Examples", "Contoh")}{tab("exercises", "Exercises", "Latihan")}{tab("lab", "Explorer", "Explorer")}{tab("glossary", "Glossary", "Glosari", False)}{tab("feedback", "Feedback", "Maklum balas", False)}
    </nav>
  </div>
  <div class="prog"><span class="pct">{B("Progress", "Kemajuan")}</span><div class="bar" id="pbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="Kemajuan" data-al-en="Progress" data-al-ms="Kemajuan"><i></i></div><span class="pct" id="ppct">0 %</span></div>
</div>
{screen_guide(sp=SP_EG)}
<div class="cols">
<main>
'''


# ---- start --------------------------------------------------------------------------------------------
def item(key, go, en, ms):
    """A tracked plan item: a link to where it is done, with ○ / ✓ in front."""
    v, _, a = go.partition("/")
    href = f"#{v}-{a}" if a else f"#{v}"
    return f'<li data-stage-item="{key}"><a href="{href}" data-goto="{go}">{B(en, ms)}</a></li>'


def untracked(en, ms):
    return f'<li class="untracked">{B(en, ms)}</li>'


def golink(go, en, ms):
    v, _, a = go.partition("/")
    return f'<a href="#{v}{"-" + a if a else ""}" data-goto="{go}">{B(en, ms)}</a>'


recall_items = "".join(item(f"qc:r{i+1}", f"start/r{i+1}", f"Recall question {i+1} (on this page)", f"Soalan ingat semula {i+1} (di halaman ini)") for i in range(len(mod.RECALL)))
inclass_task = task_ids.index(LAB["inclass"]) + 1
stages = f'''
<div class="stages">
  <div class="stage" data-stage="before"><b>{B("Before class", "Sebelum kelas")}</b><em>≈ {minutes["n1"] + 2 * len(mod.RECALL)} min</em>
    <ul>{item("read:n1", "notes/n1", f"Read Notes §1 ({minutes['n1']} min)", f"Baca Nota §1 ({minutes['n1']} min)")}{recall_items}</ul><span class="st"></span></div>
  <div class="stage" data-stage="in"><b>{B("In class", "Dalam kelas")}</b><em>{B("with your teacher", "bersama guru")}</em>
    <ul>{"".join(untracked(e, m) for e, m in mod.INCLASS)}{item("ms:" + LAB["inclass"], "lab", f"Explorer task {inclass_task}, done by you", f"Tugasan Explorer {inclass_task}, anda buat sendiri")}</ul><span class="st"></span></div>
  <div class="stage" data-stage="after"><b>{B("After class", "Selepas kelas")}</b><em>≈ {round((total_min + PART["target_min"] + 20) / 5) * 5} min</em>
    <ul>{item("notes", "notes", f"Notes §1–§{len(NOTES)} ({total_min} min)", f"Nota §1–§{len(NOTES)} ({total_min} min)")}{item("slides", "slides", f"Slides, all {nslides}", f"Slides, kesemua {nslides} slide")}{item("examples", "examples", f"Worked examples ({len(EXAMPLES)})", f"Contoh penyelesaian ({len(EXAMPLES)})")}{item("exercises", "exercises", f"Exercises A, B, C (~{PART['target_min']} min)", f"Latihan A, B, C (~{PART['target_min']} min)")}{item("lab", "lab", f"Explorer tasks 1–{len(task_ids)}", f"Tugasan Explorer 1–{len(task_ids)}")}{item("checklist", "start/cando", "Can-do checklist", "Senarai semak kendiri")}</ul><span class="st"></span></div>
</div>
<p class="legend">{B("○ to do · ✓ done · – done in class, not tracked. Click an item to go to it.", "○ belum · ✓ selesai · – dibuat dalam kelas, tidak direkodkan. Klik item untuk pergi kepadanya.")}</p>'''
cando_rows = "".join(
    f'<div class="row" data-c="c{i+1}"><p>{B(e, m)}</p><div class="seg" role="group"><button type="button" data-v="0">{B("Not yet", "Belum")}</button><button type="button" data-v="1">{B("With notes", "Dengan nota")}</button><button type="button" data-v="2">{B("Without notes", "Tanpa nota")}</button></div></div>'
    for i, (e, m) in enumerate(mod.CANDO))
dskp_rows = "".join(f'<tr><td><span class="sp">SP {c}</span></td><td>{B(e, m)}</td><td>{golink(go, we, wm)}</td></tr>' for c, e, m, go, we, wm in mod.DSKP)
modes = f'''<div class="modes">
  <div class="mode"><h3>{B("In class, on the projector (teacher)", "Dalam kelas, pada projektor (guru)")}</h3>
    {LI([(f'{golink("slides", "Slides", "Slides")}: {nslides} slides, full screen, ← → to move; the pencil at the bottom right writes on the screen.', f'{golink("slides", "Slides", "Slides")}: {nslides} slide, skrin penuh, ← → untuk bergerak; pensel di sudut kanan bawah untuk menulis pada skrin.'),
         (f'{golink("lab", "Explorer", "Explorer")}: {LAB_CLASS[0]}', f'{golink("lab", "Explorer", "Explorer")}: {LAB_CLASS[1]}'),
         (f'{golink("exercises/setbar", "Set code", "Kod set")}: one short code gives the whole class the same numbers; the worksheet and its answer key print from the same code.', f'{golink("exercises/setbar", "Kod set", "Kod set")}: satu kod pendek memberi seluruh kelas nombor yang sama; lembaran kerja dan skema jawapannya dicetak daripada kod yang sama.'),
         ("The QR button in the header puts this page on the pupils’ phones, at the tab on your screen.", "Butang QR di bahagian atas membuka halaman ini di telefon murid, pada tab yang ada di skrin anda.")])}</div>
  <div class="mode"><h3>{B("On your own, on a phone (pupil)", "Sendiri, di telefon (murid)")}</h3>
    {LI([("Follow Dr RJ: one step at a time, with Go to, Hint and Skip.", "Ikut Dr RJ selangkah demi selangkah, dengan Pergi ke, Petunjuk dan Langkau."),
         ("Notes are short; “Key points only” is the revision view.", "Nota ditulis ringkas; “Perkara utama sahaja” ialah paparan ulang kaji."),
         ("Part B gives new numbers each time, with a ladder of hints before the full solution.", "Bahagian B memberi nombor baharu setiap kali, dengan petunjuk berperingkat sebelum penyelesaian penuh."),
         ("Your ticks stay on this phone only: no login, no name.", "Rekod anda kekal di telefon ini sahaja: tiada log masuk, tiada nama.")])}</div>
</div>'''
start = f'''
<section class="view" data-view="start" id="v-start" role="tabpanel" aria-labelledby="t-start">
  {vhead("Start", "Mula", "Follow the plan: before class, in class, after class. Each item links to where it is done and ticks itself when it is. Continue takes you to the first thing not yet done.", "Ikut pelan: sebelum kelas, dalam kelas, selepas kelas. Setiap item dipautkan ke tempat ia dibuat dan ditandakan secara automatik apabila selesai. Sambung membawa anda ke perkara pertama yang belum selesai.",
         "the bar averages six parts equally: Notes, Slides, Examples, Exercises, Explorer and the can-do checklist. Each tab’s badge shows its own count.", "bar ini ialah purata enam bahagian secara sama rata: Nota, Slides, Contoh, Latihan, Explorer dan senarai semak kendiri. Lencana pada setiap tab menunjukkan kiraannya sendiri.")}
  <div class="start-hero">
    <div class="card">
      <h2>{B("Your plan", "Pelan anda")}</h2>
      {stages}
      <div class="contline"><button class="btn" id="contbtn" type="button" data-goto="notes/n1">{B("Continue", "Sambung")}</button><span class="when" id="contwhen"></span></div>
    </div>
    <div class="card">
      <h2>{B("What this chapter covers", "Apa yang diliputi oleh bab ini")}</h2>
      {P(*PART["covers"])}
      <h3>{B("After this chapter you should be able to", "Selepas bab ini, anda sepatutnya boleh")}</h3>
      {OL(mod.OUTCOMES, "lo")}
    </div>
  </div>
  <div class="card" style="margin-top:18px" id="modes"><h2>{B("Two ways to use this page", "Dua cara menggunakan halaman ini")}</h2>{modes}</div>
  <div class="grid2" style="margin-top:18px">
    <div class="card" id="recall"><h2>{B(*PART["recall_title"])}</h2><p class="lead">{B("Two questions before class. Not graded; one try each.", "Dua soalan sebelum kelas. Tiada markah; satu cubaan bagi setiap soalan.")}</p>{"".join(mod.RECALL)}</div>
    <div class="card" id="cando"><h2>{B("Can-do checklist", "Senarai semak kendiri")}</h2><p class="lead">{B("Rate yourself after the exercises. “Without notes” is the examination condition and counts in full; “With notes” counts half. TP is the performance level, 1 to 6; the level beside each line is a suggestion", "Nilai diri anda selepas latihan. “Tanpa nota” ialah keadaan peperiksaan dan dikira penuh; “Dengan nota” dikira separuh. TP ialah tahap penguasaan, 1 hingga 6; tahap di sisi setiap baris ialah cadangan")} {UNVER}.</p><div class="cando">{cando_rows}</div></div>
  </div>
  <div class="card" style="margin-top:18px" id="dskp"><h2>{B("Curriculum map (DSKP)", "Peta kurikulum (DSKP)")} {UNVER}</h2>
    <p class="lead">{B(SK_EN + " Each learning standard (SP) is linked to where this page serves it. The wording is a paraphrase written for this site; the codes and the wording are still to be checked against the official DSKP document.", SK_MS + " Setiap standard pembelajaran (SP) dipautkan ke tempat halaman ini memenuhinya. Ayatnya ialah parafrasa yang ditulis untuk laman ini; kod dan ayat itu masih perlu disemak dengan dokumen DSKP rasmi.")}</p>
    <div class="tbl"><table class="dskp"><tr><th>SP</th><th>{B("What the pupil does", "Apa yang murid lakukan")}</th><th>{B("Where on this page", "Di mana dalam halaman ini")}</th></tr>{dskp_rows}</table></div></div>
  <div class="card" style="margin-top:18px" id="files">
    <h2>{B("Files and settings", "Fail dan tetapan")}</h2>
    <div class="recbar"><a class="btn ghost" href="{LAB["file"]}" target="_blank" rel="noopener">{B("Open the Explorer in a new tab", "Buka Explorer dalam tab baharu")}</a><button class="btn ghost" type="button" data-ws="ws">{B("Print the worksheet (Part B)", "Cetak lembaran kerja (Bahagian B)")}</button><button class="btn ghost" type="button" data-ws="key">{B("Print the answer key", "Cetak skema jawapan")}</button><a class="btn ghost" href="{HOME}">{B("All chapters", "Semua bab")}</a></div>
    <p class="lead" style="margin:10px 0 0">{B("Progress is stored in this browser only. It is your own record, not a gradebook: your teacher cannot see it, and marks for school are given by your teacher.", "Kemajuan disimpan dalam pelayar ini sahaja. Ia rekod anda sendiri, bukan buku gred: guru anda tidak dapat melihatnya, dan markah sekolah diberikan oleh guru anda.")} <button class="linkbtn" id="resetbtn" type="button">{B("Reset this chapter’s progress", "Set semula kemajuan bab ini")}</button></p>
  </div>
</section>'''

# ---- notes --------------------------------------------------------------------------------------------
toc = "".join(f'<li><a href="#notes-{sid}" data-toc="{sid}">{i+1}. {B(te, tm)}</a></li>' for i, (sid, te, tm, _) in enumerate(NOTES))
secs = ""
for i, (sid, te, tm, body) in enumerate(NOTES):
    secs += (f'<section class="nsec" id="{sid}"><h2>{i+1}. {B(te, tm)}</h2><div class="readtime">≈ {minutes[sid]} min</div>{body}'
             f'<div class="sfoot"><label class="readck"><input type="checkbox"><span class="rk-todo">{B("Mark this section as read", "Tandakan seksyen ini sebagai sudah dibaca")}</span><span class="rk-done">{B("Read ✓ — untick to review again", "Sudah dibaca ✓ — buang tanda untuk mengulang kaji")}</span></label></div></section>')
notes_v = f'''
<section class="view" data-view="notes" id="v-notes" role="tabpanel" aria-labelledby="t-notes" hidden>
  {vhead("Notes", "Nota", "Read each section, answer its Quick check (not graded, one try), then tick “Mark this section as read” at the end of the section. “Key points only” is the revision view.", "Baca setiap seksyen, jawab Semak pantas di dalamnya (tiada markah, satu cubaan), kemudian tandakan kotak “Tandakan seksyen ini sebagai sudah dibaca” di hujung seksyen. “Perkara utama sahaja” ialah paparan ulang kaji.",
         "sections ticked as read.", "seksyen yang ditanda sudah dibaca.")}
  <div class="notes">
    <aside class="toc"><div class="eyebrow">{B("Sections", "Seksyen")}</div><ol>{toc}</ol><div class="rt">≈ {total_min} min · ✓ = {B("read", "dibaca")}</div></aside>
    <div>
      <div class="ntools"><div class="seg" role="group" aria-label="Mod nota" data-al-en="Notes mode" data-al-ms="Mod nota"><button type="button" data-nmode="full" aria-pressed="true">{B("Full notes", "Nota penuh")}</button><button type="button" data-nmode="key" aria-pressed="false">{B("Key points only", "Perkara utama sahaja")}</button></div><span class="muted">{B("Written for this site from the mathematics; equation numbers are this page’s own.", "Ditulis khas untuk laman ini berdasarkan matematiknya; persamaan dinomborkan mengikut halaman ini sendiri.")}</span></div>
      <div class="article">{secs}</div>
    </div>
  </div>
</section>'''

# ---- slides -------------------------------------------------------------------------------------------
slides_v = f'''
<section class="view" data-view="slides" id="v-slides" role="tabpanel" aria-labelledby="t-slides" hidden>
  {vhead("Slides", "Slides", "For the lesson: step through with ◀ ▶ (⏮ ⏭ for the first and last), the ← → keys, the mouse wheel or a swipe on the slide, or drag the bar under the slide; the list below jumps to any slide. Full screen suits the projector.", "Untuk pengajaran: bergerak dengan ◀ ▶ (⏮ ⏭ untuk slide pertama dan terakhir), kekunci ← →, roda tetikus atau leret pada slide, atau seret bar di bawah slide; senarai di bawah melompat ke mana-mana slide. Skrin penuh sesuai untuk projektor.",
         "each slide you open, once.", "setiap slide yang anda buka, sekali.")}
  <div class="slidebar"><button class="btn ghost" id="svfirst" type="button" data-tt-en="First slide (Home)" data-tt-ms="Slide pertama (Home)" aria-label="Slide pertama (Home)" title="Slide pertama (Home)">⏮</button><button class="btn ghost" id="svprev" type="button" data-tt-en="Previous slide (←)" data-tt-ms="Slide sebelumnya (←)" aria-label="Slide sebelumnya (←)" title="Slide sebelumnya (←)">◀</button><span class="count" id="svcount">1 / {nslides}</span><button class="btn ghost" id="svnext" type="button" data-tt-en="Next slide (→)" data-tt-ms="Slide seterusnya (→)" aria-label="Slide seterusnya (→)" title="Slide seterusnya (→)">▶</button><button class="btn ghost" id="svlast" type="button" data-tt-en="Last slide (End)" data-tt-ms="Slide terakhir (End)" aria-label="Slide terakhir (End)" title="Slide terakhir (End)">⏭</button><button class="btn ghost" id="svfull" type="button">{B("Full screen", "Skrin penuh")}</button></div>
  <div class="stage-sv" id="svstage"><div class="frame" id="svframe"><div class="cv" id="svcv" data-src="slides/deck.html"></div><p class="lead" id="svload" style="position:absolute;left:12px;top:8px">{B("Loading slides…", "Memuatkan slides…")}</p></div></div>
  <div class="sscrub"><input type="range" id="svscrub" min="1" max="{nslides}" value="1" step="1" aria-label="Slide"><span class="sstip" id="svtip" aria-hidden="true"></span></div>
  <div class="thumbs" id="thumbs"></div>
  <template id="svdeck">{deck_html}</template>
</section>'''

# ---- examples (answer-scheme form) ----------------------------------------------------------------------
xsecs = ""
for i, (xid, te, tm, body) in enumerate(EXAMPLES):
    xsecs += (f'<section class="xsec" id="{xid}">{body}'
              f'<div class="sfoot"><label class="readck"><input type="checkbox"><span class="rk-todo">{B("Mark this example as worked through", "Tandakan contoh ini sebagai sudah diikuti")}</span><span class="rk-done">{B("Worked through ✓ — untick to revisit", "Sudah diikuti ✓ — buang tanda untuk mengulang kaji")}</span></label></div></section>')
xtoc = "".join(f'<li><a href="#examples-{xid}" data-toc="{xid}">{i+1}. {B(te, tm)}</a></li>' for i, (xid, te, tm, _) in enumerate(EXAMPLES))
examples_v = f'''
<section class="view" data-view="examples" id="v-examples" role="tabpanel" aria-labelledby="t-examples" hidden>
  {vhead("Examples", "Contoh", "Model answers set out as in the examination: given, required, steps, check. Try each question on paper first, then compare step by step; the example is ticked when you reach its last step.", "Jawapan model yang disusun seperti dalam peperiksaan: diberi, dikehendaki, langkah, semakan. Cuba setiap soalan di atas kertas dahulu, kemudian bandingkan langkah demi langkah; contoh ditandakan apabila anda sampai ke langkah terakhirnya.",
         "examples worked through to the last step.", "contoh yang diikuti hingga langkah terakhir.")}
  <div class="notes">
    <aside class="toc"><div class="eyebrow">{B("Examples", "Contoh")}</div><ol>{xtoc}</ol></aside>
    <div>
      {mod.EXAMPLES_INTRO}
      <div class="xarticle">{xsecs}</div>
    </div>
  </div>
</section>'''

# ---- exercises ------------------------------------------------------------------------------------------
calc = "".join(
    f'<article class="qx" data-ex="{g["id"]}" id="{g["id"]}"><header><h4>{g["id"].upper()} · {B(*g["title"])} <span class="sp">SP {g["sp"]}</span>{TP(g["tp"])}</h4>'
    f'<span class="mk">{g["marks"]} {B("marks", "markah")}</span></header><div class="exbody"></div></article>' for g in GEN["items"])
timer = f'''<div class="timer"><span class="t" id="tmr">0:00</span><button class="btn" id="tstart" type="button">{B("Start timer", "Mulakan pemasa")}</button><button class="btn ghost" id="tpause" type="button" hidden>{B("Pause", "Jeda")}</button><button class="linkbtn" id="treset" type="button">{B("reset", "set semula")}</button><span class="sg">{B("target", "sasaran")} {PART["target_min"]} min · 1.5 min/{B("mark", "markah")}</span></div>'''
setbar = f'''<div class="setbar" id="setbar"><label for="setcode">{B("Class set code", "Kod set kelas")}</label>
    <input id="setcode" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="10" placeholder="4A1" aria-describedby="setmsg">
    <button class="btn" id="setapply" type="button">{B("Use", "Guna")}</button><button class="btn ghost" id="setclear" type="button" hidden>{B("Clear", "Padam")}</button>
    <span class="setmsg" id="setmsg" role="status"></span>
    <span class="wsbtns"><button class="btn ghost" type="button" data-ws="ws">{B("Print worksheet", "Cetak lembaran kerja")}</button><button class="btn ghost" type="button" data-ws="key">{B("Print answer key", "Cetak skema jawapan")}</button></span></div>'''


def parthead(letter, en, ms, marks, how_en, how_ms):
    return (f'<h3 class="part"><span class="pl">{letter}</span> {B(en, ms)} <span class="pm">· {marks}</span></h3>'
            f'<p class="parthow">{B(how_en, how_ms)}</p>')


ex_v = f'''
<section class="view" data-view="exercises" id="v-exercises" role="tabpanel" aria-labelledby="t-exercises" hidden>
  {vhead("Exercises", "Latihan", "Start the timer. For each question choose Sure or Not sure first, then answer. The summary at the end compares your confidence with your results.", "Mulakan pemasa. Bagi setiap soalan, pilih Yakin atau Tidak pasti dahulu, kemudian jawab. Ringkasan di hujung membandingkan keyakinan anda dengan keputusan.",
         "questions answered (B: checked, or solution viewed).", "soalan yang dijawab (B: disemak, atau penyelesaian dilihat).", timer)}
  <p class="slipnote">{B("All questions are written for this site in the style of the SPM paper; none is taken from a past paper. The marks and the performance levels (TP) are suggestions", "Semua soalan ditulis untuk laman ini mengikut gaya kertas SPM; tiada yang diambil daripada kertas peperiksaan lepas. Markah dan tahap penguasaan (TP) ialah cadangan")} {UNVER}.</p>
  {parthead("A", "Concept questions", "Soalan konsep", f"{marks_a} × 1 " + B("mark", "markah"), "Click one option. One try: the right answer is marked ✓ and explained.", "Klik satu pilihan. Satu cubaan: jawapan betul ditanda ✓ dan diterangkan.")}
  <div class="card">{"".join(mod.QUICK)}</div>
  {parthead("B", "Calculation, new numbers each time", "Pengiraan, nombor baharu setiap kali", f"{marks_b} " + B("marks", "markah"), "Type your answers and press Check; each field is marked ✓ or ✗. " + (TYPING[0] + " " if TYPING else "") + "Try again as often as you like, open the hints one at a time, or show the solution. New numbers gives a fresh version.", "Taip jawapan anda dan tekan Semak; setiap ruang ditanda ✓ atau ✗. " + (TYPING[1] + " " if TYPING else "") + "Cuba semula sekerap yang anda mahu, buka petunjuk satu demi satu, atau tunjukkan penyelesaian. Nombor baharu memberi versi baharu.")}
  {setbar}
  <div class="card">{calc}</div>
  {parthead("C", "Find the slip", "Cari kesilapan", f"{marks_c} " + B("marks", "markah"), "Click the line that contains the error. One try.", "Klik baris yang mengandungi kesilapan. Satu cubaan.")}
  <div class="card">{mod.ERRSPOT}</div>
  <h3 class="part"><span class="pl">∑</span> {B("Summary", "Ringkasan")}</h3>
  <div class="card" id="exstats"></div>
</section>'''

# ---- explorer -------------------------------------------------------------------------------------------
tasks = "".join(f'<div class="tk" data-ms="{mid}"><header><h4><span class="tkn">{i+1}</span>{B(*t)}</h4><span class="tkok" aria-label="selesai" data-al-en="done" data-al-ms="selesai">✓</span></header><p class="how">{B("Ticks itself: ", "Ditandakan automatik: ")}{B(*how)} · <button class="linkbtn tkself" type="button">{B("not ticked? mark done", "tidak ditandakan? tandakan selesai")}</button></p></div>' for i, (mid, t, how) in enumerate(mod.LAB_TASKS))
lab_v = f'''
<section class="view" data-view="lab" id="v-lab" role="tabpanel" aria-labelledby="t-lab" hidden>
  {vhead("Explorer", "Explorer", LAB_TODO[0].replace("{n}", str(len(task_ids))), LAB_TODO[1].replace("{n}", str(len(task_ids))),
         "tasks done.", "tugasan yang selesai.", f'<button class="btn ghost vbtn" id="labfull" type="button">{B("Full screen", "Skrin penuh")}</button>')}
  <div class="labgrid">
    <div><iframe class="labframe" id="labframe" src="{LAB["file"]}" title="{LAB.get("name_ms", LAB["name"])}" data-tt-en="{LAB["name"]}" data-tt-ms="{LAB.get("name_ms", LAB["name"])}" loading="lazy" allowfullscreen></iframe>
      <p class="lead" style="margin-top:8px">{B("Small screen? ", "Skrin kecil? ")}<a id="labown" href="{LAB["file"]}" target="_blank" rel="noopener">{B("Open the Explorer in its own tab", "Buka Explorer dalam tab baharu")}</a>. {B("Tasks done there are recorded here when you come back.", "Tugasan yang selesai di situ direkodkan di sini apabila anda kembali.")}</p></div>
    <div class="card"><h2>{B("Tasks", "Tugasan")}</h2><p class="lead">{B("Each task ticks itself when the Explorer sees it done. Tick by hand only if it does not.", "Setiap tugasan ditandakan secara automatik apabila Explorer mengesan tugasan itu selesai. Tandakan sendiri hanya jika tugasan itu tidak ditandakan.")}</p>{tasks}</div>
  </div>
</section>'''

# ---- glossary -------------------------------------------------------------------------------------------
grows = "".join(f'<tr><td class="g1">{t}</td><td>{B(e, m)}</td></tr>' for t, e, m in mod.GLOSSARY)
gl_v = f'''
<section class="view" data-view="glossary" id="v-glossary" role="tabpanel" aria-labelledby="t-glossary" hidden>
  {vhead("Glossary", "Glosari", "Look up a term; type in the box to filter. Each term is given in English and in Malay, as the SPM paper prints both; the explanation follows the language you chose.", "Cari istilah; taip dalam kotak untuk menapis. Setiap istilah diberi dalam bahasa Inggeris dan bahasa Melayu, seperti yang dicetak dalam kertas SPM; penjelasan mengikut bahasa yang anda pilih.")}
  <div class="card"><input class="gfilter" id="gfilter" type="search" placeholder="…" aria-label="Tapis" data-al-en="Filter" data-al-ms="Tapis">
  <div class="tbl"><table class="gloss"><tbody>{grows}</tbody></table></div></div>
</section>'''

# ---- feedback: nothing is collected from a pupil; a teacher or a parent writes by email -------------------
fb_v = f'''
<section class="view" data-view="feedback" id="v-feedback" role="tabpanel" aria-labelledby="t-feedback" hidden>
  {vhead("Feedback", "Maklum balas", "Found a mistake, or something that is not clear? This page has no form and collects nothing. Pupils: tell your teacher. Teachers and parents: write to the author.", "Jumpa kesilapan, atau sesuatu yang kurang jelas? Halaman ini tidak mempunyai borang dan tidak mengumpul apa-apa maklumat. Murid: beritahu guru anda. Guru dan ibu bapa: tulis kepada pengarang.")}
  <div class="grid2">
    <div class="card"><h2>{B("Report a mistake", "Laporkan kesilapan")}</h2>
      {P("Say which tab and which item (for example “Notes §5” or “B7”), and in Part B the set code or the numbers on your screen.", "Nyatakan tab dan item yang berkenaan (contohnya “Nota §5” atau “B7”), dan bagi Bahagian B, kod set atau nombor pada skrin anda.")}
      <p><a class="btn" href="mailto:{EMAIL}?subject={COURSE.replace(" ", "%20")}%20T{FORM_N}%20Bab%20{CH}">{B("Write to the author", "Tulis kepada pengarang")}</a></p>
      <p class="lead">{B("The link opens your own email program; this page sends nothing by itself.", "Pautan ini membuka program e-mel anda sendiri; halaman ini tidak menghantar apa-apa dengan sendirinya.")}</p></div>
    <div class="card"><h2>{B("Not yet verified", "Belum disahkan")} {UNVER}</h2>
      {LI([("The marks beside the steps (K, N, P) and on the exercises: to be checked by an experienced SPM teacher.", "Markah di sisi langkah (K, N, P) dan pada latihan: perlu disemak oleh guru SPM yang berpengalaman."),
           ("The performance level (TP) of each exercise and of each line of the can-do checklist: to be checked by an experienced SPM teacher.", "Tahap penguasaan (TP) bagi setiap latihan dan setiap baris senarai semak kendiri: perlu disemak oleh guru SPM yang berpengalaman."),
           ("The DSKP codes and the paraphrased wording of each learning standard: to be checked against the official document.", "Kod DSKP dan ayat parafrasa bagi setiap standard pembelajaran: perlu disemak dengan dokumen rasmi."),
           ("The Malay text: drafted with AI assistance; to be read by the author and a Mathematics teacher.", "Teks bahasa Melayu: didraf dengan bantuan AI; perlu dibaca oleh pengarang dan seorang guru Matematik.")])}</div>
  </div>
  <div class="card" style="margin-top:18px"><h2>{B("What’s new", "Apa yang baharu")}</h2>
    {LI(NEWS)}</div>
</section>'''


# ---- footer: home and neighbouring chapters ----------------------------------------------------------------
def pnav(c, en, ms, cls, soon=False):
    if not c: return f'<span class="{cls}"></span>'
    label = f'{B(*FORM[c[0]])} · {B(f"Chapter {c[1]}", f"Bab {c[1]}")}'
    if soon: return f'<span class="{cls} soon"><span class="pk">{B(en, ms)}</span><b>{label}</b><span class="pk">{B("coming", "akan datang")}</span></span>'
    return f'<a class="{cls}" href="{REL}{c[2]}/index.html"><span class="pk">{B(en, ms)}</span><b>{label}</b></a>'


footnav = (f'<nav class="pagenav" aria-label="Bab" data-al-en="Chapters" data-al-ms="Bab">{pnav(prev_c, "← Previous", "← Sebelum", "pprev")}'
           f'<a class="phome" href="{HOME}"><span aria-hidden="true">⌂</span> {B("All chapters", "Semua bab")}</a>'
           + pnav(after, "Next →", "Seterusnya →", "pnext", soon=bool(after and not after[5])) + '</nav>')
tail = f'''
{footnav}
</main>
{GUIDE_PANEL}
</div>
{footer()}
</div>
{GUIDE_FAB}
<div class="scrim" id="scrim" hidden></div>
<aside class="drawer" id="drawer" aria-label="Nota ringkas" data-al-en="Short notes" data-al-ms="Nota ringkas"><div class="dh"><h2>{B("Short notes", "Nota ringkas")}</h2><button class="iconbtn" id="drclose" type="button" data-tt-en="Close" data-tt-ms="Tutup" aria-label="Tutup" title="Tutup">✕</button></div>{mod.short_notes(A)}</aside>
<button class="tpill" id="tpill" type="button" hidden>0:00</button>
'''

body = head + start + notes_v + slides_v + examples_v + ex_v + lab_v + gl_v + fb_v + tail
gen_var = "JMGEN_" + PART["gen"].upper()
scripts = [(SHARED / "generators" / "core.js").read_text(), GEN_JS.read_text(), f"{gen_var}.register(window.EX);",
           mod.GUIDE_JS, (SHARED / "guide.js").read_text()]
html_out = page(cfg, body, REL, PART["slug"] + "/", scripts)
(OUT / "index.html").write_text(html_out)
print(PART["slug"], "written:", len(html_out) // 1024, "KB,", nslides, "slides,", len(NOTES), "sections,", len(GEN["items"]), "generated exercises")
