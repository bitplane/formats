---
id: clarisworks-drawing
name: "ClarisWorks drawing and painting"
also_known_as: ["AppleWorks", "CWGR", "sWGR", "CWPT", "CWK"]
kinds: ["vector", "raster", "document, catalogue or container"]
extensions: ["cwk"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Claris"]
first_released: "<=1991"
date_basis: "sourced limit: version 1.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# ClarisWorks drawing and painting

Drawings, paintings and slide shows made with ClarisWorks, an office program for the Macintosh and later for Windows. Apple renamed it AppleWorks in 1998. Text, spreadsheets and databases use the same kind of file, and a drawing can stand inside any of them. It has nothing to do with the older AppleWorks for the Apple II.

## How to recognise it

`BOBO` stands at position 4. The first byte is the version, 1 to 6. A byte further on tells what kind of document it is; see the technical part.

On the Macintosh the creator is `BOBO`, and the type is `CWGR` or `sWGR` for a drawing, `CWPT` for a painting and `CWPR` for a presentation. These four letters are not endings. On other systems the ending is `.cwk`.

## Versions and variants

There are six versions of the file, one for each main version of the program. libmwaw's source notes the differences.

The clip art that came with the program has the ending `.pct` in lists. That is the ending of [PICT](../p/pict.md).

## What opens it

| Program | What it does |
|---|---|
| [libmwaw](https://sourceforge.net/p/libmwaw/wiki/Home/) (open source) | reads all versions, by its own list. Drawings come out as a text document. LibreOffice is built with it |
| ClarisWorks, AppleWorks (Mac OS, Windows, closed) | the program itself |

## Documentation

No description by the maker was found. libmwaw's source is the best one.

- [Reader for the whole file in libmwaw](https://sourceforge.net/p/libmwaw/libmwaw/ci/master/tree/src/lib/ClarisWksDocument.cxx)
- [Reader for the shapes in libmwaw](https://sourceforge.net/p/libmwaw/libmwaw/ci/master/tree/src/lib/ClarisWksGraph.cxx)
- [Mac file types in libmwaw](https://sourceforge.net/p/libmwaw/libmwaw/ci/master/tree/src/lib/MWAWHeader.cxx)
- [What libmwaw reads](https://sourceforge.net/p/libmwaw/wiki/Home/)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cwk.trid.xml), from 35 files

## Samples

None recorded yet.

## Original software

- [ClarisWorks 1.x](https://winworldpc.com/product/clarisworks) at WinWorld
- [ClarisWorks 1.0 for Windows](https://archive.org/details/ClarisWorks10) at the Internet Archive
- [ClarisWorks 1.0 for Windows, demo](https://archive.org/details/claris-claris-works-for-windows-v-1.0-demo-1993) (1993) at the Internet Archive
- [ClarisWorks 2.0, Swedish](https://archive.org/details/claris_works_2.0_swe) (1993) at the Internet Archive
- [ClarisWorks 3.0](https://archive.org/details/claris-works-3.0-english) at the Internet Archive
- [ClarisWorks 4.0 for the Macintosh](https://archive.org/details/clarisworks4.0bv1) (1995) at the Internet Archive
- [ClarisWorks 4.0 for Windows](https://archive.org/details/clworks.-1) at the Internet Archive
- [ClarisWorks Office for Mac OS](https://archive.org/details/ClarisWorks_Office_for_MacOS_Claris_1997) (1997) at the Internet Archive
- [User guide of ClarisWorks 4.0](https://archive.org/details/clarisworksuserg0000vari) (1995) at the Internet Archive
- [Quick reference of ClarisWorks 2](https://archive.org/details/clarisworks-2-quick-reference-1993-macintosh) (1993) at the Internet Archive

None of them was opened for this page.

## Related formats

- [ClarisDraw](../c/clarisdraw.md): the drawing program of the same company
- [Claris Impact document](../c/claris-impact-document.md): another program of the same company
- [PICT](../p/pict.md): pictures inside the document

## Technical specification

From the source of libmwaw. It was not tried on files here. Numbers have the high byte first.

**Start**

| Position | Size | Meaning |
|---|---|---|
| 0 | 1 | version, 1 to 6 |
| 1 | 3 | not known |
| 4 | 4 | `BOBO` |

The byte for the kind of document is at 242 in version 1, at 248 in versions 2 and 3, at 256 in version 4, at 268 in version 5 and at 278 in version 6.

| Value | Kind |
|---|---|
| 0 | drawing |
| 1 | text |
| 2 | spreadsheet |
| 3 | database |
| 4 | painting |
| 5 | presentation |

The header after `BOBO` also has the height and width of the page and six margins, in points.

**Zones**

After the header the file is a chain of zones. A zone has a name of four letters, or 0, then the size of its content in 4 bytes, then the content. `DSET` holds the data, `FNTM` the names of the fonts and `STYL` the styles.

A `DSET` zone starts with the number of its records and their size, and has a byte for its type: 0 a group of shapes, 1 text, 2 spreadsheet, 3 database, 4 bitmap, 5 presentation, 6 table. The records stand at its end.

**A shape**, from version 2 on. A record has at least 32 bytes.

| Size | Meaning |
|---|---|
| 1 | type |
| 3 | flags, for text wrapping, arrows and gradients, among others |
| 16 | top, left, bottom and right, 4 bytes each. Divide by 256 for points |
| 1 | width of the line |
| 1 | not known |
| 1 | colour of the line |
| 1 | colour of the surface |
| | patterns and more |

| Type | Shape |
|---|---|
| 1 | group, or another zone |
| 2 | line |
| 3 | rectangle |
| 4 | rounded rectangle |
| 5 | oval |
| 6 | arc |
| 7 | polygon |
| 8 | picture |
| 9 | chart |
| 10 | data box |
| 14 | movie |
| 18 | QuickTime |

Version 1 has records of 30 bytes and other numbers for the types.

## Open questions and notes

- How the bitmap of a painting is packed; libmwaw has a reader for it in another part of its source, which was not read for this page

## Sources

- Date and history: [ClarisWorks at WinWorld](https://winworldpc.com/product/clarisworks)
- [Reader for the whole file in libmwaw](https://sourceforge.net/p/libmwaw/libmwaw/ci/master/tree/src/lib/ClarisWksDocument.cxx)
- [Reader for the shapes in libmwaw](https://sourceforge.net/p/libmwaw/libmwaw/ci/master/tree/src/lib/ClarisWksGraph.cxx)
- [Mac file types in libmwaw](https://sourceforge.net/p/libmwaw/libmwaw/ci/master/tree/src/lib/MWAWHeader.cxx)
- [What libmwaw reads](https://sourceforge.net/p/libmwaw/wiki/Home/)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cwk.trid.xml)
