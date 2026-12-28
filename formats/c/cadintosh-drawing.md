---
id: cadintosh-drawing
name: "CADintosh drawing"
also_known_as: []
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Lemke Software"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# CADintosh drawing

Flat technical drawings from CADintosh, a shareware CAD program for the Macintosh. Title blocks can hold codes that the program fills in from the data of the drawing.

## How to recognise it

There is no signature. A drawing begins with a u32 of 12 or 16, then the version of the program, such as `01 93` or `02 52`, and the version of the system, such as `07 10` or `08 00`. In the samples, a u32 of 0x5D0 follows at offset 16 or 20.

## Versions and variants

| Version in the file | Seen in | Difference |
|---|---|---|
| 1.93, 1.94 | drawing frames that come with the program | no line widths |
| 2.50, 2.52 | examples | line widths, and a list of 1,024 layer names |

The size of the real numbers depends on the Macintosh it was saved on, not on the version: 12 bytes, 10 bytes or 8 bytes. The first two are the extended numbers of the 68000 family, and 8 bytes is the usual IEEE double.

## What opens it

CADintosh. No open reader was found.

## Documentation

None found for the format.

## Samples

- The `Example` folder of [CADintosh 3.5](https://discmaster.textfiles.com/browse/17741/) and of [CADintosh 3.0](https://discmaster.textfiles.com/browse/23819/). Some of these files are shifted on DiscMaster: they begin with the resource fork, and their last bytes are at the start of the next file in the folder.

## Original software

- [CADintosh 3.5](https://discmaster.textfiles.com/browse/17741/) and [other versions](https://discmaster.textfiles.com/search?q=cadintosh) on DiscMaster

## Related formats

None known.

## Technical specification

No description was found. This was worked out from the example drawings. All 13 that are complete were read to the last byte, and the three that were drawn look right. The program was not run or taken apart.

Numbers are big-endian. Coordinates are in millimetres in the samples, with y going up. Text is a length byte and then the letters, in Mac Roman.

### Order

1. The header, with the data of the drawing as texts with fixed places
2. Settings
3. From 2.50, the names of 1,024 layers, separated by line breaks
4. Texts for variables, such as `PI=3.141593`, and for views
5. The number of objects of each kind, and the objects, up to the end of the file

Unused space is not cleared, so scraps of other things from memory are in it.

### Data of the drawing

A text can hold a code such as `^07`. The program puts a field of the header in its place. The labels in the title block agree with these places:

| Code | Offset | Contents |
|---|---|---|
| `^01` | 0x18 | drawing number |
| `^02`, `^03` | 0x2C, 0x30 | sheet, number of sheets |
| `^04` | 0x34 | title |
| `^05` | 0x134 | second text, probably a subtitle |
| `^07` | 0x248 | scale |
| `^08`, `^09` | 0x25C, 0x270 | date and name of who drew it |
| `^10`, `^11` | 0x2B0, 0x2C4 | date and name of who checked it |
| `^12`, `^13` | 0x304, 0x318 | date and name for a change |
| `^14` | 0x358 | number of the change |

Codes up to `^20`, and `^50` and `^52`, are in the samples too. They were not worked out.

### Objects

Nine u32 come first: 32 in all samples, then the number of lines, arcs, texts, dimensions, placed symbols, leaders, symbols and hatchings. The objects follow in this order, but with the hatchings before the symbols. In the table, R is a real number, and the size is for 10-byte reals from version 2.50.

| Kind | Size | Contents |
|---|---|---|
| line | 74 | i16 owner, u16, u16 layer, 2 u16 for pen and line type, 5 R: x1, y1, x2, y2 and 1; 7 u16 |
| arc or circle | 82 | i16 owner, u16 layer, 2 u16, 6 R: centre x and y, radius, start and end in degrees, and 1; 7 u16 |
| text | 218 and the text | i16 owner, u16 layer, 4 u16, 2 R place, 4 R of which the third is the angle, 3 R of which the second is the height, u16, 8 R for the corners of its box, 2 R, 7 u16 |
| dimension | 226 and the text | i16 owner, u16 layer, u16, 7 R beginning with the two points, 8 R for the corners of the box of the text, 13 u16, 3 R, 7 u16 |
| placed symbol | 148 | i16 owner, u16 layer, i16 symbol, 13 R: x, y, angle, scale, corners of its box and 1; u16, R |
| leader | 86 and the points | i16 owner, u16 layer, 7 u16, 3 R, u16 number of points, 6 u16, R, 7 u16, then the points |
| hatching | 94 and the outlines | i16 owner, u16 layer, u16, 2 R: angle and spacing; u16, 4 R for the box, i16 number of outlines less 2, R, 7 u16. Each outline is a u16 number of points less 1, then the points |
| symbol | 72 | 4 R for its box, 16 bytes with the name, 3 u16, R |

The fifth of the 7 u16 is the width of the line in 1/100 mm. Before 2.50 there is one u16 in place of the 7.

An owner of -1 means that the object is a part of the first symbol, -2 of the second, and so on. It is only drawn where the symbol is placed. In all five drawings with symbols, the box of these lines is the box of the symbol. 0 is no owner, and numbers from 1 are probably groups. A placed symbol names its symbol in the same way. The dimensions hold their text, which can be more than the measured length, such as `5.0x45°`.

### Libraries

A library begins with 4 bytes, and then has 26 bytes for each symbol: 20 for the name, a u32 with its place in the file, and a u16. The symbols themselves were not worked out.

## Open questions and notes

- Settings, views, and the numbers for pen and line type
- Libraries

## Sources

- Layout: worked out for this page from the samples on DiscMaster, December 2026
- [Site of Lemkesoft](http://www.lemkesoft.com/en/products/cadintosh/cadintosh-history): CADintosh is among its programs
