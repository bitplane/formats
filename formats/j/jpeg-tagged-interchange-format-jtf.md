---
id: jpeg-tagged-interchange-format-jtf
name: "JPEG Tagged Interchange Format (JTF)"
also_known_as: ["JTIF"]
kinds: ["raster"]
extensions: ["jtf"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=1996"
date_basis: "sourced limit: C/C++ Users Journal of September 1996 names JTIF"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "developer", "samples", "specification", "original software"]
---

# JPEG Tagged Interchange Format (JTF)

A kind of JPEG file that several programs list next to the usual one, JFIF. By its name it is built with tags as TIFF is. No source found tells exactly how the file is built.

## How to recognise it

The extension is `.jtf`. No source gives first bytes. If the file is a kind of TIFF, it starts like a TIFF file, but that is not proven.

## Versions and variants

By the help of LEADTOOLS there are two:

- "Lossy JTIF": colour as YUV 4:4:4, 4:2:2 or 4:1:1, and greys
- "Lossless JTIF": 8, 12 or 16 bits of grey, or 24 bits of colour

## What opens it

| Program | What it does |
|---|---|
| [LEADTOOLS](https://www.leadtools.com/help/leadtools/v16/main/ocx/dllaux/jpegleadfmt.htm) (closed) | library for programmers by LEAD Technologies; reads and writes it, by its help |
| NIS-Elements (closed) | program for microscopes; lists `.jtf` as one of its JPEG formats |

## Documentation

- [LEADTOOLS help: JPEG and LEAD formats](https://www.leadtools.com/help/leadtools/v16/main/ocx/dllaux/jpegleadfmt.htm): the kinds of colour and the numbers of bits. It does not say how the file is built
- [NIS-Elements Basic Research user's guide, version 4.00](https://archive.org/details/manualzilla-id-5774404): "JPEG Tagged Interchange Format" with the ending JTF
- [Manual of a microscope program](https://archive.org/details/manualzilla-id-5710450): offers JTIF with three kinds of colour, YUV 4:4:4, 4:2:2 and 4:1:1
- [Official Netscape Plug-in Book](https://archive.org/details/officialnetscape0000turl) (1997), Shannon Turlington: names JTIF beside JFIF and TIFF. Only the passage that the archive's text search shows was read.
- [Guide des extensions](https://archive.org/details/guidedesextensio0000sori) (2006), Philippe Soriano: gives Corel as the maker. Read in the same way.

## Samples

None recorded yet.

## Original software

Not found. Which program wrote the format first is not known. The titles on archive.org were searched on 28 December 2026. Old versions of LEADTOOLS are there, but whether they write `.jtf` was not seen:

- [LEADTOOLS, demo](https://archive.org/details/JPEG35_ZIP), February 1993
- [LEADTOOLS](https://archive.org/details/LEADTOOL_ZIP), February 1994

## Related formats

- [TIFF](../t/tiff.md): the format with tags
- [JPEG](../j/jpeg.md): the packing and the usual file

## Technical specification

The microscope program offers full colour or two kinds with less colour for smaller files. More is not known.

## Open questions and notes

- Only the French book names Corel as the maker.
- Which program wrote the format first is not known.

## Sources

- Date, as a limit: [C/C++ Users Journal, September 1996](https://archive.org/details/c_users_journal-1996_09). Only the passage that the archive's text search shows was read
- [LEADTOOLS help](https://www.leadtools.com/help/leadtools/v16/main/ocx/dllaux/jpegleadfmt.htm)
- [NIS-Elements Basic Research user's guide, version 4.00](https://archive.org/details/manualzilla-id-5774404)
- [Manual of a microscope program](https://archive.org/details/manualzilla-id-5710450)
- [Official Netscape Plug-in Book](https://archive.org/details/officialnetscape0000turl)
- [Guide des extensions](https://archive.org/details/guidedesextensio0000sori)
