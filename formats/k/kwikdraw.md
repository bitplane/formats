---
id: kwikdraw
name: "KwikDraw"
also_known_as: []
kinds: ["vector"]
extensions: ["kwk"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "KwikDraw"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["kwikDrawDrawing"]
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "reverse engineering"]
---

# KwikDraw

KwikDraw is a vector graphics editor for Windows, developed by Paul Schimpf. It has a native .kwk file format.

Versions 1.x-2.x are for Windows 3.x.

Version 3.0 was a significant rewrite, and the .kwk format was completely changed. The 3.x versions possibly only work on 32-bit Windows, even though they are Windows 3.x programs (?!).

## How to recognise it

KWK v1.x-v2.x files start with an ASCII identification string that begins "`KwikDraw`". The full string is version-specific; an example is "`KwikDraw v1.4, (c)1991-93`".

v3.x: (TODO)

Names other tools give it: `KwikDraw drawing`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| kwikDraw (run by dexvert, win7) | original program |
| kwikDraw130 (run by dexvert, win7) | original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- KwikDraw
  - [v1.00](http://cd.textfiles.com/garbo/PC/WIN3/GRAPHICS/KWIKDRAW.ZIP)
  - [v1.10b](http://cd.textfiles.com/eagleeye/WIN_UT_2/KWIKDRAW.ZIP)
  - [v1.30f](http://cd.textfiles.com/eagleeye/WIN_UT_2/KWDRW130.ZIP)
  - [v1.40](http://cd.textfiles.com/cica/cica9404/WIN3/DESKTOP/KDRAW140.ZIP)
  - [v2.02](http://cd.textfiles.com/cica/cica9608/disk2/DISC2/GRAPHICS/KDRAW202.ZIP)
  - [v3.01](http://cd.textfiles.com/pslv5nv09/WORDS/WIN/DRAWING/KDRAW301.ZIP) (also [here](https://www.sac.sk/download/graph/kdraw301.zip))
  - v3.02 - May be downloaded from the [archived website](https://web.archive.org/web/20201026222917/<https://sites.google.com/site/pschimpf99/home/software/kwikdraw)>.

## Documentation

### More links

- [KwikDraw website](https://sites.google.com/site/pschimpf99/home-page-for-paul-h-schimpf/software-projects/kwikdraw)
- [Archived copy of website](https://web.archive.org/web/20201026222917/<https://sites.google.com/site/pschimpf99/home/software/kwikdraw)>

## Samples

- [dexvert samples: kwikDrawDrawing](https://sembiance.com/fileFormatSamples/image/kwikDrawDrawing/)

## Original software

- KwikDraw 1.30, 1.40 and 3.00; Windows 16-bit; full program, freeware
- Where: versions 1.30 and 1.40 in dexvert's repository (os/aux/winxp/app); KwikDraw v3.00 on archive.org
- Exports: prints to PostScript, which dexvert's script turns into PDF
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- Other work: PNGCrushCS open issue #933 (Legacy DOS/Windows/Amiga vector editors (KwikDraw, WinDraw, PWDraw, Professional Draw, Pro)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/KwikDraw>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/KwikDraw), CC0
- [dexvert: `src/format/image/kwikDrawDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/kwikDrawDrawing.js)
- [dexvert: `src/program/image/kwikDraw.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/program/image/kwikDraw.js)
- <https://archive.org/details/KDRAW300_ZIP>
