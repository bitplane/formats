---
id: canvas-deneba
name: "Canvas (Deneba)"
also_known_as: ["Deneba Canvas", "Canvas X"]
kinds: ["vector"]
extensions: ["cvs", "cnv", "cv5", "cvx", "cvi"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Deneba Systems", "ACD Systems", "Canvas GFX"]
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["canvasImage"]
opened_by: "open tool"
status: researched
needs: ["specification", "original software"]
---

# Canvas (Deneba)

Drawings from Canvas, a program for both drawings and pictures. Deneba Systems made it for the Macintosh in 1987. ACD Systems bought the company in 2003, and the program has belonged to Canvas GFX since 2017.

## How to recognise it

A file of version 5 starts `02 00 80` and zeros. A file of version 6 has the text `CANVAS6` at offset 25.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 | November 1987 | For the Macintosh | [Wikipedia](https://en.wikipedia.org/wiki/Canvas_X) |
| 3.5 | not found | Also for Windows; both use the same files | as above |
| 5 | not found | Written anew | as above |
| 6 | <=1998 | `CANVAS6` at offset 25 | as above, [TrID definitions](https://mark0.net/soft-trid-e.html) |
| 9 | after April 2003 | The first from ACD Systems | [Wikipedia](https://en.wikipedia.org/wiki/Canvas_X) |

## What opens it

| Program | What it does |
|---|---|
| libmwaw (LibreOffice import library) | decodes the picture: "Canvas documents (v2-10)", Mac files, and Windows files for v5 and v6 |
| canvas5 (run by dexvert, win7) | another old program |
| canvas (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libmwaw](https://sourceforge.net/projects/libmwaw/), a reader; no description of the format was found
- [Wikipedia: Canvas X](https://en.wikipedia.org/wiki/Canvas_X)

## Samples

- [dexvert samples: canvasImage](https://sembiance.com/fileFormatSamples/image/canvasImage/)

## Original software

None recorded yet.

## Related formats

None found yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Canvas_X>
- <https://raw.githubusercontent.com/deepin-community/libmwaw/master/src/lib/README>
- [dexvert: `src/format/image/canvasImage.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/canvasImage.js)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Canvas 5 document`, `Canvas drawing (v6)`
