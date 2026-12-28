---
id: inset-pix
name: "Inset PIX"
also_known_as: []
kinds: ["raster"]
extensions: ["pix"]
mime_types: []
platforms: ["DOS"]
developers: ["American Programmers Guild", "Inset Systems"]
first_released: "<=1986"
date_basis: "sourced"
registry_ids:
  just_solve: "Inset PIX"
  pronom: ["x-fmt/171"]
  wikidata: ["Q28206351"]
  loc: []
  dexvert: ["insetPix"]
opened_by: "open tool"
status: researched
needs: []
---

# Inset PIX

Inset PIX is a graphics file format associated with INSET (also written InSet or Inset), a graphics utility for DOS developed by American Programmers Guild. A PIX file contains either raster or character graphics. The format is fairly complex.

The HiJaak line of graphics software (by Inset Systems, etc.) can convert to or from PIX format. HiJaak seems to be the successor to INSET. The successor to PIX format seems to be [IGF](https://fileformats.archiveteam.org/wiki/IGF_(Inset_Systems)).

PIX format and/or INSET is also apparently used in some way by several word processors, including [WordStar](https://fileformats.archiveteam.org/wiki/WordStar), [MultiMate](https://fileformats.archiveteam.org/wiki/MultiMate_Professional_Word_Processor), and [PC-Write](https://fileformats.archiveteam.org/wiki/PC-Write).

There are at least two incompatible versions of PIX. The best known is the one with version number 3.

## How to recognise it

Names other tools give it: `Inset PIX bitmap`, `deark: insetpix`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Inset Systems Bitmap | not given | [x-fmt/171](https://pronom.nationalarchives.gov.uk/x-fmt/171) |

At least two forms exist that do not fit together. The common one has version 3 (ArchiveTeam wiki).

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: marked experimental; bitmap and text screens, some bit depths refused |
| hiJaakExpress (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Inset 2.0C](https://vetusware.com/download/Inset/?id=9675) (at Vetusware; apparently not an original copy)
- [PCW41B.ZIP](http://cd.textfiles.com/cream02/EDITOR/PCW41B.ZIP) → GRAPHICS.ZIP - INSET 2.2C (PC-Write-related)
- <https://archive.org/details/floppycollection_NumberedFloppies> →  177.img → WS6#07I1.LZH, WS6#08I2.LZH - INSET 2.2C (WordStar-related)
- [HiJaak (at WinWorld)](https://winworldpc.com/product/hijaak/2x-dos) - v2.10 for DOS, etc.
- [deark](https://entropymine.com/deark/)

## Documentation

- [Inset PIX File Format Summary](https://www.fileformat.info/format/inset/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Inset PIX File Specification](https://www.fileformat.info/format/inset/spec/3d22a7693c404eb28a1704e212fb1bd5/view.htm)

### More links

- [InfoWorld article about Inset](https://books.google.com/books?id=RS8EAAAAMBAJ&lpg=PA1&pg=PA48#v=onepage&q&f=false), 1986-05-26, p. 48
- [PC Magazine article about Inset](https://books.google.com/books?id=phxlBt4dX3oC&lpg=PP1&pg=PA46#v=onepage&q&f=false), 1987-02-24, p. 46
- [PIX.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FINSET%2FPIX.TXT): description, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- <http://www.fileformat.info/format/inset/sample/>
- <http://cd.textfiles.com/psl/psl9309/DOS/PCWRITE/PIX/>
- [dexvert samples: insetPix](https://sembiance.com/fileFormatSamples/image/insetPix/)
- [VENUS.PIX](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FINSET%2FVENUS.PIX), [VENUS.PAL](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FINSET%2FVENUS.PAL), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

- [INSET 2.2C](http://cd.textfiles.com/cream02/EDITOR/PCW41B.ZIP), DOS, inside PC-Write
- [HiJaak 2.10](https://winworldpc.com/product/hijaak/2x-dos), DOS, WinWorld

## Related formats

None recorded yet.

## Technical specification

From deark: little-endian. The version, the number of parts, and a list with the type, length and place of each part. One part describes the picture, one has the colours and one the squares into which it is cut. The squares are packed. The file can also hold a text screen.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Inset_PIX>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Inset_PIX), CC0
- [deark: `modules/insetpix.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/insetpix.c)
- [dexvert: `src/format/image/insetPix.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/insetPix.js)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Inset PIX bitmap)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
