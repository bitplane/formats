---
id: ttddd
name: "TTDDD (Textual Three-Dimensional Data Description)"
also_known_as: ["Text TDDD", "Textual TDDD", "TTDDD", "T3D"]
kinds: ["3D model or scene"]
extensions: ["ttd", "ttddd"]
mime_types: []
platforms: ["Amiga", "Unix", "DOS"]
developers: ["Glenn M. Lewis"]
first_released: "<=1990"
date_basis: "sourced limit: the file dates of the author's first package"
registry_ids:
  just_solve: "TTDDD"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# TTDDD (Textual Three-Dimensional Data Description)

TTDDD is [TDDD](../t/turbo-silver-tddd.md), the object format of Turbo Silver and Imagine, written as text that people can read and change. Glenn M. Lewis made it for his shareware package T3DLIB and the conversion tools before it.

## How to recognise it

There is no mark. A file is text with lines such as `INFO Begin`, `OBJ Begin`, `DESC Begin`, `End DESC` and `TOBJ`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ReadTDDD and WriteTDDD | by Glenn M. Lewis; turn TDDD into TTDDD and back |
| T3DLIB | the same author's later library and tools, shareware with source code. Reads and writes objects and staging files of Imagine and their text form, and writes DXF, FrameMaker MIF, NFF, OFF, PoV-Ray, PostScript, Rayshade and VORT |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Glenn M. Lewis: [Textual TDDD](https://web.archive.org/web/20151028121843/http://www.memphisamigagroup.net/diskmags/199101/TTDDD/TTDDD.doc), the author's own description, in a disk magazine of the Memphis Amiga Group, at the Wayback Machine
- [Encyclopedia of Graphics File Formats: TTDDD](https://www.fileformat.info/format/ttddd/egff.htm)
- [Just Solve the File Format Problem: TTDDD](http://fileformats.archiveteam.org/wiki/TTDDD)
- [T3D_DOC.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FTTDDD%2FT3D_DOC.TXT): description, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [Example.ttddd](https://web.archive.org/web/2021/http://memphisamigagroup.net/diskmags/199101/TTDDD/Examples/Example.ttddd) at the Wayback Machine: an example by the author, with remarks that explain the format
- [More examples](https://web.archive.org/web/20210120024450/http://memphisamigagroup.net/diskmags/199101/TTDDD/Examples/) of the first package. `chain.ttddd` and `chain.tddd` are the same chain as text and in the binary form
- [EXAMPLE.TTD](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FTTDDD%2FT3D_DOC%2FEXAMPLE.TTD), [CHAIN.TTD](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FTTDDD%2FT3D_DOC%2FCHAIN.TTD), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

- [The first package](https://web.archive.org/web/2016/http://www.memphisamigagroup.net/diskmags/199101/TTDDD/) of August 1990, with ReadTDDD and WriteTDDD, at the Wayback Machine
- [T3DLIB, release 43](https://aminet.net/package/gfx/3d/T3DLIB_EXE_R43) (February 1995) at Aminet: the programs. The [source code](https://aminet.net/package/gfx/3d/T3DLIB_Src_R43) is there too, and that of [release 42](https://aminet.net/package/gfx/3d/T3DLIB_Src_R42) (January 1994)

None of the programs was opened for this page.

## Related formats

- [TDDD (Turbo Silver and Imagine objects)](../t/turbo-silver-tddd.md): the binary form

## Technical specification

Each line has a keyword, usually the 4-letter name of the TDDD block, then perhaps the name of a value, then the values. Upper and lower case are the same. Comments stand between `/*` and `*/` or follow a `%`. Brackets and quotes may be left out.

```
INFO Begin
   ...
End INFO
OBJ Begin
   DESC Begin
      NAME ...
      ...
   End DESC
   TOBJ
End OBJ
```

The order is free, except in lists. A list starts with its count, for example `PNTS PCount 3`, `EDGE ECount 3` or `FACE TCount 1`. Then comes a line for each item: `PNTS Point[0] 12 27 52`, `EDGE Edge[0] 0 1`, `FACE Connect[0] 0 1 2`. Colours are red, green, blue. Values that are left out get a default.

Two things differ from the binary file: fractions are written as normal decimal numbers, and the index of refraction in `MTTR` is given as its real value, from 1.00 to 3.55.

## Open questions and notes

- As in TDDD, a face names three edges, not three points. Items are counted from 0.

## Sources

- Date: [list of files of the first package](https://web.archive.org/web/2016/http://www.memphisamigagroup.net/diskmags/199101/TTDDD/)
- [Textual TDDD](https://web.archive.org/web/20151028121843/http://www.memphisamigagroup.net/diskmags/199101/TTDDD/TTDDD.doc) and [Example.ttddd](https://web.archive.org/web/2021/http://memphisamigagroup.net/diskmags/199101/TTDDD/Examples/Example.ttddd), by Glenn M. Lewis
- Readmes of T3DLIB at Aminet: [programs](https://aminet.net/package/gfx/3d/T3DLIB_EXE_R43), [source code](https://aminet.net/package/gfx/3d/T3DLIB_Src_R43)
- [Encyclopedia of Graphics File Formats: TTDDD](https://www.fileformat.info/format/ttddd/egff.htm)
- [Just Solve the File Format Problem: TTDDD](http://fileformats.archiveteam.org/wiki/TTDDD)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
