# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Ahmad Razin Zainal Abidin and Universiti Teknologi Malaysia
"""Course home of JEJAK Matematik (matematik/index.html): the chapters of Form 4 and Form 5 with the reader's own
progress, what the site is for, and what is planned. Run:  python3 build_home.py

Adapted on 7 Dec 2026 from the owner's T&L app template (RazinUTM/My_Lectures, SEAA4243-FEM/src/tools/build_home.py,
MIT, the same holders).
"""
from sitelib import *

HOME_REGIONS = [
    [".crumbs", "Where you are", "Di mana anda berada", "The way back to For My Students.", "Jalan kembali ke Untuk Pelajar Saya."],
    ["#hcontact", "Who made this", "Siapa yang menghasilkannya", "The author of these pages. Teachers may write to this address about a mistake or a suggestion.", "Pengarang halaman ini. Guru boleh menulis ke alamat ini tentang kesilapan atau cadangan."],
    [".prefs", "Settings", "Tetapan", "Language (BM/EN), light or dark theme, text size (AA: four sizes in turn), a QR code that opens this page on a phone, and this guide. The choice is kept for every chapter.", "Bahasa (BM/EN), tema cerah atau gelap, saiz teks (AA: empat saiz bergilir), kod QR untuk membuka halaman ini di telefon, dan panduan ini. Pilihan disimpan untuk setiap bab."],
    ["#homehead", "Continue", "Sambung", "Your overall progress, and a button to the chapter you used last.", "Kemajuan keseluruhan anda, dan butang ke bab yang terakhir anda gunakan."],
    ["#chapters", "Chapters", "Bab", "One card per chapter of the syllabus, with your progress. Chapters not yet written are marked coming.", "Satu kad bagi setiap bab dalam sukatan, dengan kemajuan anda. Bab yang belum ditulis ditanda akan datang."],
    ["#teachers", "For teachers", "Untuk guru", "What the class mode offers, and what in this draft is not yet verified.", "Apa yang ditawarkan oleh mod kelas, dan apa yang belum disahkan dalam draf ini."],
    ["#progress", "Your progress", "Kemajuan anda", "Where your ticks are kept, and how to erase them.", "Di mana tanda anda disimpan, dan cara memadamnya."],
    ["footer.foot", "Credits and licence", "Kredit dan lesen", "Who made the pages, what you may reuse, and what stays in your browser.", "Siapa yang menghasilkan halaman ini, apa yang boleh digunakan semula, dan apa yang kekal dalam pelayar anda."],
]


def cid(slug):
    """t4/bab-01 -> t4b01 (the chapter id in the storage key jejakmat-<id>-v1)."""
    f, b = slug.split("/"); return f + "b" + b.split("-")[1]


def card(form, n, slug, te, tm, built):
    num = f'<span class="cn">{n}</span>'
    if not built:
        return f'<li><div class="chcard soon">{num}<b>{B(te, tm)}</b><span class="ar">{B("coming", "akan datang")}</span></div></li>'
    return (f'<li><a class="chcard" href="{slug}/index.html" data-ch="{cid(slug)}">{num}<b>{B(te, tm)}</b>'
            f'<span class="pb"><i></i></span><span class="stt"><span class="pct">0 %</span></span></a></li>')


def form_block(form):
    cs = [c for c in CHAPTERS if c[0] == form]
    nb = sum(1 for c in cs if c[5])
    return (f'<section id="t{form}"><h2>{B(*FORM[form])}</h2>'
            f'<p class="lead" style="margin:0">{B(f"{len(cs)} chapters · {nb} ready", f"{len(cs)} bab · {nb} sedia")}</p>'
            f'<ul class="chlist">{"".join(card(*c) for c in cs)}</ul></section>')


first = next(c for c in CHAPTERS if c[5])
body = f'''
<div class="wrap">
<header class="top" id="hdr">
  <div class="hrow">
    {crumbs("", None)}
    {CONTACT}
  </div>
  <div class="hmain">
    <div class="htitle">
      {kicker()}
      {fold_h1(COURSE)}
      <p class="sub" id="hsub">{B("Mathematics for Form 4 and Form 5, chapter by chapter: short notes, slides for the lesson, worked examples set out as full answers, exercises with new numbers every time, and an Explorer to move things and see. For teaching in class and for revising on your own.",
                                 "Matematik Tingkatan 4 dan Tingkatan 5, bab demi bab: nota ringkas, slides untuk pengajaran, contoh yang disusun sebagai jawapan penuh, latihan dengan nombor baharu setiap kali, dan Explorer untuk menggerakkan sesuatu dan melihat kesannya. Untuk pengajaran dalam kelas dan ulang kaji sendiri.")}</p>
    </div>
    <div class="tools">{PREFS_BTNS.format(info=INFO_BTN)}</div>
  </div>
</header>
{screen_guide(symbols=False)}
<main>
  <div class="vhead" style="margin-top:12px" id="homehead"><div class="vtxt"><h2>{B("All chapters", "Semua bab")}</h2>
    <p class="todo"><b>{B("What to do", "Apa yang perlu dibuat")}</b> {B("Open a chapter and begin at its Start tab; the ⌂ button of every chapter brings you back here. Continue opens the chapter you used last.", "Buka satu bab dan mulakan di tab Mula; butang ⌂ pada setiap bab membawa anda kembali ke sini. Sambung membuka bab yang terakhir anda gunakan.")}</p>
    <p class="counts"><span class="cl">{B("Progress:", "Kemajuan:")}</span> <b id="overall">0 %</b> {B("the mean over the chapters that are ready.", "purata bab yang sudah sedia.")}</p></div>
    <a class="btn" id="contbtn" href="{first[2]}/index.html">{B("Continue", "Sambung")} →</a></div>
  <div class="card homehero" style="margin-top:18px">
    <div>
      <h2 style="margin-top:0">{B("What this site is", "Tentang laman ini")}</h2>
      {P("JEJAK Matematik follows the KSSM Mathematics syllabus of Form 4 and Form 5. It supports the lessons of those two years; the SPM paper (1449) also examines Form 1 to Form 3 topics, which are not covered here.",
         "JEJAK Matematik mengikut sukatan Matematik KSSM Tingkatan 4 dan Tingkatan 5. Laman ini menyokong pengajaran dua tahun tersebut; kertas SPM (1449) turut menguji topik Tingkatan 1 hingga 3, yang tidak diliputi di sini.")}
      {LI([("In class: the teacher shows the slides and the Explorer on the projector, gives a set code so the whole class works on the same numbers, and prints a worksheet with its answer key.", "Dalam kelas: guru memaparkan slides dan Explorer pada projektor, memberi kod set supaya seluruh kelas menjawab soalan dengan nombor yang sama, dan mencetak lembaran kerja bersama skema jawapannya."),
           ("On your own: Dr RJ guides you one step at a time; every exercise has hints before the solution and can be tried again with new numbers.", "Sendiri: Dr RJ membimbing anda selangkah demi selangkah; setiap latihan mempunyai petunjuk sebelum penyelesaian dan boleh dicuba semula dengan nombor baharu."),
           ("No login and no names: your progress stays in this browser.", "Tiada log masuk dan tiada nama: kemajuan anda kekal dalam pelayar ini.")])}
    </div>
    <img class="hav" data-avsrc="welcome" alt="" aria-hidden="true" decoding="async">
  </div>
  <div class="forms" id="chapters">{form_block(4)}{form_block(5)}</div>
  <div class="grid2" style="margin-top:22px">
    <div class="card" id="teachers"><h2>{B("For teachers", "Untuk guru")}</h2>
      {LI([("Every section, example and exercise carries its DSKP learning standard (SP) and, where it applies, a performance level (TP).", "Setiap seksyen, contoh dan latihan membawa standard pembelajaran DSKP (SP) dan, jika berkenaan, tahap penguasaan (TP)."),
           ("A set code (for example 4A1) fixes the numbers of Part B for the whole class; the worksheet and the answer key print from the same code.", "Kod set (contohnya 4A1) menetapkan nombor Bahagian B untuk seluruh kelas; lembaran kerja dan skema jawapan dicetak daripada kod yang sama."),
           ("The pencil at the bottom right writes on any screen during the lesson; nothing written is stored.", "Pensel di sudut kanan bawah membolehkan anda menulis pada mana-mana skrin semasa pengajaran; tulisan itu tidak disimpan."),
           ("The site keeps no record of pupils: a pupil’s progress is on the pupil’s own device and cannot be collected.", "Laman ini tidak menyimpan rekod murid: kemajuan murid berada pada peranti murid sendiri dan tidak boleh dikumpulkan.")])}
      <p class="slipnote">{B("This is a draft", "Ini ialah draf")} {UNVER}: {B("the marks (K, N, P), the performance levels (TP) and the DSKP wording have not yet been checked by an experienced SPM teacher, and the Malay text is still to be reviewed.", "markah (K, N, P), tahap penguasaan (TP) dan ayat DSKP belum disemak oleh guru SPM yang berpengalaman, dan teks bahasa Melayu masih perlu disemak.")}</p></div>
    <div class="card" id="spm"><h2>{B("SPM hub", "Hab SPM")} <span class="unver">{B("planned", "dirancang")}</span></h2>
      {P("Not built yet. Planned for after the chapters:", "Belum dibina. Dirancang selepas bab-bab siap:")}
      {LI([("Paper 1 practice: 40 questions in 1 hour 30 minutes, from the generators.", "Latihan Kertas 1: 40 soalan dalam 1 jam 30 minit, dijana oleh penjana soalan."),
           ("Paper 2 drill by section: A (10 questions, 40 marks), B (5 questions, 45 marks), C (1 of 2 questions, 15 marks).", "Latih tubi Kertas 2 mengikut bahagian: A (10 soalan, 40 markah), B (5 soalan, 45 markah), C (1 daripada 2 soalan, 15 markah)."),
           ("Common mistakes for each topic.", "Kesilapan lazim bagi setiap topik.")])}</div>
  </div>
  <div class="card" style="margin-top:18px" id="progress"><h2>{B("Your progress", "Kemajuan anda")}</h2>
    <p class="lead">{B("Progress is kept in this browser only. It is your own record, not a gradebook: nobody else can see it, and it is not sent anywhere.", "Kemajuan disimpan dalam pelayar ini sahaja. Ia rekod anda sendiri, bukan buku gred: tiada orang lain yang dapat melihatnya, dan ia tidak dihantar ke mana-mana.")}</p>
    <p class="lead" style="margin:10px 0 0"><button class="linkbtn" id="resetall" type="button">{B("Erase all progress on this device", "Padam semua kemajuan pada peranti ini")}</button></p></div>
</main>
{footer()}
</div>
'''
script = r'''
(function () {
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var bi = (window.COURSE_API || {}).bi || function (e) { return e; }, PFX = "jejakmat";
  function ld(k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function paint() {
    var sum = 0, n = 0, latest = null;
    $$("a.chcard[data-ch]").forEach(function (c) { var st = ld(PFX + "-" + c.getAttribute("data-ch") + "-v1"), pct = st && st.pct ? st.pct : 0;
      c.querySelector(".pb i").style.width = pct + "%"; c.querySelector(".pct").textContent = pct + " %"; sum += pct; n++;
      if (st && st.last && (!latest || st.last > latest.t)) latest = { t: st.last, href: c.getAttribute("href") }; });
    $("#overall").textContent = (n ? Math.round(sum / n) : 0) + " %"; if (latest) $("#contbtn").setAttribute("href", latest.href);
  }
  paint(); window.addEventListener("focus", paint); window.addEventListener("pageshow", paint);
  var armed = false, rb = $("#resetall"), RB = rb.innerHTML;
  rb.addEventListener("click", function () {
    if (!armed) { armed = true; rb.innerHTML = bi("Tap again to erase all progress", "Tekan sekali lagi untuk memadam semua kemajuan"); setTimeout(function () { armed = false; rb.innerHTML = RB; }, 4000); return; }
    var ks = []; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(PFX + "-") === 0 && k !== PFX + "-prefs") ks.push(k); } ks.forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {}
    armed = false; rb.innerHTML = RB; paint(); });
})();
'''
cfg = {"title": f"{COURSE} · Matematik KSSM Tingkatan 4 dan 5 (SPM 1449)",
       "description": "Matematik KSSM Tingkatan 4 dan Tingkatan 5: nota, slides, contoh, latihan dengan nombor baharu setiap kali dan Explorer, untuk pengajaran dalam kelas dan ulang kaji sendiri.",
       "course": {"prefix": PREFIX, "prefs": f"{PREFIX}-prefs", "key": f"{PREFIX}-home-v1", "chapter": "home", "lang": "ms", "avatarBase": "shared/avatar/", "regions": HOME_REGIONS}}
out = page(cfg, body, "", "", [script])
(SITE / "index.html").write_text(out)
print("home written:", len(out) // 1024, "KB")
