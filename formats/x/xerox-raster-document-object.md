---
id: xerox-raster-document-object
name: "Xerox Raster Document Object"
also_known_as: ["RDO", "Xerox Document Assembler Metafile"]
kinds: ["document, catalogue or container"]
extensions: ["rdo", "con", "xjt"]
mime_types: []
platforms: []
developers: ["Xerox"]
first_released: "<=1994"
date_basis: "sourced limit: Cornell University began to convert such files in 1994"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "second reader"]
---

# Xerox Raster Document Object

A scanned document for Xerox's DocuTech production printers. The RDO file holds no pictures: it says which [TIFF](../t/tiff.md) files go on which page, how each one is turned and moved, and what header, footer and page number to print. It is built on the ideas of the Open Document Architecture (ODA).

## How to recognise it

The ending is `.rdo`. Beside it is normally a folder of the same name ending in `.con`, with one or more TIFF files for each page. A third file, `.xjt`, may hold the job ticket: number of copies, paper and stapling.

The file starts with a header of 9 bytes. The description below doesn't explain it and gives no fixed value for it.

## Versions and variants

- RDO files were written by Xerox Documents on Demand (XDOD), DigiPath and FreeFlow Makeready. The maker of RDOPrint lists XDOD 4.2, DigiPath 2 to 5 and FreeFlow Makeready 3 to 9 as sources that its program can read
- The pages are normally TIFF files (CCITT Group 4, JPEG or uncompressed). They can also be PDF files, according to the same list, or PostScript, according to the patent application

## What opens it

| Program | What it does |
|---|---|
| [RDOPrint](https://www.rocsoft.com/RDOPrint) | a commercial Windows program that turns RDO documents into PostScript or PDF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RDO-to-PDF conversion tool](https://patents.google.com/patent/US20030167271A1/en), United States patent application 2003/0167271 by Wolfram Arnold for Electronics for Imaging, filed in 2001. It says that no published documentation was known, so the names of the parts are the inventor's own
- [Raster Document Object](https://en.wikipedia.org/wiki/Raster_Document_Object), Wikipedia
- [Risk Management of Digital Information: A File Format Investigation](https://archive.org/details/ERIC_ED449802), a study of Cornell University, June 2000: how older RDO files were converted. A tool by Xerox, the XDOD Export Tool for Windows 3.1, turned them into text files first

## Samples

None recorded yet.

## Original software

Xerox Documents on Demand, DigiPath and FreeFlow Makeready.

## Related formats

- [TIFF](../t/tiff.md), the usual format of the pages
- [Xerox LCDS and Metacode](../x/xerox-lcds-metacode.md) and [Xerox Escape Sequence](../x/xerox-escape-sequence.md), other formats for the printers of the same company

## Technical specification

All of this comes from the patent application; no second reader was found.

### The tree

After the 9 bytes of the header, the file is a series of trees. Each item is one code byte, a size and the contents. A size byte up to 127 is the size itself. With the highest bit set, the lower seven bits say how many bytes follow, and those hold the size, highest byte first: `82 01 10` is 272. The size of a directory covers everything in it.

| Kind of item | Codes (hex; X is any digit, Y any digit but A) |
|---|---|
| Directory (holds other items) | 04, 8A, 3X, 6X, AX, BX, EX |
| Leaf (holds data) | 02, 06, 12, 13, 4X, 8Y, 9X |

This is the way in which ASN.1 BER writes its data, though the application doesn't use that name.

### Labels and pointers

The parts of a document are scattered over the file. They refer to each other by short texts of numbers and blanks, such as `0 0 27`. Numbers in the leaves are stored with the highest byte first.

| Top directory | What it holds |
|---|---|
| A0 | margins (E1: leaves 81 top, 82 bottom, 83 right, 84 left), names of the picture files (leaf 82, each with a label in a leaf 13), fonts of the page number, header and footer |
| A1 | list of pages, page headers with the paper width and height, list of the pictures on each page, size of each picture, table of names for header and footer |
| A5 | text of the header or footer (leaf 80) with pointers to its two attribute trees |
| A6 | order of the document: list of sections and pictures, then for each picture the pointer to its file name and its placing; also the page numbers |
| A7 | font size and style of a text; or, for a picture, its turn, the offset before turning, the size of the window and two resolutions |
| A8 | place of a text; or, for a picture, the offset after turning and pointers back to its size and page |

### Placing a picture

- The point 0,0 is at the top left; x runs to the right and y down
- The picture is moved by the first pair of offsets, then turned clockwise by 0, 90, 180 or 270 degrees, then moved by the second pair
- The first offsets and the window are measured in the resolution of the picture, everything else in the resolution of the coordinates. Both are given in dots per inch; typical values are 600 and 1200
- What can be seen of the picture is as wide as the window less the first x offset, and as high as the window less the first y offset
- If a page has several pictures, the first in the list lies at the bottom. A leaf 85 with the value 0 makes the background of a picture transparent, 1 makes it opaque
- If there are margins, the second letter of an alignment text, `a` to `i`, says which edge or corner of the picture goes to that of the page: `a` top left, `b` top centre, and so on row by row to `i` bottom right

### Page numbers

A page number can have a text before and after it. The code of a directory gives its style: A3 for 1, 2, 3, A7 for i, ii, iii and A6 for I, II, III. Only the first page of a run gives the starting number.

### Job ticket

The `.xjt` file has fixed places, with numbers stored lowest byte first and texts ended by a zero byte. It is 2620 bytes long, plus 40 bytes for each page with special settings and 12 bytes for each inserted page. The number of special pages is at byte 76, that of inserted pages at byte 80, the first and last page to print at 32 and 36, and the finishing (stapling, binding) at 40. Ten kinds of paper take 94 bytes each.

## Open questions and notes

- What the header of 9 bytes means is not known
- Which value of the turn byte stands for which angle isn't said in the application; its example has the value 3
- How PDF pages are named in the file is not known

## Sources

- Date: [the study of Cornell University](https://archive.org/details/ERIC_ED449802)
- [RDO-to-PDF conversion tool](https://patents.google.com/patent/US20030167271A1/en)
- [Raster Document Object](https://en.wikipedia.org/wiki/Raster_Document_Object)
