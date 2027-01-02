---
id: campus-cad-drawing
name: "Campus CAD drawing"
also_known_as: ["Campus Draft", "ZZ-Draft", "Technobox Drafter"]
kinds: ["vector"]
extensions: ["cad", "dra", "tdr", "plt", "tpl", "sym", "tsy"]
mime_types: []
platforms: ["Atari ST"]
developers: ["digital workshop", "Technobox"]
first_released: ""
date_basis: "unknown"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Campus CAD drawing

Technical drawings from Campus CAD, a 2D program for the Atari ST from Bochum in Germany, and from its relatives Campus Draft, ZZ-Draft and Technobox Drafter. All four use one format.

## How to recognise it

- A drawing or a plot file starts with `00 00 00 00 00 00 00 10`. The next u16 says what it is: 99 a plot file, 101 Campus Draft or ZZ-Draft, 120 Campus CAD, 200 Technobox Drafter. Each program refuses the numbers of the others.
- A library has no signature. Its first byte is 1, 2 or 31 (254 or 255 if the symbol was deleted) and the second is 64.

## Versions and variants

| Program | Date | Extension | What is different |
|---|---|---|---|
| Campus CAD 1.1 | 1987 | `.cad` | drawings have layers, records of kind 30 |
| [Campus Draft](https://stcarchiv.de/st-computer/1988/07/campus-draft), Technobox, German | by July 1988 | `.dra` | no symbols and no angles without side lines: it draws records of kind 20, and then stops, as it does at kind 15 |
| Technobox Drafter light 2.0 | 1990 | `.tdr` | symbols have no name, and the sizes of layers are often too small |
| ZZ-Draft 1.0, Human Technologies, the French edition of Campus Draft | 1988 | `.dra` | none; two of its drawings are also in Campus Draft with other captions |

## What opens it

| Program | What it does |
|---|---|
| Campus CAD (Atari ST) | makes and opens `.cad`. Version 1.2 opens files that were written from this description, and saves them again with the same bytes |
| Campus Draft, ZZ-Draft (Atari ST) | make and open `.dra`. Campus Draft opens files made from this description too, and saves the same bytes |
| Technobox Drafter (Atari ST) | makes and opens `.tdr`. It opens files made from this description and saves the same bytes. The free version has room for 24,000 bytes, and less if there are several layers: one of 10,800 bytes opened on one layer but not on four |
| [oldcad](https://github.com/bitplane/oldcad) | reads all of them, and writes `.cad`, `.dra` and `.tdr` |

## Documentation

None found.

## Samples

- 6 drawings and a file of symbols, with the demo on [a Floppyshop disc](https://discmaster.textfiles.com/browse/21221). A title block in one of them has the date 20 April 1987
- 8 `.dra` drawings with Campus Draft and 7 with ZZ-Draft, see below

## Original software

- The Campus CAD demo is on the same disc.
- Campus Draft, two disks: [1](https://archive.org/download/atarist-super-gau/SuperGAU.iso/ST_USER1%2FUSER_029.LZH) and [2](https://archive.org/download/atarist-super-gau/SuperGAU.iso/ST_USER1%2FUSER_030.LZH), from the [SuperGAU CD](https://archive.org/details/atarist-super-gau) on archive.org
- ZZ-Draft 1.0 is in the [TOSEC set for the Atari ST](https://archive.org/details/Atari_ST_TOSEC_2012_04_23) of 2012 on archive.org, under Applications and again under Compilations

## Related formats

None recorded yet.

## Technical specification

Worked out from about 700 files made for this purpose in Campus CAD 1.2, Campus Draft and Technobox Drafter, where what was drawn is known. All are read to the last byte, and the pictures agree with the screen. The drawing methods come from a plot that Campus CAD's own HP-GL driver made.

Numbers have the high byte first. A real number has 4 bytes in the Motorola fast format: 24 bits of mantissa, then a byte with the sign in bit 7 and the exponent plus 64 in the rest. `94 00 00 48` is 148. Places are in millimetres on the sheet, with y going up, and angles are in degrees.

### Head, 24 bytes

| Offset | Contents |
|---|---|
| 0 | `00 00 00 00 00 00 00 10` |
| 8 | u16: 99, 101, 120 or 200, see above |
| 10 | 0 |
| 12 | scale: 0.1 for 1:10 |
| 16, 20 | width and height of the sheet |

After it come the layers, or in a plot file the records of the visible layers without them.

### Layer, 40 bytes

| Offset | Contents |
|---|---|
| 0 | 30 |
| 1 | 0 hidden, 1 visible, 2 the one to draw on |
| 2 | 40 |
| 3 | 0 |
| 4 | u32: bytes of its records. The Drafter often has too small a number here, so it's safer to read up to the next 30 or the end |
| 8 | u32: number |
| 12, 16 | its origin on the sheet |
| 20 | 8 bytes of 0 |
| 28, 32 | the sheet, in layer 1 only. Campus CAD sets the first byte to 0 |
| 36 | its scale |

Each layer has its own origin and scale, so a detail in 1:50 and a frame in 1:1 can be on one sheet. What something measures is its place on the sheet, less the origin, divided by the scale. Layer 0 is hidden and has a copy of the edges of hatched areas.

### Records

Each begins with four bytes: kind, a number that's nearly always 1, the size of the record, which is even, and 8 times the pen plus the type of line.

| Kind | Object | Its own data, from byte 4 |
|---|---|---|
| 2 | line | x, y, x, y |
| 3 | circle or arc | centre, the point where it starts, two numbers that are 0, how far it goes round, anticlockwise |
| 10 | hatching | u32 bytes of the lines that follow, then the box around it. An empty one has an odd box |
| 12 | text | as below, then the text, ended by 0 |
| 13 | length | two lines from what's measured, each from there to its end, and then the line with the arrows |
| 14 | angle | two lines from what's measured, the centre, where the arc starts, how far it goes round |
| 15 | angle without those lines, in Campus CAD only | the centre, where the arc starts, how far it goes round |
| 16 | diameter with an elbow | three points of its line, and the two points for the arrows |
| 17 | line with one arrow or two: a radius, a diameter, a distance or a note | two points |
| 20 | symbol | u32 bytes of its records, which follow; the box; the name, ended by 0. Byte 1 is 1 for a normal one, 2 for one with a fixed size, and 31 in the Drafter, which has the box again and no name. There it's 38 bytes long, so the last number has only its first 2. Campus CAD takes symbols in symbols. The Drafter does too, but gives the outer one too small a size when it saves |

**Texts.** x and y of the start of the baseline, angle, height, u16 angle of the letters (90 upright, 75 italic), u16 1 if underlined. The letters are on a grid where a capital is 6 high, and every letter takes up as much as it's high. Centred text has only its worked out start in the file. The characters are the Atari's, but only `ä ö ü Ä Ö Ü ß` exist after 127. 28 is ±, 29 is °, 30 is a square and 31 is the diameter sign.

**Dimensions.** The same numbers for their text, where the last u16 has bit 1 (value 2) set if two limits follow the text. The Drafter sets others for where the number is. Then two bytes for the ends, the points from offset 26, and the texts, each ended by 0 and filled up to an even length. The number is in the file as text and isn't worked out again.

| End | Drawn |
|---|---|
| 0 | nothing |
| 1 | a hollow arrow, 2.5 mm long and 0.67 mm wide, whatever the size of the text |
| 2 | a circle of 0.8 mm radius |
| 3 | a slash at 45°, 1.5 mm each way |
| 255 | an arrow from outside. In straight ones its tip is 5 mm before the end of the line |

Limits are 2/3 as high as the number and start right after it, with 0.5 mm between them. The sides of an angle go 2 mm past its arc.

**Types of line** are the Atari's own: 1 solid, 2 long dashes, 3 dots, 4 dash and dot, 5 short dashes, 6 dash and two dots. They have the same size on the screen at any scale. **Pens** are only numbers. Campus CAD can show a line as many dots wide as its pen's number.

### Library

One head of 64 bytes for each symbol, with its records after it:

| Offset | Contents |
|---|---|
| 0 | 1, 2 or 31 as in kind 20, or 254 or 255 for a deleted one |
| 1 | 64 |
| 2 | scale |
| 6 | u32: bytes of its records |
| 10 | the box around it, 4 numbers |
| 26 | the two points that it can be placed by |
| 42 | 8 bytes of 0 |
| 50 | name, 14 bytes |

## Open questions and notes

- The Drafter's number for where a dimension's text is, and text records of sort 255, which was seen once after a text had been changed.

## Sources

- [ST-Computer 7/1988: Campus Draft](https://stcarchiv.de/st-computer/1988/07/campus-draft)
- [SuperGAU CD](https://archive.org/details/atarist-super-gau) and [TOSEC: Atari ST](https://archive.org/details/Atari_ST_TOSEC_2012_04_23) on archive.org
- [DiscMaster](https://discmaster.textfiles.com/browse/21221)
