---
id: micrografx-draw
name: "Micrografx Draw"
also_known_as: []
kinds: ["vector"]
extensions: ["drw", "drt", "ds4", "dsf"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "Micrografx Draw"
  pronom: ["x-fmt/47", "x-fmt/294", "x-fmt/295", "x-fmt/296", "x-fmt/151"]
  wikidata: ["Q52059869"]
  loc: []
  dexvert: ["micrografxDraw"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Micrografx Draw

Micrografx Draw (or Micrografx Designer Drawing, or Windows Draw Drawing) is a family of vector graphics formats native to the Micrografx Designer (originally Micrografx [In*A*Vision](../i/in-a-vision.md), later [Corel Designer](../c/corel-designer.md), also released in some form as Windows Draw) software for Microsoft Windows. Also known as iGrafx Designer. (source: <https://web.archive.org/web/20000817025536/http://www.micrografx.com/igrafx/designer/faq.asp)>

File extensions .ds4 and .dsf were used by later versions of the software. [TODO: Do these represent newer versions of the same format, or what?]

File extension .drt was used for templates. (Is this supposed to be DST?)

Micrografx Draw format seems to be well-known in vector graphics communities, but technical documentation about it is elusive. A dedicated researcher could presumably learn about it from the [Scribus](../s/scribus.md) source code.

## How to recognise it

- .DRW files begin with `01 ff 02 04 03`.
- .DS4 & .MGX files are based on the [RIFF](https://fileformats.archiveteam.org/wiki/RIFF) format
- .DSF & .DST files are based on ["OLE2" document container format](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File).

Names other tools give it: `Micrografx Designer Drawing`, `Micrografx Designer Graphics`, `RIFF Datei: unbekannter Typ 'MGX '`, `Windows Draw drawing`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Micrografx Designer | not given | [x-fmt/151](https://pronom.nationalarchives.gov.uk/x-fmt/151) |
| Micrografx Draw | 1-2 | [x-fmt/47](https://pronom.nationalarchives.gov.uk/x-fmt/47) |
| Micrografx Draw | 3.0 | [x-fmt/294](https://pronom.nationalarchives.gov.uk/x-fmt/294) |
| Micrografx Designer | 3.1 | [x-fmt/296](https://pronom.nationalarchives.gov.uk/x-fmt/296) |
| Micrografx Draw | 4.0 | [x-fmt/295](https://pronom.nationalarchives.gov.uk/x-fmt/295) |

## What opens it

| Program | What it does |
|---|---|
| scribus | decodes the picture: its source draws shapes, text and bitmaps; some record numbers are only printed out as unknown |
| canvas5 (run by dexvert, win7) | another old program |
| corelDRAW (run by dexvert, win7) | another old program |
| hiJaakExpress (run by dexvert, win7) | another old program |
| photoDraw (run by dexvert, win7) | another old program |
| picturePublisher (run by dexvert, win7) | another old program |
| canvas (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Scribus](../s/scribus.md)
- [Corel Designer](../c/corel-designer.md)

## Documentation

### More links

- [Corel Designer](https://en.wikipedia.org/wiki/Corel_Designer)
- [Micrografx](https://en.wikipedia.org/wiki/Micrografx)
- [iGrafx website](http://www.igrafx.com/)

## Samples

- [Micrografx Windows Draw](https://archive.org/details/MicrografxWindowsDraw) (CD image from archive.org) → WINDRAW_4.ISO → CLIPART/.../*.DRW
- <http://cd.textfiles.com/pier/pier01/004a/mgxclip.zip>
- [Draw 5.0 ISO with DRW Samples](https://archive.org/details/windows-draw-graphics-and-print-studio)
- [Designer 4.1 Technical Edition](https://archive.org/details/micro-grafx-designer-41-1994)
- [dexvert samples: micrografxDraw](https://sembiance.com/fileFormatSamples/image/micrografxDraw/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### History

Micrografx was acquired by Corel in 2001, and the Micrografx division was renamed iGrafx. Micrografx Designer was briefly released as [Corel Designer](../c/corel-designer.md), but versions of [Corel Designer](../c/corel-designer.md) after 9.x are not based on Micrografx Designer.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Micrografx_Draw>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Micrografx_Draw), CC0
- `sources/p3/misc/drw.cpp` (survey file; public link needed) (github.com/scribusproject/scribus)
- [dexvert: `src/format/image/micrografxDraw.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/micrografxDraw.js)
