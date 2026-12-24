---
id: oasis-chip-layout
name: "OASIS (chip layout)"
also_known_as: ["Open Artwork System Interchange Standard", "SEMI P39"]
kinds: ["vector"]
extensions: ["oas", "oasis"]
mime_types: []
platforms: []
developers: ["SEMI"]
first_released: "2004"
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

# OASIS (chip layout)

A standard for the drawings from which the masks of computer chips are made, meant as a smaller follower of [GDSII](../g/gdsii-stream.md). A file holds cells with shapes on numbered layers; cells can be placed in other cells. Most numbers take only as many bytes as they need, and a shape leaves out everything it shares with the one before it.

## How to recognise it

The first 13 bytes are the text `%SEMI-OASIS` with the bytes 0D 0A after it. A record with number 1 and the text `1.0` follow.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| 1.0, March 2004 | First version of the standard; a first form dates from September 2002 | Wikipedia |
| OASIS.MASK | A form with limits, for the machines that write masks | Wikipedia |

## What opens it

| Program | What it does |
|---|---|
| KLayout | reads and writes, also packed as `.oas.gz`; public source |
| gdstk (C++, Python) | reads and writes; public source |
| LayoutEditor | reads and writes, and shows the records as text; the program is closed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [KLayout's reader](https://github.com/KLayout/klayout/blob/368d88a928ee2188cd366245cd83250360f34e8a/src/plugins/streamers/oasis/db_plugin/dbOASISReader.cc): every record, with its order of fields. Its repository has files for Claude (`CLAUDE.md`), but none of the last 300 commits is marked as written with it.
- [gdstk's reader](https://github.com/heitzmann/gdstk/blob/1099be134da34d4afd9e5fb1f4f0dbae9ef4c17a/src/library.cpp) and its [list of records](https://github.com/heitzmann/gdstk/blob/1099be134da34d4afd9e5fb1f4f0dbae9ef4c17a/include/gdstk/oasis.hpp): a second reader.
- [LayoutEditor: OASIS](https://layouteditor.org/layout/file-formats/oasis): what the program does with the format.
- [Wikipedia: Open Artwork System Interchange Standard](https://en.wikipedia.org/wiki/Open_Artwork_System_Interchange_Standard): history. The standard itself, SEMI P39, is sold by SEMI.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [GDSII stream](../g/gdsii-stream.md), the older format that OASIS was made to follow.
- [Electromask / Mann pattern generator (PAT)](../e/electromask-pat.md), an older format for making masks.

## Technical specification

From KLayout's reader.

**Numbers and text**

| Kind | Form |
| --- | --- |
| Whole number without sign | 7 bits per byte, lowest group first; the top bit says that more bytes follow |
| Whole number with sign | the same, but the lowest bit is the sign and the rest is the size |
| Real | a type number, then the value: 0 whole number, 1 negative whole number, 2 one divided by a whole number, 3 the same but negative, 4 two whole numbers as a fraction, 5 the same but negative, 6 32-bit float, 7 64-bit float, low byte first |
| Text | number of bytes, then the bytes |
| 1-delta | whole number with sign |
| 2-delta | lowest 2 bits: east, north, west, south; the rest is the length |
| 3-delta | lowest 3 bits: east, north, west, south, north-east, north-west, south-west, south-east; the rest is the length |
| g-delta | lowest bit 0: bits 1–3 are a direction as in a 3-delta and the rest is the length. Lowest bit 1: bit 1 is the sign of x, the rest is x, and y follows as a whole number with sign |

**Start record.** The text `1.0`, a real with the number of grid steps in a micrometre, and a number: 0 if the table of places follows here, 1 if it is in the end record. The table has six pairs, for the names of cells, texts, properties, property texts, layers and extensions. Each pair is a flag (1 = all names of that kind are in one place) and the place in the file.

**Records.** Each begins with its number.

| Number | Record |
| --- | --- |
| 0 | Filler |
| 1, 2 | Start, end |
| 3–10 | Names of cells (3, 4), texts (5, 6), properties (7, 8) and property texts (9, 10). In the odd ones the number is counted up from 0, in the even ones it is given |
| 11, 12 | Name of a layer for shapes, for texts |
| 13, 14 | Begin of a cell, by number or by name |
| 15, 16 | From here on places are absolute, or relative to the last one |
| 17, 18 | Placement of a cell; 18 has free size and angle |
| 19 | Text |
| 20 | Rectangle |
| 21 | Polygon |
| 22 | Path |
| 23–25 | Trapezoid with two slants, only the first, only the second |
| 26 | Trapezoid of one of 26 common shapes |
| 27 | Circle |
| 28, 29 | Property; 29 repeats the last one |
| 30–33 | Extensions: names (30, 31), an element, a shape |
| 34 | Packed block |

**Shapes.** After the record number comes a byte whose bits say which values follow. A value that isn't there is the same as in the last record that had it; all are forgotten when a new cell begins.

| Bit | Rectangle | Polygon | Path | Text |
| --- | --- | --- | --- | --- |
| 80 | square, no height follows | – | how the ends look | – |
| 40 | width | – | half width | text follows |
| 20 | height | list of points | list of points | the text is given by its number |
| 10 | x | x | x | x |
| 08 | y | y | y | y |
| 04 | repetition | repetition | repetition | repetition |
| 02 | datatype | datatype | datatype | text type |
| 01 | layer | layer | layer | text layer |

The values follow in this order: layer, datatype, the values of the shape itself, x, y, repetition. In a circle bit 20 stands for the radius. Trapezoids use the bits of the rectangle, but there 80 means upright (records 23–25) or that the number of the shape follows (record 26). The ends of a path take one byte: bits 2–3 for the start and 0–1 for the end, with 1 flush, 2 half a width longer, 3 a length that follows.

**Placement.** Bit 80: the cell is named, 40: by its number, 20: x, 10: y, 08: repetition, 01: mirrored. In record 17 bits 2–1 are the angle in quarter turns. In record 18 bit 04 says that a size and 02 that an angle follows, both as reals.

**Lists of points** begin with a type and a number of points.

| Type | Points |
| --- | --- |
| 0, 1 | 1-deltas, in turns across and up; type 0 begins across, type 1 up |
| 2 | 2-deltas |
| 3 | 3-deltas |
| 4 | g-deltas |
| 5 | g-deltas, each added to the last step |

In a polygon with type 0 or 1 the last corner is left out and has to be worked out.

**Repetition** begins with a type.

| Type | What follows |
| --- | --- |
| 0 | nothing: the last repetition again |
| 1 | columns − 2, rows − 2, distance in x, distance in y |
| 2, 3 | a number − 2 and one distance, for a row or a column |
| 4, 6 | a number − 2 and the distance to each next one, in x or in y |
| 5, 7 | the same with a common unit before the distances |
| 8 | two numbers − 2 and two g-deltas, for a slanted grid |
| 9 | a number − 2 and one g-delta |
| 10, 11 | a number − 2 and a g-delta to each next one; 11 has a common unit |

**Properties.** The byte after record 28: bits 4–7 number of values (15: the number follows), 08 the values of the last property, 04 a name is given, 02 by its number, 01 a property of the standard itself. Each value has a type: 0–7 a real as above, 8 and 9 whole numbers without and with sign, 10–12 texts, 13–15 numbers of texts.

**Packed blocks.** Type (0 is the only one), length unpacked, length packed, then plain deflate data without a zlib header. The unpacked bytes are ordinary records.

**End record.** It is 256 bytes long with its number: the table of places if it isn't in the start record, a text as filler, and a check: 0 none, 1 CRC-32, 2 sum of the bytes, each of the last two with 4 bytes.

## Open questions and notes

None recorded yet.

## Sources

- [KLayout's reader](https://github.com/KLayout/klayout/blob/368d88a928ee2188cd366245cd83250360f34e8a/src/plugins/streamers/oasis/db_plugin/dbOASISReader.cc)
- [gdstk's reader](https://github.com/heitzmann/gdstk/blob/1099be134da34d4afd9e5fb1f4f0dbae9ef4c17a/src/library.cpp)
- [list of records](https://github.com/heitzmann/gdstk/blob/1099be134da34d4afd9e5fb1f4f0dbae9ef4c17a/include/gdstk/oasis.hpp)
- [LayoutEditor: OASIS](https://layouteditor.org/layout/file-formats/oasis)
- [Wikipedia: Open Artwork System Interchange Standard](https://en.wikipedia.org/wiki/Open_Artwork_System_Interchange_Standard)
