#!/usr/bin/env python3
"""Check every page and rebuild all-formats.md.

    check.py            check everything and rebuild the list
    check.py a b 0-9    only check those folders; writes nothing

Reports missing fields, IDs that don't match the file name, and links to pages
that don't exist. Needs PyYAML.
"""
import collections, re, sys
from pathlib import Path
import yaml

ROOT = Path(__file__).resolve().parent.parent
FIELDS = {"id", "name", "also_known_as", "kinds", "extensions", "mime_types", "platforms", "developers", "first_released",
          "date_basis", "registry_ids", "opened_by", "status", "needs"}
SECTIONS = ["How to recognise it", "Versions and variants", "What opens it", "Documentation", "Samples", "Original software",
            "Related formats", "Technical specification", "Open questions and notes", "Sources"]
Loader = getattr(yaml, "CSafeLoader", yaml.SafeLoader)

problems, pages, only = [], [], sys.argv[1:]
for f in sorted((ROOT / "formats").glob("*/*.md")):
    if only and f.parent.name not in only: continue
    text, where = f.read_text(), f.relative_to(ROOT)
    m = re.match(r"---\n(.*?)\n---\n", text, re.S)
    if not m:
        problems.append(f"{where}: no facts block"); continue
    try:
        d = yaml.load(m[1], Loader)
    except yaml.YAMLError as e:
        problems.append(f"{where}: facts block does not parse: {e}"); continue
    if FIELDS - set(d): problems.append(f"{where}: missing {sorted(FIELDS - set(d))}")
    if str(d.get("id")) != f.stem: problems.append(f"{where}: id is {d.get('id')}")
    if [s for s in SECTIONS if f"\n## {s}\n" not in text]: problems.append(f"{where}: missing section")
    if re.search(r"\{\{|\{%", text): problems.append(f"{where}: {{{{ or {{% would be run as code by the site builder")
    if re.search(r"^(\{\{|\}\}|\|\w[\w ]*=)", text, re.M): problems.append(f"{where}: leftover wiki markup")
    for link in re.findall(r"\]\((?![a-z]+:|/)([^)\s#]+\.md)[)#]", text):
        if not (f.parent / link).exists(): problems.append(f"{where}: broken link {link}")
    pages.append((d, where))

seen = collections.Counter(d["id"] for d, _ in pages)
problems += [f"{i}: used by {n} pages" for i, n in seen.items() if n > 1]
problems += [f"{w}: status is {d['status']}" for d, w in pages if d.get("status") not in ("draft", "researched")]


def year(d):
    m = re.search(r"\d{4}", str(d["first_released"]))
    return int(m[0]) if m else 9999

cell = lambda x: str(x).replace("|", "\\|")
out = ["# All formats", "", f"{len(pages)} formats, oldest first. Built by `tools/check.py`; don't edit by hand.", "",
       "| Year | Format | Extensions | Kind | Opened by |", "|---|---|---|---|---|"]
for d, where in sorted(pages, key=lambda p: (year(p[0]), p[0]["name"].lower())):
    out.append("| " + " | ".join(cell(x) for x in (d["first_released"], f"[{d['name']}]({where})", " ".join(map(str, d["extensions"])), ", ".join(d["kinds"]), d["opened_by"])) + " |")
other = sorted((a, d["name"], w) for d, w in pages for a in d["also_known_as"])
if other: out += ["", "## Other names", ""] + [f"- {a}: see [{n}]({w})" for a, n, w in other]
if not only: (ROOT / "all-formats.md").write_text("\n".join(out) + "\n")

print(f"{len(pages)} pages, {len(problems)} problems")
print("needs:", dict(collections.Counter(n for d, _ in pages for n in d["needs"]).most_common()))
print("\n".join(problems[:40]))
sys.exit(bool(problems))
