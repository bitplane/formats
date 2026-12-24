---
id: tpacad-font
name: "TpaCAD custom font (FCAD)"
also_known_as: []
kinds: ["vector"]
extensions: ["fcad"]
mime_types: []
platforms: ["Windows"]
developers: ["TPA"]
first_released: "<=2023"
date_basis: "sourced limit: the date of the copy of the manual"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "software that opens it"]
---

# TpaCAD custom font (FCAD)

Fonts for engraving in TpaCAD, a program that prepares work for machine tools. Each letter is made of lines, called polylines.

## How to recognise it

From TrID's list: a text file whose first line has a name of 7 letters in `[ ]`. The words `TPAFONT` and `TMDESCENT` appear in it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| TpaCAD (Windows) | lays out text with them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TpaCAD manual: Program Editor](https://parlour.nz/wp-content/uploads/2023/07/TpaCad_Program_Editor_eng.pdf), section on text. It says that the format has a description of its own, which was not found.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

None found. The manual says that a letter has one or more outlines, each marked as a polyline, and that the files are in the folder `cadcfg\custom\dbfonts`.

## Open questions and notes

None recorded yet.

## Sources

- [TrID's list](https://mark0.net/soft-trid-deflist.html): the marks
- [TpaCAD manual: Program Editor](https://parlour.nz/wp-content/uploads/2023/07/TpaCad_Program_Editor_eng.pdf)
