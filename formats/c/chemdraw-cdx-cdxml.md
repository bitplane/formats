---
id: chemdraw-cdx-cdxml
name: "ChemDraw drawing (CDX and CDXML)"
also_known_as: ["ChemDraw Exchange", "ChemDraw XML", "ChemDraw template", "ChemDraw 3.5 document", "ChemDraw style sheet"]
kinds: ["vector"]
extensions: ["cdx", "cdxml", "ctr", "chm", "cds"]
mime_types: ["chemical/x-cdx"]
platforms: ["Classic Mac OS", "macOS", "Windows"]
developers: ["Cambridge Scientific Computing", "CambridgeSoft"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# ChemDraw drawing (CDX and CDXML)

Drawings of molecules and reactions made with ChemDraw. CDX is a binary tree of objects; CDXML is the same tree as XML text. Both describe the chemistry (atoms, bonds) and the picture (positions, lines, curves, text, colours), so a reader can draw a page without knowing chemistry.

## How to recognise it

CDX: the text `VjCD0100`, then 04 03 02 01 and 16 zero bytes. CDXML: an XML file with the document type `CDXML` and a root element `CDXML`.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| CDX | Binary; written and read since ChemDraw 4.0, by the notes on its objects | the maker's documents |
| CDXML | The same tree as XML | the maker's documents |
| Template (`ctr`) | A document with a template grid object and one page for each cell of the grid | the maker's documents; the ending from one list of endings |
| ChemDraw 3.5 (`chm`) | The older form for Windows. ChemDraw 17 still opens and saves it. Its build isn't described | [guide for ChemDraw 17](https://library.columbia.edu/content/dam/libraryweb/locations/dsc/Software%20Subpages/ChemDraw_17_manual.pdf) |
| Style sheet (`cds`) | The settings for new documents: page, texts, drawing and colours. The default one is `New Document.cds` | [guide for ChemDraw 17](https://library.columbia.edu/content/dam/libraryweb/locations/dsc/Software%20Subpages/ChemDraw_17_manual.pdf) |

## What opens it

| Program | What it does |
|---|---|
| Open Babel | reads and writes CDX and CDXML; public source |
| Indigo | reads and writes both; public source |
| pycdxml (Python) | converts between CDX and CDXML and draws them; public source |
| ChemDraw | the original program, still sold |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChemDraw's file format documents](https://chemapps.stolaf.edu/iupac/cdx/sdk/index.htm): the maker's full description of both forms, saved from the web archive by a chemist. Good entry points are the [binary form](https://chemapps.stolaf.edu/iupac/cdx/sdk/IntroCDX.htm), the [XML form](https://chemapps.stolaf.edu/iupac/cdx/sdk/IntroCDXML.htm), the [objects](https://chemapps.stolaf.edu/iupac/cdx/sdk/AllCDXObjects.htm), the [properties](https://chemapps.stolaf.edu/iupac/cdx/sdk/TableOfProperties.htm) and the [data types](https://chemapps.stolaf.edu/iupac/cdx/sdk/DataTypes.htm).
- [Open Babel's list of constants](https://github.com/openbabel/openbabel/blob/9be528bcdb31a219637ae3d1699170a8aaa5be6d/data/chemdrawcdx.h), made from the maker's own header, and its [reader](https://github.com/openbabel/openbabel/blob/9be528bcdb31a219637ae3d1699170a8aaa5be6d/src/formats/chemdrawcdx.cpp).
- [Indigo's list of constants](https://github.com/epam/Indigo/blob/6ed1cc9574ef28a742acc720ac16b0d50c7eee07/core/indigo-core/molecule/CDXConstants.h): a second reader. Its repository has a folder of instructions for Claude (`.claude`), and some commits are marked as written with it.
- [pycdxml](https://github.com/kienerj/pycdxml/tree/0cb554faaa25494b374473852d2e839c91691c73): a Python library with its own tables.
- [Wikipedia: ChemDraw](https://en.wikipedia.org/wiki/ChemDraw): history of the program and its makers.
- [ChemDraw 17 user guide](https://library.columbia.edu/content/dam/libraryweb/locations/dsc/Software%20Subpages/ChemDraw_17_manual.pdf): the files that the program opens and saves.

## Samples

None recorded yet.

## Original software

- [CS ChemOffice Net 3.1](https://archive.org/details/COFNET31_ZIP), CambridgeSoft, October 1995, for Windows: free, with CS ChemDraw Net 3.5.1, which shows drawings but does not save them. It is older than CDX
- [ChemDraw Pro 8.0](https://archive.org/details/ChemDrawPro8.0), December 2003, for Windows

None of them was opened for this page.

## Related formats

None known.

## Technical specification

From the maker's documents. In CDX all numbers have the low byte first.

**CDX file.** The 28 header bytes, then the document object, then two zero bytes.

| Part | Form |
| --- | --- |
| Object | tag (2 bytes, highest bit set), number of the object (4 bytes), its properties, the objects inside it, then 00 00 |
| Property | tag (2 bytes, highest bit clear; the bit below it marks a user's own property), length (2 bytes), data. If the length is 0xFFFF, the true length follows in 4 bytes |

**Objects**

| Tag | Object | Tag | Object |
| --- | --- | --- | --- |
| 0x8000 | Document | 0x8010 | Spectrum |
| 0x8001 | Page | 0x8011 | Object tag |
| 0x8002 | Group | 0x8013 | Sequence |
| 0x8003 | Fragment, usually a molecule | 0x8014 | Cross-reference |
| 0x8004 | Node, usually an atom | 0x8016 | Table |
| 0x8005 | Bond | 0x8017 | Bracketed group |
| 0x8006 | Text | 0x8018, 0x8019 | Bracket attachment, crossing bond |
| 0x8007 | Graphic | 0x8020 | Border |
| 0x8008 | Curve | 0x8021, 0x8022 | Geometry, constraint |
| 0x8009 | Embedded object | 0x8023–0x8025 | Thin-layer plate, lane, spot |
| 0x800A | Named alternative group | 0x8026 | Chemical property |
| 0x800B | Template grid | 0x8027 | Arrow |
| 0x800D, 0x800E | Scheme, step | | |

**Properties needed to draw**

| Tag | Property |
| --- | --- |
| 0x000A | Order from back to front |
| 0x0100 | Font table |
| 0x0200 | Position |
| 0x0204 | Rectangle around the object |
| 0x0205 | Rotation, degrees × 65,536 |
| 0x0300 | Colour table |
| 0x0301, 0x0302 | Foreground and background, as numbers in the colour table |
| 0x0402 | Element of a node |
| 0x0600 | Order of a bond |
| 0x0604, 0x0605 | Nodes at the start and end of a bond |
| 0x0A00 | Kind of graphic: 1 line, 2 arc, 3 rectangle, 4 oval, 5 orbital, 6 bracket, 7 symbol |
| 0x0A01–0x0A07 | Kind of line, arrow, rectangle, oval, orbital, bracket, symbol |
| 0x0A08 | Kind of curve, bits: 1 closed, 2 dashed, 4 bold, 8 and 16 arrow at end and start, 32 and 64 half arrow at end and start, 128 filled, 256 shaded, 512 doubled |
| 0x0A20 | Size of the arrow head |
| 0x0A21 | Angle of an arc, degrees × 10 |
| 0x0A23 | Points of a curve |
| 0x0A62–0x0A65 | Embedded picture: PICT, WMF, OLE object, EMF |
| 0x0A6E–0x0A72 | Embedded picture: GIF, TIFF, PNG, JPEG, BMP |

**Data**

| Kind | CDX | CDXML |
| --- | --- | --- |
| Length | 32-bit whole number, 1/65,536 point; so an inch is 0x480000 | points, with decimals |
| Point | y, then x | x, then y |
| Rectangle | top, left, bottom, right | left, top, right, bottom |
| Curve | number of points (2 bytes), then points, as a Bézier curve | list of numbers |
| Colour table | number of colours (2 bytes), then red, green, blue as 16-bit numbers | elements `color` with `r`, `g`, `b` from 0 to 1 |
| Text | number of styles (2 bytes); for each its first character (2 bytes), font, face, size in 1/20 point and colour (2 bytes each); then the characters. With no styles the text is ISO Latin 1 | elements `t` and `s` |

The origin is at the top left; x grows to the right and y downwards. Colours 0 and 1 are black and white and are not in the table. The first two entries of the table are 2 and 3, the document's background and foreground.

The rectangle of a graphic is in truth a pair of points: the ends of a line, the middle and end of an arc, two corners of a rectangle, the middle and one end of an oval, the middle and end of an orbital, the two ends of a bracket, the middle of a symbol and a point that gives its size.

**Template.** A template grid object gives rows, columns and the size of a cell. The document has exactly rows × columns pages, one for each cell.

## Open questions and notes

- An example in the documents has 0C 00 as the size of 12-point text. By their own rule of 1/20 point it would be F0 00.
- By the documents, ChemDraw 8.0 wrote the kind of a graphic with one byte instead of two by mistake; 8.0.6 put it right.
- The ending `ctr` was only found in a list of file endings. The maker's documents describe the template without an ending.
- Wikipedia dates the first showing of the program to July 1985. No source was found for the year of CDX itself.

## Sources

- Date: no source
- [ChemDraw's file format documents](https://chemapps.stolaf.edu/iupac/cdx/sdk/index.htm)
- [binary form](https://chemapps.stolaf.edu/iupac/cdx/sdk/IntroCDX.htm)
- [XML form](https://chemapps.stolaf.edu/iupac/cdx/sdk/IntroCDXML.htm)
- [objects](https://chemapps.stolaf.edu/iupac/cdx/sdk/AllCDXObjects.htm)
- [properties](https://chemapps.stolaf.edu/iupac/cdx/sdk/TableOfProperties.htm)
- [data types](https://chemapps.stolaf.edu/iupac/cdx/sdk/DataTypes.htm)
- [Open Babel's list of constants](https://github.com/openbabel/openbabel/blob/9be528bcdb31a219637ae3d1699170a8aaa5be6d/data/chemdrawcdx.h)
- [reader](https://github.com/openbabel/openbabel/blob/9be528bcdb31a219637ae3d1699170a8aaa5be6d/src/formats/chemdrawcdx.cpp)
- [Indigo's list of constants](https://github.com/epam/Indigo/blob/6ed1cc9574ef28a742acc720ac16b0d50c7eee07/core/indigo-core/molecule/CDXConstants.h)
- [pycdxml](https://github.com/kienerj/pycdxml/tree/0cb554faaa25494b374473852d2e839c91691c73)
- [Wikipedia: ChemDraw](https://en.wikipedia.org/wiki/ChemDraw)
- [ChemDraw 17 user guide](https://library.columbia.edu/content/dam/libraryweb/locations/dsc/Software%20Subpages/ChemDraw_17_manual.pdf)
