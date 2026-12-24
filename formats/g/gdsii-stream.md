---
id: gdsii-stream
name: "GDSII stream"
also_known_as: ["GDS II", "Calma stream", "GDS"]
kinds: ["vector"]
extensions: ["gds", "gds2", "gdsii"]
mime_types: []
platforms: []
developers: ["Calma"]
first_released: "1978"
date_basis: "sourced"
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

# GDSII stream

The drawing of a computer chip, as the makers of masks receive it. The format comes from Calma's layout system GDS II and was first a way to put a library on magnetic tape. It became the common form for passing chip layouts from one program to another. A file is a library of cells ("structures"); each has shapes on numbered layers and can place other cells inside itself.

## How to recognise it

The first record is always the version: 00 06 00 02, then the version as two bytes. 02 58 is version 600, from release 6.0; older files have 0 to 5. The next record begins 00 1C 01 02.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| 0 | Before release 3.0 | Calma's manual |
| 3, 4, 5 | The release with the same number. Boxes came with 4 | Calma's manual; LayoutEditor for the boxes |
| 600 | Release 6.0: records for the size of the library directory, the sticks rules file and access rights | Calma's manual |
| 7 | Up to 8,191 points in a shape instead of 200 | LayoutEditor |
| Extension | More points still, as several XY records in a row; not part of the standard | LayoutEditor; KLayout |

## What opens it

| Program | What it does |
|---|---|
| KLayout | reads and writes; public source |
| gdstk (C++, Python) | reads and writes; public source |
| LayoutEditor | reads and writes, and shows the records as text; the program is closed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Calma: GDS II Stream Format Manual, release 6.0](https://bitsavers.org/pdf/calma/GDS_II_Stream_Format_Manual_6.0_Feb87.pdf): every record, their order and the limits; February 1987, from a scan.
- [A later description of the format](https://boolean.klaasholwerda.nl/interface/bnf/gdsformat.html): the same records with wider limits, in the documents of a library for polygon operations.
- [LayoutEditor: GDSII](https://layouteditor.org/layout/file-formats/gdsii): additions made by other makers, and which version brought which record.
- [KLayout's reader](https://github.com/KLayout/klayout/blob/368d88a928ee2188cd366245cd83250360f34e8a/src/plugins/streamers/gds2/db_plugin/dbGDS2ReaderBase.cc) and its [record layer](https://github.com/KLayout/klayout/blob/368d88a928ee2188cd366245cd83250360f34e8a/src/plugins/streamers/gds2/db_plugin/dbGDS2Reader.cc): how a present reader treats files that break the limits. Its repository has files for Claude (`CLAUDE.md`), but none of the last 300 commits is marked as written with it.
- [gdstk's reader](https://github.com/heitzmann/gdstk/blob/1099be134da34d4afd9e5fb1f4f0dbae9ef4c17a/src/gdsii.cpp): a second reader.
- [Wikipedia: GDSII](https://en.wikipedia.org/wiki/GDSII): history and more programs.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [OASIS (chip layout)](../o/oasis-chip-layout.md), made to follow this format with smaller files.
- [Electromask / Mann pattern generator (PAT)](../e/electromask-pat.md), commands for a machine that makes masks.

## Technical specification

From Calma's manual, unless another source is named. All numbers have the high byte first.

**Record.** Four bytes, then data:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | Length of the record with these four bytes; always even |
| 2 | 1 | Record type |
| 3 | 1 | Type of the data: 0 none, 1 set of bits, 2 16-bit number with sign, 3 32-bit number with sign, 4 four-byte real (not used), 5 eight-byte real, 6 text |

Text with an odd length gets a zero byte at its end. In a set of bits, bit 0 is the highest.

**Eight-byte real.** One bit for the sign, 7 bits for a power of 16 with 64 added, 56 bits for a fraction from 1/16 to below 1. The value is fraction × 16^(power − 64). Eight zero bytes are 0. This is not the IEEE form.

**Order of a file.** Square brackets mark what may be missing.

1. HEADER, BGNLIB, [LIBDIRSIZE], [SRFNAME], [LIBSECUR], LIBNAME, [REFLIBS], [FONTS], [ATTRTABLE], [GENERATIONS], [FORMAT, with MASK records and ENDMASKS], UNITS
2. any number of structures: BGNSTR, STRNAME, [STRCLASS], elements, ENDSTR
3. ENDLIB

**Elements.** Each ends with ENDEL. Before that there may be pairs of PROPATTR and PROPVALUE. Directly after the first record each may have [ELFLAGS] and [PLEX].

| Element | Records that follow |
| --- | --- |
| BOUNDARY, a filled polygon | LAYER, DATATYPE, XY |
| PATH, a line with a width | LAYER, DATATYPE, [PATHTYPE], [WIDTH], [BGNEXTN], [ENDEXTN], XY |
| SREF, one placed structure | SNAME, [STRANS, [MAG], [ANGLE]], XY |
| AREF, a grid of placed structures | SNAME, [STRANS, [MAG], [ANGLE]], COLROW, XY |
| TEXT | LAYER, TEXTTYPE, [PRESENTATION], [PATHTYPE], [WIDTH], [STRANS, [MAG], [ANGLE]], XY, STRING |
| NODE, part of an electric net | LAYER, NODETYPE, XY |
| BOX | LAYER, BOXTYPE, XY |

**Records.** The code is record type and data type, in hexadecimal.

| Code | Name | Data |
| --- | --- | --- |
| 0002 | HEADER | Version |
| 0102 | BGNLIB | Twelve numbers: year, month, day, hour, minute, second of the last change, and the same for the last access. The manual's example has 85 for the year; KLayout also reads full years |
| 0206 | LIBNAME | Name of the library |
| 0305 | UNITS | Two reals: size of a database unit in user units (usual: 0.001), and in metres (usual: 1E-9) |
| 0400 | ENDLIB | |
| 0502 | BGNSTR | Twelve numbers: when the structure was made and last changed |
| 0606 | STRNAME | Name, up to 32 of A–Z, a–z, 0–9, `_`, `?`, `$` |
| 0700 | ENDSTR | |
| 0800, 0900, 0A00, 0B00, 0C00, 1500, 2D00 | BOUNDARY, PATH, SREF, AREF, TEXT, NODE, BOX | |
| 0D02, 0E02 | LAYER, DATATYPE | 0 to 63 |
| 0F03 | WIDTH | In database units. A negative width isn't enlarged with the structure |
| 1003 | XY | Pairs of 32-bit numbers, x first, in database units |
| 1100 | ENDEL | |
| 1206 | SNAME | Name of the placed structure |
| 1302 | COLROW | Columns, rows |
| 1602 | TEXTTYPE | 0 to 63 |
| 1701 | PRESENTATION | Bits 10–11 font; 12–13 top, middle, bottom; 14–15 left, centre, right |
| 1906 | STRING | Up to 512 characters |
| 1A01 | STRANS | Bit 0: mirror at the x axis, before turning. Bit 13: size is absolute. Bit 14: angle is absolute |
| 1B05 | MAG | Enlargement; 1 if missing |
| 1C05 | ANGLE | Degrees, against the clock; 0 if missing |
| 1F06 | REFLIBS | Names of libraries, 44 bytes each |
| 2006 | FONTS | Four names of font files, 44 bytes each |
| 2102 | PATHTYPE | Ends of a path: 0 cut at the point, 1 round, 2 square and half a width longer, 4 by BGNEXTN and ENDEXTN |
| 2202 | GENERATIONS | How many old copies to keep, 2 to 99 |
| 2306 | ATTRTABLE | Name of a file that defines attributes |
| 2601 | ELFLAGS | Bit 15 template, bit 14 external data |
| 2A02, 2E02 | NODETYPE, BOXTYPE | 0 to 63 |
| 2B02, 2C06 | PROPATTR, PROPVALUE | Number of a property from 1 to 127, and its text of up to 126 characters |
| 2F03 | PLEX | Number that ties elements together |
| 3003, 3103 | BGNEXTN, ENDEXTN | How far a path of type 4 goes past its first and last point |
| 3202, 3302 | TAPENUM, TAPECODE | Number of the reel, and 12 bytes that name the set of reels |
| 3401 | STRCLASS | Only for Calma's own use |
| 3602, 3706, 3800 | FORMAT, MASK, ENDMASKS | 0 whole library, 1 only some layers; then lists such as `1 5-7 10 ; 0-63` for layers and data types |
| 3902, 3A06, 3B02 | LIBDIRSIZE, SRFNAME, LIBSECUR | Pages of the library directory; rules file; access rights |

Types 14, 18, 1D, 1E, 24, 25 and 27–29 are named as old, unused or never released.

**Points.** A polygon has 4 to 200 points, the last the same as the first. A path has 2 to 200. A box has 5, also closed. A text or a placed structure has one. A grid has three: its origin, the origin moved by columns × column distance, and the origin moved by rows × row distance.

**On tape.** Blocks have 2,048 bytes; the space after the last record is filled with zeros. If a library needs several reels, each further one begins with TAPENUM, TAPECODE and LIBNAME.

**Drawing.** The file has no colours and no line styles. A program chooses them by layer and data type.

## Open questions and notes

- The later description has 0 to 255 for layers and data types, where the manual of 6.0 has 0 to 63.
- LayoutEditor can add a cell `LayerNames` with texts that name the layers. That is not part of the standard either.
- The manual gives the second name in REFLIBS as beginning at byte 45, the later description every 44 bytes. That is the same place, if the first byte is counted as 1.

## Sources

- [Calma: GDS II Stream Format Manual, release 6.0](https://bitsavers.org/pdf/calma/GDS_II_Stream_Format_Manual_6.0_Feb87.pdf)
- [A later description of the format](https://boolean.klaasholwerda.nl/interface/bnf/gdsformat.html)
- [LayoutEditor: GDSII](https://layouteditor.org/layout/file-formats/gdsii)
- [KLayout's reader](https://github.com/KLayout/klayout/blob/368d88a928ee2188cd366245cd83250360f34e8a/src/plugins/streamers/gds2/db_plugin/dbGDS2ReaderBase.cc)
- [record layer](https://github.com/KLayout/klayout/blob/368d88a928ee2188cd366245cd83250360f34e8a/src/plugins/streamers/gds2/db_plugin/dbGDS2Reader.cc)
- [gdstk's reader](https://github.com/heitzmann/gdstk/blob/1099be134da34d4afd9e5fb1f4f0dbae9ef4c17a/src/gdsii.cpp)
- [Wikipedia: GDSII](https://en.wikipedia.org/wiki/GDSII)
