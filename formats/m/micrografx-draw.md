---
id: micrografx-draw
name: "Micrografx Draw"
also_known_as: ["Micrografx Designer Drawing", "Windows Draw Drawing"]
kinds: ["vector"]
extensions: ["drw", "drt", "ds4", "dsf"]
mime_types: []
platforms: ["Windows"]
developers: ["Micrografx", "Corel"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "Micrografx Draw"
  pronom: ["x-fmt/47", "x-fmt/294", "x-fmt/295", "x-fmt/296", "x-fmt/151"]
  wikidata: ["Q52059869"]
  loc: []
  dexvert: ["micrografxDraw"]
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# Micrografx Draw

Drawings from the Windows programs of Micrografx: In\*A\*Vision (1986), which became Micrografx Designer, and Windows Draw. The name covers three quite different file formats. Corel bought the company in 2001.

## How to recognise it

| Extension | Begins with |
|---|---|
| `.drw`, `.drt` | `01 FF 02 04 03` |
| `.ds4`, `.mgx` | `RIFF`, with `MGX ` at offset 8 |
| `.dsf`, `.dst` | `D0 CF 11 E0 A1 B1 1A E1`, the start of every [OLE2](https://en.wikipedia.org/wiki/Compound_File_Binary_Format) file |

`.drw` is used by many other programs too.

Names other tools give it: `Micrografx Designer Drawing`, `Micrografx Designer Graphics`, `Windows Draw drawing`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Micrografx Designer | not given | [x-fmt/151](https://pronom.nationalarchives.gov.uk/x-fmt/151) |
| Micrografx Draw | 1-2 | [x-fmt/47](https://pronom.nationalarchives.gov.uk/x-fmt/47) |
| Micrografx Draw | 3.0 | [x-fmt/294](https://pronom.nationalarchives.gov.uk/x-fmt/294) |
| Micrografx Designer | 3.1 | [x-fmt/296](https://pronom.nationalarchives.gov.uk/x-fmt/296) |
| Micrografx Draw | 4.0 | [x-fmt/295](https://pronom.nationalarchives.gov.uk/x-fmt/295) |

The older `.drw` files are a plain list of records. Designer 4 changed to `.ds4`, and later versions to `.dsf`. PRONOM's numbers are the only list of versions that was found.

## What opens it

| Program | What it does |
|---|---|
| Micrografx Designer, Windows Draw | the original programs |
| Corel Designer | took over from Micrografx Designer |
| [Scribus](https://github.com/scribusproject/scribus/tree/master/scribus/plugins/import/drw) | imports `.drw` only: shapes, text and bitmaps |
| Canvas, CorelDRAW, HiJaak, Microsoft PhotoDraw, Picture Publisher | old programs for Windows that dexvert uses to convert the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No official description was found online. A note in Scribus's source shows that its authors had one, since it complains that one part of "the documentation" is wrong.

- [Scribus: `importdrw.cpp`](https://github.com/scribusproject/scribus/blob/master/scribus/plugins/import/drw/importdrw.cpp), the best description of `.drw` that was found
- [Micrografx on Wikipedia](https://en.wikipedia.org/wiki/Micrografx)

## Samples

- [Micrografx Windows Draw](https://archive.org/details/MicrografxWindowsDraw) (CD image from archive.org) → WINDRAW_4.ISO → CLIPART/.../*.DRW
- <http://cd.textfiles.com/pier/pier01/004a/mgxclip.zip>
- [Draw 5.0 ISO with DRW Samples](https://archive.org/details/windows-draw-graphics-and-print-studio)
- [Designer 4.1 Technical Edition](https://archive.org/details/micro-grafx-designer-41-1994)
- [dexvert samples: micrografxDraw](https://sembiance.com/fileFormatSamples/image/micrografxDraw/)

## Original software

None recorded yet.

## Related formats

- [In\*A\*Vision](../i/in-a-vision.md): the program's first name
- [Corel Designer](../c/corel-designer.md): the program's later name; files after version 9 are different

## Technical specification

From Scribus's source. A `.drw` file is a row of records. Each has a number for its kind, a length and data. There are kinds for the version, the colours, the fonts, the page and the shapes ("symbols"), such as lines, polygons, text and bitmaps.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Micrografx_Draw>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Micrografx_Draw), CC0
- [dexvert: `src/format/image/micrografxDraw.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/micrografxDraw.js)
- [Scribus: `importdrw.cpp`](https://github.com/scribusproject/scribus/blob/master/scribus/plugins/import/drw/importdrw.cpp)
- <https://en.wikipedia.org/wiki/Micrografx>
