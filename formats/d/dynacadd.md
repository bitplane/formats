---
id: dynacadd
name: "DynaCADD"
also_known_as: ["DynaCADD part", "DEF"]
kinds: ["vector", "3D model or scene"]
extensions: ["dpt", "prt", "fig", "dwg", "def", "fnt"]
mime_types: []
platforms: ["Atari ST", "Amiga", "DOS"]
developers: ["Ditek International"]
first_released: "~1989"
date_basis: "estimate, with a sourced limit of <=1989"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["dynaCADDPart", "dynaCADDVectorFont"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# DynaCADD

The drawing files, called parts, of DynaCADD, a 2D and 3D CAD program by Ditek International for the Atari ST and TT, the Amiga and DOS. The program also has a text format for exchanging drawings, DEF, which its manual describes in full.

## How to recognise it

| Kind | Extension | How it starts |
|---|---|---|
| Part, sheet, figure | `.prt`, `.dpt`, `.fig` | `DYNACADD` and a version: `DYNACADD2.0` from the Atari, `DYNACADD200` from the Amiga |
| Settings of a sheet | `.dwg` | nothing to go by. Version 2 on the Atari has 21,262 bytes that start with `00 C8`, or 21,166 without the colours. The Amiga has 19,704 or 19,608 |
| Font | `.fnt` | `DYNAVECTFNT` and a zero byte |
| DEF | `.def` | the text `*** DynaCADD Exchange File`, then the version |

TrID also knows drawings by the names `DynaCADD Drawing` (`.dwg`, versions 1.8 and 2.0), which are not AutoCAD files, and a newer kind for Windows (`.prw`).

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 1.5 | numbers take 10 bytes | samples |
| 2.0 | numbers take 8 bytes | samples |

DEF is at version 3.0 in the manual of 1992.

## What opens it

| Program | What it does |
|---|---|
| DynaCADD (Atari, Amiga, DOS; closed) | the original program. Imports and exports DXF and DEF ([manual](https://archive.org/details/DynaCADD_1992_Ditek_International), appendix A) |

| [oldcad](https://github.com/bitplane/oldcad) | reads and writes version 2 of all of these but the fonts |

Programs run for this page: 2.04.06 for the Atari ST, which opened DEF files made from this description. Its native files and those of the Amiga version were compared.

## Documentation

- [DynaCADD manual](https://archive.org/details/DynaCADD_1992_Ditek_International) (1992), archive.org. Appendix A has the whole of DEF 3.0 and says what happens to each kind of object in DXF. It does not describe parts or fonts

## Samples

- Parts: 54 files on [DiscMaster](https://discmaster.textfiles.com/search?format=dynaCADDPart)
- Fonts: 48 files on [DiscMaster](https://discmaster.textfiles.com/search?format=dynaCADDVectorFont), dated 1989 to 1995

## Original software

- Demo of version 2.04 for the Amiga, on Fred Fish's library disks 603 to 605. It does everything but save and export ([catalogue entry](https://discmaster.textfiles.com/view/12730/GoldFishApril1994_CD1.img/bbs/d6xx/d604/dynacadd.lha.pi)). Version 1.84 is on disks 434 and 435

- Parts and DEF files that were made for testing, from both the Atari and the Amiga, are with [oldcad](https://github.com/bitplane/oldcad/tree/master/tests/data)

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md): a way in and out

## Technical specification

### DEF 3.0

From the [manual](https://archive.org/details/DynaCADD_1992_Ditek_International). A text file with one value on each line. It starts with a header: version (300), scale, units, page size, line scale and origin. Tables follow for layers, line styles, planes, views, saved windows and colours, and then the objects.

`Layer`, `Color`, `Weight` and `Style` set the values for the objects after them. `Group` and `Groupend` put objects into a group; groups cannot be inside each other. Every object is its name, its numbers and `End`. Angles are in degrees, counted anticlockwise from the right.

| Object | In 2D | In 3D |
|---|---|---|
| point, line, circle, arc, ellipse, part of an ellipse | yes | yes |
| text: size, slant, turn, spacing, font name | yes | yes |
| B-spline, up to 49 points | yes | yes |
| Bézier curve, up to 12 points | yes | yes |
| filled area with 4 corners | `2D_Solid` | `3D_Face` |

Flat objects in 3D also have the angles of the plane they lie in.

| What | Limit |
|---|---|
| Layers | 256, numbered from 0; names up to 17 characters |
| Colours | 1 to 15; 16 in the table, with 0 to 1000 for red, green and blue |
| Line styles, weights | 0 to 63, 0 to 2 |
| Planes, views, saved windows | 16, 4, 16 |
| Characters in a text | 800 |

These were seen in the Atari program, and aren't in the manual:

- A file has to set `Color`, as an object without one gets the colour of the paper.
- Places are measured from the sheet's origin. What a window shows is moved by its origin and by its scroll, and the program adds the sheet's origin to both of those, so a model in a window is moved by that twice.
- It shows every layer after an import, also those that are off in the file.
- Letters past 127 are in the character set of the computer, with `%%c` for ø, `%%d` for ° and `%%p` for ±, and `%%` and three digits for any code. Lines end in CR LF on the Atari and in LF on the Amiga.
- An export has the groups after everything else, and lists only the views that are on.

There is nothing for dimensions, hatching or symbols. The manual says that hatching is stored as a group of lines.

### Parts

A part is a `.prt` file with what's in space, and a folder of the same name with its sheets. Each sheet is a `.dpt` with its flat objects and a `.dwg` with its settings. A figure (`.fig`) has the same layout as those two.

Numbers have the high byte first. A float has 8 bytes in version 2, and in version 1.5 it has 10, the 80-bit kind: sign and exponent in 2 bytes, then 8 bytes with the leading 1 written out. Lengths are in inches, whatever the unit of the drawing is, and angles in radians. Flat objects are measured from the corner of the sheet, before the drawing's scale.

The records begin at 35 in version 2 on the Atari, at 36 on the Amiga and at 42 in version 1.5. They follow each other without gaps, at odd addresses too, until a kind of `FFFF`.

| In a record | Size | Contents |
|---|---|---|
| kind | 2 | see below |
| count | 2 | only in texts and free curves: the characters with a zero at the end, or the pairs of numbers |
| links | 8 | only on the Atari: two addresses from the memory of the program |
| properties | 12 | see the next table |
| numbers | | by kind |

| Property | Meaning |
|---|---|
| 0 | the kind again, modulo 256 |
| 1 | layer |
| 2 | colour, 0 to 15, where 0 is the paper |
| 3 | line style, 0 to 63 |
| 4 | weight, 0 to 2, for lines of 1 to 3 dots |
| 5 | 80, and 40 more if the object is hidden |
| 6 | a bit for each view that it's left out of |
| 7 | 1 in 2D. In 3D, bits 1 to 4 for the views where it's inside the window |
| 8 to 11 | on the Atari two junk bytes and then a u16 with the number of the group, or 0. On the Amiga the group comes first |

| Kind | Object | Floats |
|---|---|---|
| 1 | point | 2 |
| 2 | line | 4: both ends |
| 3, 4 | circle, arc | 7: centre, two radii, turn, start and end angle |
| 6, 7 | ellipse, part of an ellipse | the same |
| 8 | text | see below |
| 9, 10 | B-spline, Bézier curve | the count again as u16, then that many pairs. The last pair is the length of the lines between the points, and 0 |
| 11 | filled area | 8: four corners, where a triangle has the last one twice |
| 101 | 3D point | 3, then 2 for each of four views |
| 102 | 3D line | 6, then 4 for each view |
| 103, 104, 106, 107 | 3D circle, arc, ellipse, part of an ellipse | 11: centre, two radii, turn, start and end angle, three angles of its plane. Then 7 for each view |
| 108 | 3D text | see below |
| 109, 110 | 3D B-spline, Bézier curve | the count again, three for each point, then the pairs of a 2D one for each view |
| 111 | face | 12: four corners |

**Four views.** The numbers for each view are the object as it was last seen there. A reader doesn't need them.

**Planes.** The three angles are about z, x and y, in that order. With counterclockwise rotations Rx, Ry and Rz, a point on a plane goes to `Ry(y) Rz(z) Rx(-x) p`, and a view shows a point of the model at `Rx(x) Rz(-z) Ry(-y) p`. These were checked against the numbers that the program keeps for each view.

**Curves.** A Bézier curve is one curve of whatever degree its number of points gives. A B-spline is the uniform cubic one over its points P0 to Pn, with 2P0 - P1 in front and Pn twice more behind: that fits the drawn curves to 0.006 mm.

A **text** has 6 floats: place, width and height of a letter, slant, turn. Then, on the Atari:

| Size | Contents |
|---|---|
| u16 | spacing: 0 the same for each letter, 1 proportional, 2 kerned |
| float | extra space. It counts twice between two letters |
| u16 | 0 |
| 10 | name of the font, such as `LEROY_R` |
| 8 floats | corners of a box round it, from the first line of the first letter to the last line of the last one |
| u16 | the count again |
| count | the characters and a zero |
| count | junk |

On the Amiga the box comes before the spacing and the font, and there's one more byte at the end. A 3D text starts with 3 floats for its place and 3 for its plane, and its box has 12 floats, with another for each view.

With equal spacing, letters are 1.4436 widths apart. Each letter of `LEROY_R` is in the middle of that.

**Dimensions** are a group of lines, two filled areas for the arrows and a text, or the same without a group. Hatching is a group of lines. An inserted figure is a group too.

### Settings of a sheet

The `.dwg` has a fixed size. Places here are for version 2 on the Atari; on the Amiga everything after a point is some bytes earlier. Lengths are floats in inches.

| Place | Amiga | Contents |
|---|---|---|
| 38 | same | u16 for each of four windows: the number of its plane |
| 46 | same | 6 floats for each window: its two corners, and where the model's origin is on the sheet |
| 238 | same | zoom of each window |
| 270 | same | 3 angles for each window |
| 366 | same | scale of each window |
| 398 | same | 2 floats for each: how far it's scrolled, with the sheet's origin added |
| 462 | same | whether each window is on, as u16. One byte on the Amiga |
| 470 | -4 | names of 16 planes, 9 bytes each |
| 624 | -4 | 3 angles for each plane |
| 1032 | -4 | 3 floats for each: how far it's moved |
| 1440 | -4 | names of 16 saved pictures, 9 bytes each |
| 1584 | -4 | 4 floats for each, the corners of a box |
| 2096 | -4 | origin of the sheet |
| 2220 | -20 | u16 unit, as in DEF |
| 2222 | -20 | width and height of the sheet |
| 2238 | -20 | scale of the drawing |
| 2246 | -20 | what the screen shows, as the corners of a box on paper |
| 2278 | -20 | the last 10 of those, without the scale: 10 left sides, 10 bottoms, 10 rights, 10 tops |
| 2602 | -24 | how many units there are in an inch |
| 2746 | -38 | u16 active layer |
| 2844 | -54 | scale of line styles |
| 2852 | -54 | 64 line styles of 170 bytes: name (32), u16 number of runs, u16 number of dots, lengths of runs from 34, on or off for each from 98, scale at 162 |
| 13732 | -54 | names of 256 layers, 18 bytes each |
| 18340 | -54 | for each layer, whether it's locked |
| 18596 | -54 | whether it shows |
| 18852 | -54 | its colour, then 256 styles and 256 weights |
| 19622 | -54 | colours: three u16 up to 1000 for each of 16. On the Amiga one u16 `0RGB` for each. Older files end before these |

The dots of a line style are one inch long on paper, times the style's scale and the scale of all styles. The program stretches them so that a whole number fits a line or circle, and a line that's shorter than one is solid. B-splines and Bézier curves are always solid.

## Open questions and notes

- Two bytes in a text that are always 0, and some of the settings in a `.dwg`
- Version 1.5 of the `.dwg` was not looked at
- Many of the parts are dated 19 November 1985, which looks like an unset clock

## Sources

- Date limit: fonts from December 1989 on [DiscMaster](https://discmaster.textfiles.com/search?format=dynaCADDVectorFont)
- [DynaCADD manual](https://archive.org/details/DynaCADD_1992_Ditek_International)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `DynaCADD Drawing`, `Part`, `vector Font`
