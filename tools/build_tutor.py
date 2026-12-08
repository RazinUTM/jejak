#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""JEJAK content packs -> the tutor files rz-tutor-worker reads (GURU-AI).

Writes, deterministically:
  tutor/course.json                       course index (parts and section titles)
  bab/<chapter>/tutor/manifest.json       sections of one chapter (one per card), view "kad", anchor = card id
  bab/<chapter>/tutor/blocks-<part>.json  one citable block per card (and .ms.json, the same text: the packs are in BM)

What the model gets: the facts, the time line and the opening story of each card.
What it does not get: answer schemes of Jawab and Boss, MCQ keys (what it does not have, it cannot leak).
Usage: python3 tools/build_tutor.py   (run from the app folder)
"""
import json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
PACKS = ["content/t4-b01.json", "content/t4-b02.json", "content/t4-b03.json", "content/t4-b04.json", "content/t4-b05.json", "content/t4-b06.json", "content/t4-b07.json", "content/t4-b08.json", "content/t4-b09.json", "content/t4-b10.json", "content/t5-b01.json", "content/t5-b02.json", "content/t5-b03.json", "content/t5-b04.json", "content/t5-b05.json", "content/t5-b06.json", "content/t5-b07.json", "content/t5-b08.json", "content/t5-b09.json", "content/t5-b10.json"]


def part_id(ch):          # "t4-b04" -> "b04", "t5-b04" -> "t5b04" (rz-tutor-worker part pattern ^[a-z0-9]{1,8}$)
    return ch["id"].split("-")[1] if ch["id"].startswith("t4-") else ch["id"].replace("-", "")


def card_block(ch, c):
    lines = [f"[{c['id']}] Kad: {c['title']}" + (f" ({c['sub']})" if c.get("sub") else ""),
             f"Bab {ch['no']} Tingkatan {ch['form']}: {ch['title']} ({ch.get('era', '')})", "Fakta:"]
    lines += [f"- {f['text']}" for f in c["facts"]]
    lines.append("Garis masa:")
    lines += [f"- {e['show']}: {e['label']}" for e in c["sequence"]]
    story = " ".join(s["t"] for s in c.get("hook", {}).get("scenes", []) if s.get("t"))
    if story:
        lines.append("Cerita pembuka: " + story)
    return "\n".join(lines)


def main():
    course = {"app": "jejak", "course": "JEJAK Sejarah SPM", "parts": []}
    for rel in PACKS:
        pack = json.loads((ROOT / rel).read_text(encoding="utf-8"))
        ch, pid = pack["chapter"], part_id(pack["chapter"])
        folder = f"bab/{ch['id']}"
        title = f"Tingkatan {ch['form']} Bab {ch['no']}: {ch['title']}"
        sections = [{"id": c["id"], "view": "kad", "anchor": c["id"], "title_en": c["title"], "title_ms": c["title"]}
                    for c in pack["cards"]]
        course["parts"].append({"part": pid, "folder": folder, "title": title,
                                "sections": [{k: s[k] for k in ("id", "title_en", "title_ms")} for s in sections]})
        manifest = {"app": "jejak", "part": pid, "title": title, "folder": folder, "sections": sections}
        blocks = {"part": pid, "title": title,
                  "blocks": [{"id": c["id"], "text": card_block(ch, c)} for c in pack["cards"]]}
        out = ROOT / folder / "tutor"
        out.mkdir(parents=True, exist_ok=True)
        dump = lambda p, o: p.write_text(json.dumps(o, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        dump(out / "manifest.json", manifest)
        dump(out / f"blocks-{pid}.json", blocks)
        dump(out / f"blocks-{pid}.ms.json", blocks)
    (ROOT / "tutor").mkdir(exist_ok=True)
    (ROOT / "tutor" / "course.json").write_text(json.dumps(course, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print("parts:", [p["part"] for p in course["parts"]])


if __name__ == "__main__":
    main()
