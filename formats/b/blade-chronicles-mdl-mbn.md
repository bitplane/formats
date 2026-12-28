---
id: blade-chronicles-mdl-mbn
name: "Blade Chronicles model (MDL, MBN)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["mdl", "mbn"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["developer", "samples", "original software", "date"]
---

# Blade Chronicles model (MDL, MBN)

Models of an online game that the plug-in calls Blade Chronicles. An MBN file is a bundle of MDL files.

## How to recognise it

An MDL file begins with the text `mdl` or `e` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts the model with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_bladeChronicles_mdl.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_bladeChronicles_mdl.py)

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org gave no game of this name.

## Related formats

None known.

## Technical specification

Numbers have the low byte first and 4 bytes.

**MDL:** the text and its zero byte; three numbers; 10 floating-point numbers; two numbers; number of corner points; size of a corner point; number of indices; four numbers; the corner points; the indices, 2 bytes each, three for a triangle. A corner point has 36 bytes: position and normal first (3 floating-point numbers each), the texture coordinates at byte 28.

**MBN:** a number, the number of files, two numbers. For each file 16 bytes: a number, the length, a checksum, 0. Then the files one after another.

## Open questions and notes

- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- [`fmt_bladeChronicles_mdl.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_bladeChronicles_mdl.py)
