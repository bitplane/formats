---
id: graftool-slide
name: "GrafTool slide"
also_known_as: ["SCF"]
kinds: ["vector"]
extensions: ["scf"]
mime_types: []
platforms: ["DOS"]
developers: ["3-D Visions"]
first_released: "<=1989"
date_basis: "sourced limit: a test of version 1.1 in March 1989"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "reverse engineering"]
---

# GrafTool slide

Slides of GrafTool, a program for scientific graphs on DOS. It draws curves, histograms, polar and vector graphs, surfaces and contours.

## How to recognise it

By TrID's list:

| Ending | What it is | Start |
|---|---|---|
| `.scf` | slide | 4A 01 12 00 10 00 00 00 00 00 84 25, and at offset 14 the bytes 00 04 80 02 1E 00 |
| `.dcf` | display file | 00 00 00 00 00 00 08 40 |
| `.mcf` | macro, in clear text | `\GRAFTOOL Macro Command File` |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GrafTool (DOS, closed) | the program itself |

## Documentation

No description was found.

- [TrID's definition of the slide](https://mark0.net/soft-trid-deflist-s.html), `scf-graftool.trid.xml` in its pack of definitions, from 5 files
- [TrID's definition of the display file](https://mark0.net/soft-trid-deflist-d.html), `dcf-graftool.trid.xml` in its pack of definitions, from 8 files
- [TrID's definition of the macro](https://mark0.net/soft-trid-deflist-m.html), `mcf-graftool.trid.xml` in its pack of definitions, from 3 files
- [WinWorld](https://winworldpc.com/product/graftool): what the program is

## Samples

None recorded yet.

## Original software

- [GrafTool 3.3](https://winworldpc.com/product/graftool) (1990) at WinWorld

It was not opened for this page.

## Related formats

None known.

## Technical specification

Only the first bytes are known.

## Open questions and notes

- Read as 2-byte numbers, 80 02 at offset 16 of a slide is 640. Perhaps this is the width of a screen

## Sources

- Date: [WinWorld](https://winworldpc.com/product/graftool), which dates version 3.3 to 1990
- [TrID's definition of the slide](https://mark0.net/soft-trid-deflist-s.html), `scf-graftool.trid.xml` in its pack of definitions
- [TrID's definition of the display file](https://mark0.net/soft-trid-deflist-d.html), `dcf-graftool.trid.xml` in its pack of definitions
- [TrID's definition of the macro](https://mark0.net/soft-trid-deflist-m.html), `mcf-graftool.trid.xml` in its pack of definitions
- [PC Magazine, 14 March 1989](https://archive.org/details/PC-Mag-1989-03-14), a test of version 1.1
