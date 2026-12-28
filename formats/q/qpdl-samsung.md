---
id: qpdl-samsung
name: "QPDL and SPL (Samsung)"
also_known_as: ["SPL", "SPL2", "SPLc", "Samsung Printer Language", "Quick Page Description Language"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Samsung"]
first_released: "<=2005"
date_basis: "sourced limit: the year of a driver for a printer that uses it"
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

# QPDL and SPL (Samsung)

Print data of Samsung's cheaper laser printers, also sold under the names Xerox, Dell, Lexmark and Toshiba. The file is the list of records that the printer gets: a short header for each page, then the finished dots in bands, packed in one of several ways.

## How to recognise it

The line `@PJL ENTER LANGUAGE = QPDL`, after other `@PJL` lines. The first byte after it is 00, the start of a page.

## Versions and variants

The free driver SpliX sorts the printers into versions 0 to 5, which stand in the page header. The band packings, by number:

- **0D**: runs of black dots
- **0E**: runs of equal bytes
- **11**: copies of earlier bytes
- **13** and **15**: [JBIG](../j/jbig.md), on colour printers such as the CLP-300, CLP-310, CLP-600 and CLP-610

## What opens it

| Program | What it does |
|---|---|
| [foo2zjs](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/qpdldecode.c) | the program `qpdldecode` lists the records and saves the planes of files with JBIG as PBM pictures; `foo2qpdl` writes them |
| [SpliX](https://github.com/OpenPrinting/splix/blob/5e1d28fdf03b27bac2fe01f0f8bdab8be1b8e516/README.md) | a free driver that writes all five packings |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [qpdl.h](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/qpdl.h), [qpdldecode.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/qpdldecode.c) and [foo2qpdl.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/foo2qpdl.c): foo2zjs's decoder and writer for the JBIG kinds
- [qpdl.cpp](https://github.com/OpenPrinting/splix/blob/5e1d28fdf03b27bac2fe01f0f8bdab8be1b8e516/src/qpdl.cpp) and [compress.cpp](https://github.com/OpenPrinting/splix/blob/5e1d28fdf03b27bac2fe01f0f8bdab8be1b8e516/src/compress.cpp): SpliX's writer
- [algo0x0d.cpp](https://github.com/OpenPrinting/splix/blob/5e1d28fdf03b27bac2fe01f0f8bdab8be1b8e516/src/algo0x0d.cpp), [algo0x0e.cpp](https://github.com/OpenPrinting/splix/blob/5e1d28fdf03b27bac2fe01f0f8bdab8be1b8e516/src/algo0x0e.cpp) and [algo0x11.cpp](https://github.com/OpenPrinting/splix/blob/5e1d28fdf03b27bac2fe01f0f8bdab8be1b8e516/src/algo0x11.cpp): the three other packings
- [tools/algo0x11.cpp](https://github.com/OpenPrinting/splix/blob/5e1d28fdf03b27bac2fe01f0f8bdab8be1b8e516/tools/algo0x11.cpp): a decoder for packing 11
- [Undocumented Printing](http://web.archive.org/web/2015/http://www.undocprint.org/formats/page_description_languages/qpdl): a wiki page, archive copy

## Samples

None recorded yet.

## Original software

- [Samsung ML-2010 Series Laser Printer Driver 1.19](https://archive.org/details/samsungml2010serieslaserprinterdriver119_jc4600258a) (CD, 2005). SpliX's list of printers has the ML-2010.

## Related formats

- [JBIG](../j/jbig.md): the packing of the colour printers
- [Zenographics ZjStream](../z/zjstream.md), [HBPL (Host Based Printer Language)](../h/hbpl.md): printer languages for the same task

## Technical specification

From SpliX and foo2zjs, which agree on the page and band headers. The packings 0D, 0E and 11 are only in SpliX. Numbers in the records have the high byte first.

| First byte (hex) | Record |
|---|---|
| 00 | start of a page, 17 bytes |
| 0C | band |
| 13, 14 | settings and JBIG header, for printers such as the CLP-315 |
| 01 | end of the page, then 2 bytes: copies |
| 09 | end of the job |

**Start of a page**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 00 |
| 1 | 1 | dots per inch, down, divided by 100 |
| 2 | 2 | copies |
| 4 | 1 | paper: 0 letter, 1 legal, 2 A4, 3 executive, 5 A3, 16 A5, 21 custom, others |
| 5 | 2 | width |
| 7 | 2 | height |
| 9 | 1 | paper source: 1 automatic, 2 by hand, 3 multi-purpose tray, 4 first tray |
| 10 | 1 | not known |
| 11 | 1 | print on both sides |
| 12 | 1 | second side is turned |
| 13 | 1 | not known |
| 14 | 1 | version of the language |
| 15 | 1 | not certain |
| 16 | 1 | dots per inch, across, divided by 100 |

**Band.** `0C`, number of the band (1), width (2), height (2), on colour printers the ink (1 cyan, 2 magenta, 3 yellow, 4 black), number of the packing (1), size of the data (4), data. In versions 0, 1 and 5 the first six bytes are sent once and the inks follow one after the other; in version 2 each ink has the full header. SpliX gives the width in dots, for packing 15 in bytes; foo2zjs, which knows only the JBIG kinds, gives it in bytes.

A band has 128 rows on most printers, 64 rows at 300 dpi. The last one is filled up with zeros. Bands without a dot are not sent.

For the packings 11, 13 and 15 the data starts with the signature 09 AB CD EF, in the byte order of the printer's own processor, and ends with a 4-byte sum of all bytes. Newer versions add 28 bytes after the signature with the size and a mark for the first, a middle or the last part.

**Packing 0D, runs of black.** The rows go into packets. Each has a distance across, counted from the end of the last run in the same row, or from the start of the last run when the row changes, a number of rows to go down, and a number of black dots.

| Size | Bits |
|---|---|
| 2 bytes | `0` rows (1), dots (6); distance (8, signed) |
| 4 bytes | `10`, distance (14, signed); `10`, rows (2), dots (12) |
| 6 bytes | C0, one distance (24), counted in dots with 4,960 for each full row, or 2,464 at 300 dpi; `11`, dots (14) |

**Packing 0E, runs of bytes.** All bytes are inverted, so that white is FF. Control byte 80 (hex) or more: the low 7 bits and the next byte give a number; that many bytes plus one follow as they are. Control byte 00 or 40 to 7F: one byte follows, and it stands 1 − n times, where n is the control byte read as a negative 7-bit number; so 00 is 1 byte, 7F 2 bytes and 40 (hex) 65 bytes. Longer runs have two control bytes with the value 65,537 − n for n bytes, and then the byte.

**Packing 11, copies.** The bytes are inverted and stored column by column: first the bytes at the left edge from top to bottom, then the next column. The data starts with a 4-byte count of plain bytes and a table of 64 distances, 2 bytes each. Then come the plain bytes. After that:

- a byte v below 80 (hex): v + 1 plain bytes follow;
- a byte v from 80 on, with a second byte w: copy (v AND 7F) + ((w AND C0) × 2) + 3 bytes. The distance back is the entry (w AND 3F) of the table.

**Packings 13 and 15, JBIG.** In 13 one JBIG picture runs through all bands of a plane, and its 20-byte header stands in band 0. In 15 the header is sent in a record of its own (14), and each band is a picture by itself.

## Open questions and notes

- In packing 0E, how a reader tells the long run (two control bytes) from the short one was not checked with a decoder: SpliX only writes it.
- SpliX speaks of SPL2 and SPLc printers, and the PJL line in their data has the name QPDL. SpliX says that older SPL1 models, such as the ML-12xx and ML-14xx, need another driver. Their data was not looked at.

## Sources

- [qpdl.h](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/qpdl.h)
- [qpdldecode.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/qpdldecode.c)
- [foo2qpdl.c](https://github.com/OpenPrinting/foo2zjs/blob/3bab462024694eb292d9f6a9ea8db97c9db9a342/foo2qpdl.c)
- [qpdl.cpp](https://github.com/OpenPrinting/splix/blob/5e1d28fdf03b27bac2fe01f0f8bdab8be1b8e516/src/qpdl.cpp)
- [compress.cpp](https://github.com/OpenPrinting/splix/blob/5e1d28fdf03b27bac2fe01f0f8bdab8be1b8e516/src/compress.cpp)
- [algo0x0d.cpp](https://github.com/OpenPrinting/splix/blob/5e1d28fdf03b27bac2fe01f0f8bdab8be1b8e516/src/algo0x0d.cpp)
- [algo0x0e.cpp](https://github.com/OpenPrinting/splix/blob/5e1d28fdf03b27bac2fe01f0f8bdab8be1b8e516/src/algo0x0e.cpp)
- [algo0x11.cpp](https://github.com/OpenPrinting/splix/blob/5e1d28fdf03b27bac2fe01f0f8bdab8be1b8e516/src/algo0x11.cpp)
- [tools/algo0x11.cpp](https://github.com/OpenPrinting/splix/blob/5e1d28fdf03b27bac2fe01f0f8bdab8be1b8e516/tools/algo0x11.cpp)
- [Undocumented Printing](http://web.archive.org/web/2015/http://www.undocprint.org/formats/page_description_languages/qpdl)
- Date: [driver of the ML-2010](https://archive.org/details/samsungml2010serieslaserprinterdriver119_jc4600258a), and the list of printers of [SpliX](https://github.com/OpenPrinting/splix/blob/5e1d28fdf03b27bac2fe01f0f8bdab8be1b8e516/README.md)
