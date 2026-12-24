---
id: megacad-drawing
name: "MegaCAD drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["prt", "pr"]
mime_types: []
platforms: ["DOS and Windows"]
developers: ["Megatech Software"]
first_released: "~1992"
date_basis: "date of the oldest files found"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["megaCADProject"]
opened_by: "nothing found"
status: researched
needs: ["date", "specification"]
---

# MegaCAD drawing

Drawings from MegaCAD, a CAD program by Megatech Software, a company founded in Berlin in 1985. It is mostly used for mechanical engineering and building.

## How to recognise it

The file starts with the text `MegaCad` and two digits, then a 0: `MegaCad09`, `MegaCad10`, `MegaCad11` or `MegaCad12`. The extension is usually `.prt`, which many other CAD programs use too.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 09 | in files from December 1992 on | | the files |
| 10 | in files from 1994 on | layout as 09 | the files |
| 11 | in files from 1995 on | texts and dimensions name their font | the files |
| 12 | in files from 1997 on | numbers of 8 bytes instead of 4 | the files |

The digits are the version of the file and not of the program.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| MegaCAD | the original program |

## Documentation

None found for the file format.

- [Megatech Software](https://en.megacad.de/en/company/megatech-software-gmbh.html): the company about itself

## Samples

- 162 files on [DiscMaster](https://discmaster.textfiles.com/search?format=megaCADProject), dated 1992 to 2001

## Original software

- [megacad.de](https://www.megacad.de/): the current program
- Trial and full versions are on some of the magazine discs that hold the samples

## Related formats

None recorded yet.

## Technical specification

No description of the bytes was found. This was worked out from 56 files; the program was neither run nor taken apart. In 55 of them the 130,858 records fill the file to its last byte. The other one looks damaged. 55 drawings were drawn and look right, among them engines, houses, a city map and an aeroplane.

Numbers have the low byte first. x points right and y up. A coordinate is a 4-byte float, or an 8-byte float in version 12. Angles are in radians, anticlockwise. Letters are in code page 850, or in the Polish Mazovia code page in Polish files.

### Start of the file

| Offset | Meaning |
|---|---|
| 0 | `MegaCad` and the version |
| 10 | u16 432, the length of the settings |
| 12 | settings. They start with the style for new objects of each kind, 4 bytes each |
| 444 | u16 length, then the names of the layers |
| next | u16 length, then the names of the groups |
| next, only in version 12 | u16 length, probably four views, then 4 bytes |

A list of names has a byte with the number of the layer, then its name and a 0. Layers without a name are not in it.

### Records

The rest of the file is one record after another.

| Offset | Meaning |
|---|---|
| 0 | u16 type. 32 is added if the object is part of a group |
| 2 | u8 line type, and a second value in the high four bits |
| 3 | u8 colour in the low four bits, and probably the pen in the high four |
| 4 | u8 layer |
| 5 | u8 group number |

A group starts with a record of type 48 (16 + 32). The records after it that have the 32 belong to it.

In versions 9 to 11 the data starts at 6. In version 12 there are 2 more bytes first, except in types 13 and 21.

| Type | Object | Data |
|---|---|---|
| 1 | text | below |
| 2 | point | x, y |
| 3 | line | x, y, x, y |
| 4 | circle | x, y, radius |
| 5 | arc | x, y, radius, start and end angle |
| 6, 7, 8 | dimension along x, along y, along the line | below |
| 9, 10, 11, 12 | dimension of an angle, diameter, radius; text with a pointer | the same size as 6 |
| 13 | curve | u16 number of points; x, y of each |
| 14 | hatching, finished lines | distance, angle, u16, u16 number of rows. Each row: u16, u16 number of lines, x, y, x, y of each |
| 15 | text of several lines | as 1, with a 0 between the lines |
| 16 | group | below |
| 18 | hatching, its outline | below. A record of type 21 with the lines follows |
| 19 | ellipse | x, y, two radii, angle |
| 20 | part of an ellipse | as 19, then start and end angle |
| 21 | finished lines | u16 number; x, y, x, y of each |
| 22 | outline or line of several pieces | u16 number of points; then as in 18 |

**Text** has 12 floats: x, y; a vector along the text; a vector up; two angles, the second π/2 for upright letters; width and height of a letter; the space between; and one more. Then u16 font, u16 length with the 0, and the text. In version 11 there are 38 bytes before the floats, which start with the name of the font file. In version 12 the font's name comes after the numbers, the length is at 144 and the text at 146.

**Dimension:** x, y of the two measured points, then of the two ends of the dimension line. Then 4 floats (6 in version 11) with sizes, one of them the length of the arrows, and the text as in type 1, but with 4 bytes before its length. It holds the number, the upper tolerance, the lower tolerance and one more text, each with a 0. So `105`, `H7` or `112`, `±0.1`. The number is stored as text.

**Group:** scale, angle, x, y, more values, then u16 length at 102 (192 in version 12) and texts. The first is the name of the symbol's file. The others are a name and a value with a `:` between, for lists of parts: name, type, catalogue number, material, price, maker, weight, remarks.

**Outline:** the record of type 18 has 8 floats first: a box, a point, the distance of the lines and their angle. Then 8 bytes of text such as `TYP12` for the pattern, and u16 number of points at 46. Each point has a float, then x, y. `FF FF FF FF` in place of the float starts a new outline. 0 is a straight line from the point before. Any other value is an arc, and the value is its height above the straight line, positive when it runs anticlockwise.

## Open questions and notes

- Not known: most settings, the high four bits of the line type and the views in version 12.
- The points of types 9 to 12 were not worked out in detail.
- Versions before 9 and after 12 were not seen.
- `.prt` files of the 3D program were not seen. The 3D pictures in the samples are flat lines.

## Sources

- <https://en.megacad.de/en/company/megatech-software-gmbh.html>
- Date and versions: the dates of the files on DiscMaster
