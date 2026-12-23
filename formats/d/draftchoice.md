---
id: draftchoice
name: "DraftChoice"
also_known_as: []
kinds: ["vector"]
extensions: ["dch"]
mime_types: []
platforms: ["DOS"]
developers: ["Trius"]
first_released: "<=1991"
date_basis: "estimate, with a sourced limit of <=1991"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["draftChoice"]
opened_by: "AI-written decoder only"
status: researched
needs: ["date", "versions", "specification", "reverse engineering"]
---

# DraftChoice

The drawing file of DRAFT Choice, a shareware CAD program for DOS by Trius.

## How to recognise it

Extension `.dch`. TrID's definition, from 9 files: `00 00` at the start, `00 02 00 30 00` at offset 3, `88 00 00 00 00` at offset 20.

Names other tools give it: `Draft Choice drawing`.

## Versions and variants

Version 1.51a of the program (1991) was found; the versions of the file were not.

## What opens it

| Program | What it does |
|---|---|
| vibe2svg (AI-written decoder in dexvert) | decodes the picture: files made of filled polygons; other versions are refused; no accuracy figure |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Layout notes in dexvert](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2svg/draftChoice/draftChoice.txt), AI-written; how they were worked out is not said

## Samples

- [dexvert samples: draftChoice](https://sembiance.com/fileFormatSamples/image/draftChoice/)

## Original software

- [DRAFT Choice 1.51a](https://archive.org/details/draft-choice-version-1.51a) (1991), DOS, shareware, archive.org; writes the format

## Related formats

- [Draft Choice for Windows drawing](../d/draft-choice-for-windows-drawing.md): the Windows program's format, which is different

## Technical specification

Only from dexvert's AI-written notes: little-endian, with coordinates as 6-byte Turbo Pascal real numbers. Drawings are mostly lists of filled polygons.

## Open questions and notes

None recorded yet.

## Sources

- [dexvert: `bin/vibe2svg/draftChoice/draftChoice.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2svg/draftChoice/draftChoice.txt)
- Date: [DRAFT Choice 1.51a, 1991](https://archive.org/details/draft-choice-version-1.51a)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Draft Choice drawing)
