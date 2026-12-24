---
id: medusa-2d-drawing
name: "Medusa 2D drawing"
also_known_as: ["MEDUSA sheet"]
kinds: ["vector"]
extensions: ["she"]
mime_types: []
platforms: ["Unix and Windows"]
developers: ["Cambridge Interactive Systems", "Prime Computer", "Computervision", "CAD Schroer"]
first_released: "~1979"
date_basis: "sourced; about when the program was first sold"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["medusa2DCADDrawing"]
opened_by: "closed program only"
status: researched
needs: ["versions", "specification"]
---

# Medusa 2D drawing

Drawing sheets from MEDUSA, a CAD program that started in Cambridge, England, in the 1970s. It has had several owners. CAD Schroer has sold it since 2001, as MEDUSA4 and later M4 DRAFTING.

## How to recognise it

TrID describes files that begin with `28 57 17 4D` (`(W`, a control byte, `M`) and contain `M2D.SHEET`. The extension is `.she`.

Names other tools give it: `Medusa 2D CAD drawing (generic)`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| First sheets | about 1979 to 1983 | From Cambridge Interactive Systems | [Wikipedia](https://en.wikipedia.org/wiki/MEDUSA4) |
| Two kinds | from 1984 | Prime and Computervision each went their own way, and the files became different | [Wikipedia](https://en.wikipedia.org/wiki/MEDUSA4) |
| MEDUSA4 | 2004 | From CAD Schroer | [Wikipedia](https://en.wikipedia.org/wiki/MEDUSA4) |

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| MEDUSA4, M4 DRAFTING | the original program |

## Documentation

None found for the file format.

- [MEDUSA4 on Wikipedia](https://en.wikipedia.org/wiki/MEDUSA4): the program's history

## Samples

- 19 files on [DiscMaster](https://discmaster.textfiles.com/search?format=medusa2DCADDrawing): templates, fonts and tables of symbols
- TrID's definition was made from 255 files

## Original software

- MEDUSA4 Personal: free for private use, and works with DXF and DWG files too, according to [Digital Engineering](https://www.digitalengineering247.com/article/medusa4-personal-version-5-1-2-released). Whether it can still be downloaded was not checked.

## Related formats

- TrID also knows Medusa symbols (`.sym`) and 3D models (`.mod`), which begin in a similar way

## Technical specification

No description of the bytes was found. This was worked out from 19 files that start with `28 57 17 4D` and `SHE7T`. The program was neither run nor taken apart. All 19 can be read element by element to the end mark, and 18 were drawn and look right: title blocks, tables of symbols and ten stroke fonts, among them Greek and Cyrillic.

Numbers have the low byte first, except in packed points. A word is 2 bytes. x points right and y up.

### Order of the file

1. A head of 337 bytes.
2. Named properties of the whole sheet.
3. 2 bytes of 0, then the elements.
4. The last element has type 4. Then `FF`, eight or nine times.
5. In newer files, a small PNG picture of the sheet, after the name `preview`.

### Properties

| Offset | Meaning |
|---|---|
| 0 | u16 length in words, all included |
| 2 | u16 start of the value, in words |
| 4 | u16 start of the second name, in words |
| 6 | first name such as `m2d.pen` or `peg`, and a 0 |
| next | second name such as `colors` or `text`, and a 0 |
| next | the value |

Many values are lists of names: 2 bytes of 0, u16 number of names, then for each u16 1, u16 0, u16 length and the letters, filled up to an even length.

| Property | Value |
|---|---|
| `m2d` `layer`, `layer_name` | numbers of the layers, and their names in the same order |
| `m2d.pen` `thicks` | widths in millimetres, as 8-byte floats |
| `m2d.pen` `colors` | red, green and blue of the colours, in three lists |
| `peg` `line`, `text`, `prim`, `clump`, `crosshatch` | names of the styles used in this sheet |
| `m2d.sheet` `sheInf` | size of the sheet |

### Elements

| Offset | Meaning |
|---|---|
| 0 | u16 number of words after the first 9 bytes |
| 2 | u16 not known; mostly the same for all elements of a type |
| 4 | u32 number of the element, unique in the file |
| 8 | u8 type |
| 9 | data |

| Type | Element |
|---|---|
| 4 | end of the sheet |
| 5 | start of a group, called a clump |
| 6 | end of the group |
| 9 | point with a direction, called a prim: x, y, then two vectors as 8-byte floats |
| 11 | line |
| 12 | text |

Groups can be inside others. An element can have properties of its own at its end, in the same form as those of the sheet. For groups that is a number and a name, such as `1.1.` and `logo`. For a hatched line it is `m2d.compact` `crhInf`, with angle and distance.

**Style.** An element has a layer number and a number that points into the list of style names, from 0. For a line the layer is byte 0 of the data and the style byte 4. For a text they are bytes 68 and 72. The names say what the element is for: `solid_thin` or `plain_small`, but also `drawn_by`, `checked_by`, `date`, `sheet_number` and `drawing_number`. So a program can fill in the title block without knowing where the texts are.

**Text** has eight 8-byte floats: x, y, angle, height, 0, width of a letter as a part of the height, slant, and the space between. Then the styles, u16 length at 78 and the letters at 82. `$1` to `$9` are places to be filled in later.

**Lines** have 8 bytes of styles, u16 length in words, u16 number of points and the packed points.

### Packed points

A point starts with a control byte.

| Bits | Meaning |
|---|---|
| `80` | an x follows |
| `40` | a y follows |
| `20` | a weight follows, a full 8-byte float |
| `10` | one more byte follows, meaning not known |
| low four | 1 start of a new line; 2 straight line to here; 9 control point of a curve; 3 end of the curve; 8 single point |

Without the bit, x or y stays as it was in the point before. Each x or y starts with a byte that says which of the eight bytes of the number have changed since the last x or y: `80` for the first and `01` for the last. Only those bytes follow. These numbers have the high byte first. A weight has it first too. When the points end there is a 0.

A curve is a part of an ellipse, circle, parabola or hyperbola: a rational Bézier curve with three points. The weights of both ends are 1. The control point is stored as x and y multiplied by its weight, so a half circle has the weight 0. A quarter circle has 0.707. With no weight, it is 1. A closed shape leaves out one end: if no end follows the last control point, the curve ends where its line started, and if a line begins with a control point, it starts at its last point.

## Open questions and notes

- TrID's description was made from 255 files.
- Not known: most of the head, some bits of the styles, and point kinds 4 to 7, which are drawn as straight lines in the test pictures.
- Dimensions weren't in the samples.
- The two kinds of file from after 1984 were not told apart.

## Sources

- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Medusa 2D CAD drawing (generic))
- <https://www.digitalengineering247.com/article/medusa4-personal-version-5-1-2-released>
- Date: <https://en.wikipedia.org/wiki/MEDUSA4>
