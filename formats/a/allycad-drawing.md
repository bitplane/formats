---
id: allycad-drawing
name: "AllyCAD drawing"
also_known_as: ["DRG"]
kinds: ["vector"]
extensions: ["drg"]
mime_types: []
platforms: ["Windows"]
developers: ["AllyCAD"]
first_released: ""
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["allyCADDrawing"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# AllyCAD drawing

The drawing format of AllyCAD, a drawing and design program that is still sold.

## How to recognise it

The file begins `AC 01 00 00 01 00` followed by zeros, in the 287 files TrID used.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| AllyCAD (closed) | the original program; also reads and writes DWG |

No other reader was found.

## Documentation

- [AllyCAD features](https://allycad.com/features/): lists the formats the program reads

## Samples

- 18 drawings and symbol sheets on [DiscMaster](https://discmaster.textfiles.com/search?format=allyCADDrawing), dated 1991 to 1994

## Original software

- AllyCAD; Windows; full program, sold, now at version 9.1; reads `.drg` files and works with DWG
- AllyCAD is still sold by its maker
- Can export DXF and DWG, also in batches

## Related formats

None recorded yet.

## Technical specification

No description of the bytes was found. This was worked out from 18 files dated 1991 to 1994; the program was neither run nor taken apart. In all 18 the records follow each other to the last byte, each of the 663 symbols ends where its size says, and the drawings look right: floor plans, symbol sheets, a hydraulic cylinder and a machine part with sizes.

Numbers have the low byte first. Coordinates are 8-byte floats, x to the right and y up. 100,000 units are 1 mm on paper: horizontal sizes in one drawing agree with the numbers written on them.

### Head

| Offset | Meaning |
|---|---|
| 0 | `AC 01 00 00`, the length of the head, 428 |
| 4 | u32 1 |
| 40 | name, ended by 0 |
| 60 | description |
| 180 | date as eight digits, such as `19931121` |

### Records

From 428 on, each record has u32 length with the whole record counted, u16 type, 6 bytes of flags, and its data from byte 12. A short text sits at the end of a record and is ended by 0.

| Type | Meaning | Data |
|---|---|---|
| 65535 | first record | |
| 20 to 38 | settings: 20 text style, 24 scale of the drawing as an 8-byte float at byte 14, 30 last symbol placed, others not known | |
| 65534 | end of the settings, 6 bytes long | |
| 2 | symbol, 124 bytes | see below |
| 3 | line, 60 bytes | x, y of both ends; line style at 44 |
| 4 | arc or circle, 84 bytes | start, centre, end; at 60 u32 0 for anticlockwise and 1 for clockwise; line style at 64. Start and end are the same for a circle |
| 6 | text | place, upper corner, a third point; at 60 a whole copy of record 20; the text at 146 |
| 7 | size | both measured points, middle of the size line, two corners of the text; at 102 u32 angle of the text in tenths of a degree; text at 106 |
| 8 | size of an angle | as 7, with one more point |
| 10 | pointer | two points |
| 12 | marked point in a symbol | x, y; u16 kind at 28; text at 34 |

A line style is u32 0, u32 layer, u32 pen, and more that was not worked out. A layer has no name in these files.

Record 20 has the text height in tenths of a millimetre as a 4-byte float at 21 and the name of the font at 49.

### Symbols

| Offset | Meaning |
|---|---|
| 12 | u32 size of the symbol with this record and all its objects |
| 20 | name of the library, 16 bytes |
| 36 | name of the symbol, 16 bytes |
| 52 | x, y of its place |
| 68 | two corners of the box around it |
| 100 | scale in x and in y, 4-byte floats |

The objects of the symbol follow, already in place, scaled and turned, so a reader can draw them like any others. Each file holds a full copy for each placement. Symbols inside symbols were not seen.

Marked points of kind 2 are texts such as `REF:` and `TYP:P`, the names and values of attributes. Those of kind 0 and 1 are called `cutpt`. They come in pairs at two opposite corners. They probably give the box where lines under the symbol are cut away, as for a door in a wall; no source says so.

## Open questions and notes

- AllyCAD now works with DWG files. Its site lists DRG only among the formats it can read, so current versions may not write it.

## Sources

- Date: no source
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (AllyCAD Drawing)
- <https://allycad.com>
- <https://allycad.com/?p=1375>
- [AllyCAD features](https://allycad.com/features/)
