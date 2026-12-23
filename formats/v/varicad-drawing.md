---
id: varicad-drawing
name: "VariCAD drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["dwb", "bkb"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["VariCAD"]
first_released: "~1988"
date_basis: "estimate, with a sourced limit of >=1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["variCADDrawing"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# VariCAD drawing

Drawings from VariCAD, a CAD program for mechanical engineering made in the Czech Republic since 1988.

## How to recognise it

TrID knows the files by the bytes `87 01 00` after a first byte that changes with the version.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| VariCAD 8 | not found | Files start with `33` | [TrID definitions](https://mark0.net/soft-trid-e.html) |
| VariCAD 2012 | 2012 | Files start with `38` | as above |
| VariCAD 2020 | 2020 | Files start with `4C` | as above |

## What opens it

| Program | What it does |
|---|---|
| VariCAD Viewer (Windows, Linux; free, closed) | the maker's own viewer |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- [VariCAD 7.0 for Linux](https://archive.org/details/varicad70linux) (2000)

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- The date is a limit: work on the program began in 1988. When it first used this file format was not found.

## Sources

- Date: no source
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (VariCAD Drawing (generic))
- <https://archive.org/details/varicad70linux>
- [Wikipedia: VariCAD](https://en.wikipedia.org/wiki/VariCAD)
