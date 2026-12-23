---
id: versacad-2d
name: "VersaCAD 2D"
also_known_as: ["VersaCAD"]
kinds: ["vector"]
extensions: ["2d"]
mime_types: []
platforms: []
developers: []
first_released: "~1980"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# VersaCAD 2D

Drawings from VersaCAD, a CAD program.

## How to recognise it

Files start with `00 08`. The version of the program times ten follows at byte 2: 52, 54, 60 or 70.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 5.2, 5.4, 6.0, 7.0 | not found | The versions seen in files; the number is in the first record | [vcadview](https://github.com/dbrant/vcadview/blob/master/docs/FORMAT.md) |

## What opens it

| Program | What it does |
|---|---|
| vcadview (runs in a web browser, 2026) | shows and converts drawings; its author says it was written with the help of AI; tried on 3,007 drawings of versions 5.2 to 7.0 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [vcadview: description of the format](https://github.com/dbrant/vcadview/blob/master/docs/FORMAT.md), worked out from files

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From vcadview's description, the only one found. It was worked out with the help of AI, so check it against real files.

- The file is a row of records of 128 bytes, filled up to a multiple of 512. Numbers have the low byte first.
- The first record gives the version, where the drawn objects start and how many there are.
- Every record starts with a tag that says what it is: header, saved view, drawn object or symbol.

## Open questions and notes

- The date is an estimate. No source for it was found; Wikipedia has no page on the program.

## Sources

- Date: no source
- <https://github.com/dbrant/vcadview>
- <https://github.com/dbrant/vcadview/blob/master/docs/FORMAT.md>
