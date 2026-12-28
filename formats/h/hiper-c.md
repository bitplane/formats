---
id: hiper-c
name: "Hiper-C (Oki)"
also_known_as: ["HIPERC"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Oki Data"]
first_released: "<=2006"
date_basis: "sourced limit: the copyright line of the free decoder"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation", "second reader"]
---

# Hiper-C (Oki)

Print data of Oki's cheaper colour laser printers: C310dn, C3100, C3200n, C3250n, C3300n, C3400n, C5100n, C5250n, C5500n, C5600 and C5800n. The file is the list of records that the printer gets, with one picture for each ink.

## How to recognise it

The line `@PJL ENTER LANGUAGE=HIPERC`, after other `@PJL` lines. Some of these are special to Oki, such as `@PJL SET HIPERCEFFECTIVEBLOCKSIZE`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [foo2zjs](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/hipercdecode.c) | the program `hipercdecode` lists the records and saves the planes as PBM pictures; `foo2hiperc` writes the format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [hiperc.h](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/hiperc.h) and [hipercdecode.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/hipercdecode.c): record types and a decoder
- [foo2hiperc.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/foo2hiperc.c): the writer
- [Undocumented Printing](http://web.archive.org/web/2015/http://www.undocprint.org/formats/page_description_languages/hiperc): a wiki page with a listing of a decoded file, archive copy

## Samples

None recorded yet.

## Original software

Not found. The Internet Archive was searched for driver discs of the C3000 and C5000 series and has only manuals. Oki's American page of [drivers for colour printers](https://www.oki.com/us/printing/support/drivers-and-utilities/color/index.html) lists only other models.

## Related formats

- [Zenographics ZjStream](../z/zjstream.md): a similar language; the wiki page calls Hiper-C Oki's version of it
- [JBIG](../j/jbig.md): one of the two ways to store the dots

## Technical specification

From foo2zjs's source. No second reader was found: the listing in the wiki was made with the same program.

After the PJL lines come records. All numbers have the high byte first. A record is: length (4, with this number and the type), type (4), then blocks. Each block has its own 4-byte length.

| Type | Record |
|---|---|
| 0 | start of a plane |
| 1 | data |
| 255 | end of the page; nothing follows, the length is 8 |

**Start of a plane, first block, 16 bytes**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | number of planes |
| 1 | 1 | this plane: 0 cyan, 1 magenta, 2 yellow, 3 black |
| 2 | 1 | 128 packed with JBIG, 0 not packed |
| 3 | 1 | resolution: 0 is 300 dpi, 17 is 600 dpi, 33 is 600 × 1200 dpi |
| 4 | 4 | width |
| 8 | 4 | 0 |
| 12 | 4 | 10000000 (hex) when packed; otherwise the setting for both sides |

The second block is the 20-byte header of [JBIG](../j/jbig.md). When the data is not packed, the same 20 bytes start with the text `0010`, then width, height, 256 and 0.

**Data.** The first block has 4 bytes: the number of the plane and three zero bytes. The second block holds the dots. JBIG pictures are cut into stripes of 256 rows. Plain dots come in bands of 256 rows, 1 bit per dot, highest bit on the left, 1 = ink, and the last band is filled up with zeros. The height is rounded up to a multiple of 256 and the width to a multiple of 128.

## Open questions and notes

None recorded yet.

## Sources

- [hiperc.h](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/hiperc.h)
- [hipercdecode.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/hipercdecode.c)
- [foo2hiperc.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/foo2hiperc.c)
- [Undocumented Printing](http://web.archive.org/web/2015/http://www.undocprint.org/formats/page_description_languages/hiperc)
