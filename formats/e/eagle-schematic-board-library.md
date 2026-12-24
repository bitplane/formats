---
id: eagle-schematic-board-library
name: "EAGLE schematic, board and library (binary)"
also_known_as: ["CadSoft EAGLE", "Autodesk EAGLE"]
kinds: ["vector"]
extensions: ["sch", "brd", "lbr"]
mime_types: []
platforms: ["Windows", "Linux", "DOS"]
developers: ["CadSoft"]
first_released: "<=1997"
date_basis: "sourced limit: the oldest file in the DiscMaster lists, from October 1997"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["eagleSchematic", "eaglePCBCircuitBoardDrawing", "eaglePCBLibrary"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "original software"]
---

# EAGLE schematic, board and library (binary)

Circuit diagrams, circuit boards and libraries of parts from EAGLE, a program for electronics by CadSoft. All three have the same layout. This page is about the binary files of versions 3 to 5. Version 6 and later write XML.

## How to recognise it

Begins with `10`, then `00` or `80`. At offset 4 is the number of 24-byte records, and the first record after the start has the kind `11`.

## Versions and variants

Bytes 8 and 9 give the version that wrote the file, such as 3 and 55, 4 and 9 or 5 and 10. Files from 3.54 to 5.11 were seen. Three things changed on the way:

- Where a part names its library and device, between 3.55 and 3.92
- Devices with several packages, which came at the same time
- Long texts at the end of the file, which some files of version 3 don't have

Files from before version 3.5 were not seen.

## What opens it

| Program | What it does |
|---|---|
| [pcb-rnd](http://repo.hu/projects/pcb-rnd) (open source) | reads binary boards |
| [KiCad](https://docs.kicad.org/doxygen/eagle__bin__parser_8h_source.html) (open source) | the newest source has a reader for binary boards, made from that of pcb-rnd. Older versions read XML only |
| [pyeagle](https://github.com/lambdafu/pyeagle) (Python, open source) | reads binary schematics, boards and libraries, not fully |
| EAGLE 6 and later (closed) | opens the older files and saves them as XML |

## Documentation

- The table of records in [pcb-rnd's `eagle_bin.c`](https://github.com/NoSuchProcess/pcb-rnd/blob/master/src_plugins/io_eagle/eagle_bin.c) (GPL) is the fullest description

## Samples

- 306 files listed as schematics and 3,188 as boards on [DiscMaster](https://discmaster.textfiles.com/search?format=eaglePCBCircuitBoardDrawing). Many in both lists are libraries

## Original software

Not looked for.

## Related formats

None recorded yet.

## Technical specification

The table in pcb-rnd was the starting point. It was checked with a new reader on 92 files (schematics, boards and libraries, versions 3.54 to 5.11), and the parts about schematics were worked out from the samples. In all files the nested counts add up exactly. All 5,126 links from a net to a pin name a part that exists, all 4,674 links on boards name a pad that exists, and the pictures look right.

Numbers have the low byte first. Coordinates are i32 in 0.0001 mm, y points up. Widths and diameters are stored as half. Angles are 4,096 to a full turn.

The file is a row of 24-byte records. Byte 0 is the kind. The u32 at 4 of the first record is the number of all records. In files from version 4 on, and some of version 3, the bytes `13 12 99 19`, a u32 length and a block of texts follow, each ended by a zero.

**Nesting:** a record that holds others gives the number of records that follow and belong to it, with everything inside those. Where there are several numbers, the groups follow in the order given here.

| Kind (hex) | Record | Numbers of records inside |
|---|---|---|
| 10 | start | |
| 11 | grid | |
| 13 | layer: number at 3, colour at 6, name at 15 | |
| 14 | schematic | |
| 15 | library | u32 at 4 devices, at 8 symbols, at 12 packages |
| 17, 18, 19 | devices, symbols, packages | u32 at 4 |
| 1A | sheet of a schematic | u16 at 2 drawing, u32 at 12 parts, at 16 buses, at 20 nets |
| 1B | board | u32 at 12 packages, u16 at 2 drawing, u32 at 16 placed packages, at 20 signals |
| 1C | signal on a board | u16 at 2 |
| 1D, 1E | symbol, package | u16 at 2 |
| 1F, 20 | net in a schematic, one connected piece of it | u16 at 2 |
| 21 | polygon; its sides are lines | u16 at 2 |
| 2E, 30 | placed package, placed gate | u16 at 2 |
| 36 | package variant of a device | u16 at 2 |
| 37 | device | u16 at 4 variants, u16 at 2 gates |
| 38 | part in a schematic | u16 at 2 |
| 3A | bus | u16 at 2 |

**Shapes** have their layer at 3, and most have x, y at 4 and 8.

| Kind (hex) | Shape | Rest |
|---|---|---|
| 22 | line or arc | x2, y2 at 12 and 16, u16 half width at 20, flags at 22, kind at 23 |
| 25 | circle | radius at 12, half width at 20 |
| 26 | rectangle | x2, y2 at 12 and 16, u16 angle at 20 |
| 27 | dot where wires join | |
| 28 | hole | u16 half diameter at 12 |
| 29, 2A | via, pad | shape at 2, u16 half drill at 12, u16 half diameter at 14, for a pad u16 angle at 16 and name at 19 |
| 2B | flat pad | u16 half width and half height at 12 and 14, u16 angle at 16, name at 19 |
| 2C | pin of a symbol | length (0 to 3, tenths of an inch) in bits 4 and 5 of byte 12, quarter turns in bits 6 and 7, name at 14 |
| 31 | text | u16 half height at 12, u16 angle at 16, letters at 18 |

The kind at byte 23 of a line:

| Value (hex) | Meaning |
|---|---|
| 00, 01 | straight |
| 78 to 7B | quarter circle: 0 to 90 degrees, 90 to 180, 180 to 270, 270 to 360 |
| 7C to 7F | half circle from 90, 270, 180 and 0 degrees |
| 81 | any arc. The four coordinates take 3 bytes each. The bytes at 7, 11 and 15, with the sign in bit 0 of byte 19, are one coordinate of the centre: x when the ends are further apart in y than in x, otherwise y. The other follows from the ends. Bit 5 of byte 22 means clockwise |

**Links** are numbers counted from 1 in the order of the file.

- A placed package (2E) has its library at 12, package at 14 and u16 angle at 16. In that angle the lower 12 bits are the turn, and `1000` means mirrored, on the back of the board
- A part (38) has its library at 4, device at 6 and variant at 8. In versions 3.54 and 3.55 the library is at 12 and the device at 14
- A placed gate (30) has the gate at u16 14, with quarter turns in bits 10 and 11 of the u16 at 16 and mirror in bit 12. The gate (2D) in the device has the number of its symbol at u16 14
- A link in a net (3D) has the part at 4. A link in a signal (3E) has the placed package at 4 and the pad at 6

**Names** sit in their record. When byte 0 of a name is `7F`, the name is in the block at the end. Which one is meant can be told by reading the records in order and taking the next text each time; this is what pcb-rnd does and wasn't checked here.

## Open questions and notes

- The links from a gate's pins to the pads of a package (kind 3C) were not checked
- How a net's link names the pin and the gate, after the part

## Sources

- Date: the oldest file in the DiscMaster lists
- [pcb-rnd, `eagle_bin.c`](https://github.com/NoSuchProcess/pcb-rnd/blob/master/src_plugins/io_eagle/eagle_bin.c)
- <https://docs.kicad.org/doxygen/eagle__bin__parser_8h_source.html>
- <https://dev-docs.kicad.org/en/import-formats/eagle/index.html>
- <https://github.com/lambdafu/pyeagle>
- [dexvert](https://github.com/Sembiance/dexvert), which names the formats
