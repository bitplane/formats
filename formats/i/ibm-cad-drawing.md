---
id: ibm-cad-drawing
name: "IBM CAD drawing"
also_known_as: ["IBM CAD/3X drawing", "IBM CAD/Plus drawing"]
kinds: ["vector"]
extensions: ["dwg", "ipr"]
mime_types: []
platforms: ["DOS", "OS/2"]
developers: ["IBM"]
first_released: "~1988"
date_basis: "date of the oldest files found"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ibmCAD3XDrawing"]
opened_by: "original software"
status: researched
needs: ["date"]
---

# IBM CAD drawing

Drawings from IBM CAD, a 2D drawing program for the PC. Later versions were called IBM CAD/Plus and IBM CAD/3X.

## How to recognise it

The file starts with `01 00 00 00 00 00`, then `ACCORD` filled up with spaces, and `IBM CAD` at byte 22. The version follows at byte 54, such as `VER. 1.00` or `VER. 3.0`.

The extension is `.dwg`, but the format has nothing in common with AutoCAD's.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `VER. 1.00` | in files from 1988 | | the files |
| `VER. 1.2S` | in files from 1990 | | the files |
| `VER. 3.0` | in files from 1991 on | one more block of settings, and three more tables, among them attributes | the files |

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| IBM CAD, IBM CAD/3X | the original program |

## Documentation

None found for the file format.

- [IBM CAD/3X on WinWorld](https://winworldpc.com/product/ibm-cad-3x): about the program
- [IBM CAD, a brochure by IBM](https://archive.org/details/ibm_cad_g580-3104-00), 1988, G580-3104-00: about the program, not the file
- [IBM CAD, a brochure by CAD/CAM Technologies, Inc.](https://archive.org/details/ibm_cad_cad_cam_technologies_inc_1988) of Schaumburg, Illinois, 1988

## Samples

- 19 files on [DiscMaster](https://discmaster.textfiles.com/search?format=ibmCAD3XDrawing), dated 1988 to 1993, all of them from the program's own examples and lessons

## Original software

- [WinWorld](https://winworldpc.com/product/ibm-cad-3x) has a page for it

## Related formats

- [DWG](../d/dwg-autocad-drawing.md): AutoCAD's format with the same extension

## Technical specification

No description of the bytes was found. This was worked out from 19 files; the program was neither run nor taken apart. The 14 drawings were drawn and look right, among them a circuit, a map of the United States and the plan of a computer room. Their sizes add up as described. The stored boxes agree with the points for 673 of 694 lines, circles and points; the others are 20 points with an empty box and one line. The other 5 files hold tables for the lessons and were not studied.

Numbers have the low byte first. x points right and y up. The file is made of blocks of 1,024 bytes.

### Head

The first block is the head. At 256 are eleven u32:

| Place | Meaning |
|---|---|
| 1 | block where the tables start |
| 2 | number of views |
| 3 | number of details |
| 4 | number of objects |
| 5 | number of data records |
| 6 | number of names |
| 7 on | tables of the later versions |

The blocks between the head and the tables hold settings. Each part starts with `FF` and a name such as `DRAWSTA`, `WINDOWS`, `PLOTSTA` or `ATTRTAG`.

The tables follow in that order, and each starts on a new block.

| Table | Bytes in a record | Records in a block |
|---|---|---|
| views | 128 | 7 |
| details | 128 | 8 |
| objects | 64 | 16 |
| data | 128 | 8 |

Records are numbered from 1. 0 means none.

A view has a matrix and a box. A detail is a group of objects: u32 number of its view, u16 0, u32 next detail in the same view, u32 first object. The names have a u32 number of the view or detail at 0, and the text at 52.

### Objects

| Offset | Meaning |
|---|---|
| 0 | u32 number of the detail |
| 4 | u16 type; the low byte counts |
| 6 | u32 next object in the same detail |
| 10 | u32 first data record |
| 24 | u16 colour, probably |
| 32 | u16 layer, probably |
| 40 | 4 floats of 4 bytes: a box, as top, right, bottom, left |

| Type | Object |
|---|---|
| 1 | line of one or more pieces |
| 2 | circle |
| 3 | text |
| 4, 5 | other lines, with the same data as 1 |
| 8 | drawn as a line from its second point on |
| 11 | text that belongs to 4 |
| 13 | point |

### Data

A data record starts with the u32 number of the next one for the same object.

For all types but text, six points follow at 8. Each has 18 bytes: u16 what it does, then x and y as 8-byte floats. 0 is an empty place, 2 moves the pen, 4 draws and 3 is the centre. A circle is a centre, then a point on it with code 2. So a line can have gaps.

For text: x, y and the angle as 8-byte floats at 10, u8 length at 41, width and height of a letter as 4-byte floats at 46, the name of the font at 66 (8 letters) and the text at 86. If it is longer than 42 letters, it goes on at 10 in the next record.

Arcs weren't found as objects of their own. Those in the samples are lines of short pieces.

## Open questions and notes

- What the bytes of the style mean was not worked out. In all 1,728 texts the angle is 0.
- Whether the format can hold other kinds of curves is not known.
- The tables of version 3 were only looked at. One of them has attributes, such as a colour or a note for a machine in the plan of the computer room.

## Sources

- <https://winworldpc.com/product/ibm-cad-3x>
- [CAD/Plus and its price](https://www.techmonitor.ai/?p=224131)
- Date and versions: the dates of the files on DiscMaster
