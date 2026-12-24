---
id: st-cad-drawing
name: "ST-CAD drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["dvg", "ptp", "sym"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Matthias Krutz"]
first_released: "~1995"
date_basis: "estimate, with a sourced limit of <=1996"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["stCADDrawing"]
opened_by: "nothing found"
status: researched
needs: ["date"]
---

# ST-CAD drawing

A drawing from ST-CAD, a program for technical drawings and circuit diagrams on the Atari ST.

## How to recognise it

Files start with `STCAD0` and three more digits. Symbol libraries start with `ST-CAD-SYM0`.

## Versions and variants

| Extension | What it holds | Signature |
|---|---|---|
| `.dvg` | a drawing | `STCAD` and a version number: 0094, 0095, 0098, 0101 and 0110 in samples |
| `.ptp` | a drawing used as a template for new ones | as above |
| `.sym` | a library of up to 255 symbols | `ST-CAD-SYM0` |

A different program for the Atari ST was also called [ST Cad](https://discmaster.textfiles.com/view/21225/Floppyshop%20-%20DTP/Floppyshop%20-%20DTP.iso/cad/st_cad/st_cad.doc), by Yaron Kidron. Its format has no page.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| ST-CAD (Atari, shareware) | the original program. It also imports and exports DXF, but only the drawn objects, and the trial version cannot export ([guide](https://discmaster.textfiles.com/view/26802/STC_CD_10_1998.iso/ANWEND/STCAD103/GUIDES/ST_CAD.TXT)) |

## Documentation

- [ST-CAD's guide](https://discmaster.textfiles.com/view/26802/STC_CD_10_1998.iso/ANWEND/STCAD103/GUIDES/ST_CAD.TXT) for version 1.03, in German: all commands and what each object can hold, not the bytes of the file
- [AtariUpToDate: ST-CAD](https://www.atariuptodate.de/en/591/st-cad): about the program; it names an article in ST-Computer 05/1999

## Samples

- 29 files on [DiscMaster](https://discmaster.textfiles.com/search?format=stCADDrawing), dated 1996 to 2000

## Original software

- ST-CAD 1.03; Atari ST; shareware; on the ST-Computer CD of October 1998, on [DiscMaster](https://discmaster.textfiles.com/browse/26802/STC_CD_10_1998.iso/ANWEND/STCAD103)

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md): the way in and out

## Technical specification

No description was found. This was worked out from 29 files of versions 0094 to 0110; the program was neither run nor taken apart. The names of the values come from its [guide](https://discmaster.textfiles.com/view/26802/STC_CD_10_1998.iso/ANWEND/STCAD103/GUIDES/ST_CAD.TXT). 28 of the files can be read to their last byte, and nine were drawn and look right. The other one has version 0094 and holds no objects; its header is a little different.

Numbers have the high byte first. A float has 4 bytes. Lengths are millimetres in real size, y points up, and angles are in radians except in text. Text uses the Atari ST's characters and ends with a zero.

### File

| Size | Meaning |
|---|---|
| 9 | `STCAD` and four digits |
| texts | six: author, title and four lines of notes. Often all empty |
| 4 | when it was started, in seconds since 1970 |
| 4 | mostly 0; in two files a time a few seconds after the first |
| 4 | when it was last saved |
| 4 | number of objects |
| 4, 4 | floats: a place in the drawing, mostly 0, 0 |
| 4 | 0 |
| 4, 4 | floats: width and height of the sheet in millimetres |
| 2 | size of the sheet: 0 to 4 for A0 to A4 |
| 2 | 0 upright, 1 on its side |
| 4 | float: scale. 0.5 is 1:2 |
| 2 | unit: 0 millimetres, 1 centimetres |
| 12 | not known |
| 2 | mostly the next free group number |

The objects come last, after the layers and settings.

**From version 0110:**

| Size | Meaning |
|---|---|
| 2 | number of layers |
| 38 each | a layer: name, 32 bytes with zeros at the end; u16 pen; u16 line style; u8, 1 in all but one, probably "shown"; u8 0 |
| 44 | settings, not worked out |
| 4 × 16 | widths of 16 pens: u16 in thousandths of a millimetre, u8 number of the pen, u8 0 |
| 19 | settings |

**Versions 0095 to 0101:**

| Size | Meaning |
|---|---|
| texts | the names of 256 layers. Most are empty |
| 44 | settings |
| 13 | settings |
| 256 | a byte for each layer: mostly 8, 1 for a few in use |

### Objects

| From 0110 | Before | Meaning |
|---|---|---|
| 1 | 1 | type |
| 2 | 2 | 0 |
| 1 | 1 | layer |
| 1 | | flags: 1 = pen comes from the layer |
| 1 | 1 | pen |
| 1 | 1 | style |
| 2 | 2 | group, or 0 |

Then the fields. All are floats, except in text.

| Type | Object | Fields |
|---|---|---|
| 1 | line | x, y of both ends |
| 2 | line of a hatching | the same |
| 3 | circle | centre x, y, radius |
| 4 | ellipse | centre x, y, two radii, turn |
| 5 | arc | centre x, y, radius, start angle, end angle; anticlockwise |
| 6 | text | below |
| 7 | part of an ellipse | centre x, y, two radii, turn, start angle, end angle |
| 9 | point | x, y |
| 10 | text of a dimension that was typed by hand | as 6. It is in the same group as the dimension |
| 11 | straight dimension | x, y of the two measured points; distance of the dimension line; its angle; x, y of the number |
| 12 | diameter | x, y of two points; distance; angle; x, y of the number. Seen once |
| 15 | angle | centre x, y; 0; 0; start angle, end angle; radius; angle of the number. Seen once |
| 32 | filled area | x, y of four corners |

The guide lists more kinds of dimension, which weren't in the samples. Polygons and freehand lines are probably saved as groups of lines.

**Text:** x, y as floats; width and height of the letters in points; u16 font; u16 turn in tenths of a degree; two u16, not known; the text. Width and height are 32-bit numbers in 1/65536 of a point from version 0110, and u16 whole points before. The size is that on paper, so divide it by the scale of the drawing. Font 5003 is the one in nearly all samples.

**Style** depends on the object:

| Object | Values |
|---|---|
| lines, circles, arcs | 0 from the layer, 1 solid, 2 dash and dot, 3 short dashes, 4 long dashes, 5 dash and two dots, 6 dots |
| point | 0 one pixel, 1 nothing, 2 upright cross, 3 diagonal cross, 4 short stroke up; plus 32 for a circle, 64 for a square |
| text | which part of the letters is at y: 0 baseline, 1 height of small letters, 2 top of capitals, 3 bottom of the cell, 4 bottom of the letters, 5 top of the cell; plus 8 for centred, 16 for right-aligned |
| dimension | 1 to 3 may be the number of decimals; 4 show the unit; 8 diameter sign in front; 16 bracket; 32 no number, because an object 10 has it |
| filled area | brightness, 0 to 255 |

**Ends of a dimension line** are in the upper half of the flags byte, or of the pen byte before version 0110: two bits for each end, 0 arrow inside, 1 arrow outside, 2 dot, 3 none.

A dimension has no lines or arrows of its own in the file. The program draws them.

## Open questions and notes

- The numbers of the format do not match those of the program: 0110 and 1.03 are close, but no list was found
- Symbol libraries (`.sym`) were not looked at. No samples are listed
- Types 8, 13 and 14 were not seen. The guide names dimensions for a radius and a second kind for diameters
- Bit 128 of the flags is set in filled areas

## Sources

- Date limit: samples from March 1996 on [DiscMaster](https://discmaster.textfiles.com/search?format=stCADDrawing)
- [ST-CAD's guide](https://discmaster.textfiles.com/view/26802/STC_CD_10_1998.iso/ANWEND/STCAD103/GUIDES/ST_CAD.TXT)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (ST-CAD Drawing)
- <https://www.atariuptodate.de/en/591/st-cad>
