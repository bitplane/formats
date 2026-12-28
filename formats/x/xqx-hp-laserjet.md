---
id: xqx-hp-laserjet
name: "XQX (HP LaserJet)"
also_known_as: ["ZxStream", "Zenographics ZX format"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["HP"]
first_released: "<=2015"
date_basis: "sourced limit: the last copyright year in HP's driver that writes it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# XQX (HP LaserJet)

Print data of a few black and white HP LaserJet models, among them the M1005 MFP, M1120 MFP, Pro M1132s and Pro M1212nf. The file is the list of records that the printer gets: settings, then the finished dots, packed with [JBIG](../j/jbig.md).

## How to recognise it

The text `,XQX` directly after the escape sequence `ESC %-12345X` (1B 25 2D 31 32 33 34 35 58), usually after some lines that begin with `@PJL`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [foo2zjs](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/xqxdecode.c) | the program `xqxdecode` lists the records and saves the pages as PBM pictures; `foo2xqx` writes the format |
| [HPLIP](https://github.com/jpopelka/hplip/blob/85b4baf299f26292df905e2ca5f06d6ba34b3335/prnt/hpcups/LJZxStream.cpp) | HP's own free driver writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [xqx.h](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/xqx.h) and [xqxdecode.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/xqxdecode.c): record types, item numbers and a decoder
- [foo2xqx.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/foo2xqx.c): the writer, with a list of printers
- [LJZxStream.cpp](https://github.com/jpopelka/hplip/blob/85b4baf299f26292df905e2ca5f06d6ba34b3335/prnt/hpcups/LJZxStream.cpp): HP's writer

## Samples

None recorded yet.

## Original software

The files are written by HP's printer drivers:

- [Driver for the HP LaserJet M1005](https://archive.org/details/ljm-1005-full-solution): Windows, `LJM1005_Full_Solution.exe`
- [HP LaserJet M1005 MFP, disc](https://archive.org/details/cd_20241118_202411): drivers for Windows and Mac

None of them was opened for this page.

## Related formats

- [Zenographics ZjStream](../z/zjstream.md): the older language that this one resembles
- [JBIG](../j/jbig.md): the packing of the dots

## Technical specification

From foo2zjs and HP's driver, which agree. All numbers have the high byte first.

**Record.** Type (4), number of items (4), then the items. For type 7 the second number is the count of data bytes instead.

| Type | Record |
|---|---|
| 1, 2 | start and end of the document |
| 3, 4 | start and end of a page |
| 5, 6 | start and end of a plane |
| 7 | JBIG data, up to 65,536 bytes in one record |

**Item.** Number (4), size of the value (4), value. All values are 4-byte numbers, apart from the 20-byte JBIG header.

| Item (hex) | Meaning |
|---|---|
| 80000000 | size of all items of the record; always the first item |
| 10000002 | print on both sides |
| 20000000 | paper type |
| 20000001 | paper size |
| 20000005 | copies |
| 20000006 | paper source |
| 20000008, 20000009 | dots per inch |
| 2000000A | bits per dot |
| 2000000D, 2000000E | width and height of the picture; the width is multiplied by the bits per dot |
| 2000000F, 20000010 | width and height in steps of the laser |
| 20000011 | toner saving |
| 20000012 | pause between the two sides |
| 40000002 | JBIG header, 20 bytes |
| 80000001 | end of the items; the value is DEADBEEF |

The document record also has the items 10000000, 10000001, 10000003 and 10000005, and the page record has 20000007. Both writers send fixed numbers there and their meaning is not known.

The file ends with a record of type 2 without items, then `ESC %-12345X` and `@PJL EOJ`.

## Open questions and notes

- HP's driver calls the format ZxStream, and foo2zjs's decoder for ZjStream mentions a "Zenographics ZX format". No source that was opened says outright who designed it.

## Sources

- [xqx.h](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/xqx.h)
- [xqxdecode.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/xqxdecode.c)
- [foo2xqx.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/foo2xqx.c)
- [LJZxStream.cpp](https://github.com/jpopelka/hplip/blob/85b4baf299f26292df905e2ca5f06d6ba34b3335/prnt/hpcups/LJZxStream.cpp)
