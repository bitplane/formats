---
id: jw-cad-drawing
name: "JW_CAD drawing (DOS)"
also_known_as: ["JWC"]
kinds: ["vector"]
extensions: ["jwc", "jwk"]
mime_types: []
platforms: ["DOS", "NEC PC-98"]
developers: ["JW_CAD's authors"]
first_released: "~1993"
date_basis: "date of the oldest files found"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["jwcadData"]
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# JW_CAD drawing (DOS)

Drawings from JW_CAD for DOS, a free 2D drawing program from Japan that was much used by architects there. The Windows version, Jw_cad, has a format of its own, JWW.

## How to recognise it

The file starts with the text `jw_cad(c)data`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| no `m` at byte 24 | oldest files, from 1993 | the first settings line has no width in dots; it is 518 | the files |
| `f` at byte 22 | in files from the same years | the scales are 4-byte floats and not whole numbers, so all that follows is 32 bytes later | the files |

The DOS program ended with version 2.22H in January 1999 ([a Japanese wiki](https://pedia.3rd-in.co.jp/wiki/Jw%20cad)).

## What opens it

| Program | What it does |
|---|---|
| Jw_cad for Windows (free, closed) | reads and writes JWC, [by a review of 2000](https://forest.watch.impress.co.jp/article/2000/11/28/jw_win.html) |

No open reader was found.

## Documentation

[The same wiki](https://pedia.3rd-in.co.jp/wiki/Jw%20cad) says that the format was published. The description itself was not found.

## Samples

- 13 drawings come with version 2.22B of the program
- at least 200 files on [DiscMaster](https://discmaster.textfiles.com/search?format=jwcadData), most dated 1993 to 1997

## Original software

- JW_CAD for DOS came free with many books and discs in Japan. Copies are on some of the discs that DiscMaster lists.
- [Jw_cad for Windows](https://www.jwcad.net/) is still free and still being developed

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md), which the program reads and writes
- JWW, the format of the Windows version, has no page yet

## Technical specification

This was worked out from 14 found files, the 13 drawings that come with the program, and 18 that were drawn in version 2.22B for this page, with known contents. In all 45 the parts add up to the exact size of the file. For 15 of the 18 the program also wrote a DXF, and all 511 lines, 27 round arcs and circles, 78 texts and 14 points agree with it. Three ellipses weren't compared, because the DXF has them only as short lines.

Numbers have the low byte first. Coordinates are 4-byte floats, x to the right and y up, from the lower left corner of the sheet. Texts are in Shift-JIS.

### Units

**Coordinates aren't millimetres.** They count dots of the program's drawing area, with the whole width of the sheet across it:

millimetres on paper = value × width of the sheet / width in dots

The width in dots is field 30 of the first settings line, counted from 0. It is 518 in a drawing saved at 640 × 480 and 678 in one saved at 800 × 600, which is the screen without the menu. The oldest files don't have the field, and 518 fits them. The sheet is field 11:

| Field 11 | Sheet | Width in mm | One unit at 518 dots, in mm |
|---|---|---|---|
| 0 | A0 | 1189 | 2.2954 |
| 1 | A1 | 841 | 1.6236 |
| 2 | A2 | 594 | 1.1467 |
| 3 | A3 | 420 | 0.8108 |
| 4 | A4 | 297 | 0.5734 |

Larger sheets have codes from 20 to 1000 and weren't seen.

Positions and radii are in paper size. For the real size, multiply by the scale of the object's group. One sheet can have several scales side by side, such as a plan at 1:100 and its details at 1:10. When the scale of a group is changed, the program works out all of its positions again, so that the real sizes stay.

### Head

| Offset | Meaning |
|---|---|
| 0 | `jw_cad(c)data`, filled up with dots |
| 22 | `f` if the scales are floats |
| 24 | `m` if the first settings line has the width in dots |
| 40 | five lines of notes, 32 bytes each |
| 200, 400, 600 | three lines of settings as text with commas, 200 bytes each, ended by byte 10 |
| 1731 | 11 u16 widths of a letter, in tenths of a millimetre: the free size, then sizes 1 to 10 |
| 1753 | 11 u16 heights, in the same way |
| 1775 | 11 u16 gaps between letters, in the same way |
| 1797 | scale of each of the 16 groups of layers, as u16 or 4-byte float; 50 means 1:50 |

Fields of the first settings line, counted from 0:

| Field | Meaning |
|---|---|
| 0 to 3 | numbers of lines, arcs, texts and points |
| 9 | scale of the current group |
| 10 | current group × 16 + current layer |
| 11 | sheet, see above |
| 12, 13 | current pen and line type |
| 26, 27 | distance of the grid points in mm |
| 30 | width of the sheet in dots, see above |

The third line starts with two addresses of the program's memory, such as `59C7:0000,59C7:00BF`; the distance between them is the size of the strings. Fields 17 and 18, counted from 0, are the latitude and the height of the sun above the equator in degrees, for the shadows. They are 36 and -23.45, midwinter, in 34 of the files, and 11 old ones don't have them. In a drawing set to the equinox the second is 0. The text size that is numbered 0 is the free one.

The offsets from here on are 32 higher in files with `f`.

| Offset | Meaning |
|---|---|
| 1829 | states: two tables of 272 bytes, 1 for yes and 0 for no. Each has 16 bytes for the groups and then 16 for the layers of each group |
| 2373 | one byte for each group, with the group in the high four bits and its current layer in the low four |
| 2389 | the objects |

The first table of states says whether something can be edited, and the second whether it is shown. So 1 and 1 is normal, 0 and 1 is only for looking at, and 0 and 0 is hidden.

| Part | Size of one |
|---|---|
| lines | 22 |
| arcs | 32 |
| texts | 24 |
| strings | |
| points | 12 |
| names of the layers | 256 of 8 bytes |
| names of the groups | 16 of 16 bytes |

### Objects

Line: x, y of both ends; at 16 line type, pen, layer; at 19 a leftover; at 20 two bytes of marks.

Arc: centre and radius; at 12 u16 height as a part of the width, in 1/10,000, cut and not rounded; at 14, 18 and 22 start, end and tilt as i32 in 1/65,536 of a degree; at 26 line type, pen, layer; at 29 a leftover; at 30 marks; at 31 a leftover. It runs anticlockwise. If start and end are the same it is a full circle or ellipse.

Text: x, y of the start and the end of its base line; at 16 u16 offset of the string; at 18 a leftover memory address; at 20 the number of its size, 1 to 10; at 21 layer; at 22 two bytes of marks. A string is ended by 0. The base line is as long as the letters. A Japanese letter takes the width of the size and a whole gap after it, and a letter of one byte takes half of both; the gap after the last letter is left out. This fits 1,710 of 1,717 texts. `^u` and `^d` before a letter make it small, and raise or lower it, and take no room themselves. In vertical writing the base line runs straight down, and the DXF has an angle of 270 degrees.

Point: x, y; layer, pen, marks, a leftover.

Line types 1 to 8 are the ones in the menu, 9 is a helper line that isn't printed, and 11 to 18 are extra ones. The pens are 1 cyan, 2 white, 3 green, 4 yellow, 5 magenta and 6 blue on the screen.

A layer byte has the group, 0 to 15, in the high four bits and the layer in it in the low four. So a drawing has 16 groups of 16 layers. Each group has a name and a scale of its own.

### Marks

There are no symbols, dimensions, curves, hatches or fills as objects. They are lines, arcs, points and texts, and a mark says what they were made as. Nothing says which pieces belong together, and symbols keep no name or place.

| Mark | Line | Arc | Point | Text |
|---|---|---|---|---|
| hatch | 20 in the first byte | 20 | 20 | |
| symbol | 08 in the second | 10 | 10 | 08 in the second |
| dimension | 20 in the second | 40 | 40 | 40 in the second |
| door or window | 80 in the second | 80 | 80 | 20 in the second |
| curve: first, middle, last piece | 40, 80, C0 in the first | | | |
| height for shadows | | | | 80 in the first |
| height for the 2.5D view | | | | 80 in the second |
| north | | | | 40 in the first |
| vertical writing | | | | 20 in the first |
| number of a dimension | | | | 10 in the first |

The values are bits in hexadecimal. A piece of a curve begins where the piece before it ends. Marks can be missing: in the found files and the program's own samples, 30 of 31 numbers written like `3,700` have none.

### Meaning in texts and names

Heights and fills are in the drawing only as texts and names that the program understands:

| Where | Example | Meaning |
|---|---|---|
| text marked as a height for shadows, at the end of a line | `9.000` | height in metres. Two numbers can stand there too |
| text marked as a height for 2.5D, at the end of a line or the middle of a circle | `6,0` | top and bottom in metres |
| the same at 0,0 of the sheet | `4` | lifts its whole group by 4 m |
| name of a layer | `#lv3.0` | lifts the layer by 3 m |
| name of a layer | `#p2`, `#h110310` | closed outlines on it are filled or hatched, only in the plot and only if the program was started with `-L` |

The drawing on the screen shows the outlines of such a layer empty, so a reader should warn about it.

### Figures, `.jwk`

The program's files for symbols start with `jw_cad(c)sym`. At 200 is a settings line that starts with the numbers of lines, arcs, points and texts and ends with the scale at which the figure was drawn. The objects begin at 400, with the same layout as in a drawing. **Here positions are real millimetres**, from the base point of the figure. One file was read. The order of points and texts is a guess.

### The program's DXF

The DXF has real sizes, but by the scale of group 0 for everything. Objects of groups with another scale come out in the wrong size, so read the drawing itself.

## Open questions and notes

- The unit was also checked without the program's help. In 10 of the found and supplied files, numbers on dimension lines agree with the length of the line, on A2, A3 and A4 and in files without field 30. On A1 the lengths of the texts agree with their sizes. A0 wasn't seen
- When scales are saved as floats. They have to be for 1:2.5, but some files have them with whole scales only
- Bit 10 in the first mark byte of a line, seen on shadow curves
- One file has 3 in the table of states
- What most of the settings mean
- The meaning of heights and layer names was measured in the program, as it can't be read from the drawings. A box marked `9.000` throws a shadow of 15.247 m at midwinter noon, and 9 m gives 15.25. A layer named `#lv3.0` is 24.49 mm higher in a placed isometric view at 1:100, which is 3 m. Without `-L` the plot of a drawing with filled layers has only the outlines

## Sources

- <https://pedia.3rd-in.co.jp/wiki/Jw%20cad>
- <https://forest.watch.impress.co.jp/article/2000/11/28/jw_win.html>
- <https://www.jwcad.net/>
- Date and versions: the dates of the files on DiscMaster
- Drawings made in JW_CAD 2.22B for this page, December 2026
