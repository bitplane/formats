---
id: top-draw
name: "Top Draw"
also_known_as: []
kinds: ["vector"]
extensions: ["tdr", "tds"]
mime_types: []
platforms: ["Windows"]
developers: ["Top Software"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "Top Draw"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["topDrawDrawing"]
opened_by: "closed program only"
status: researched
needs: []
---

# Top Draw

Drawings (`.tdr`) and shape libraries (`.tds`) from Top Draw, a vector drawing program for Windows 3.1. It was shareware by Top Software of Conifer, Colorado, given out from 1993 to at least 1996.

A drawing has layers, and from version 3.00 several pages. It holds lines, curves, basic shapes, text (also along a curve), bitmaps, gradients, brushes and textures.

## How to recognise it

| Kind | First bytes (hexadecimal) |
|---|---|
| `.tdr` from 3.00 on | `8E 00 54 6F 70 20 44 72 61 77 00`: a size, then `Top Draw` |
| `.tdr` before 3.00 | three texts, each a 2-byte length and that many bytes, then `67 00 0A 00 00 00`. When the texts are empty the file begins `00 00 00 00 00 00 67 00 0A 00 00 00` |
| `.tds` from 3.00 on | `28 00 03 00 00 00` |
| `.tds` before 3.00 | `28 00 01 00 01 00` |

The older `.tdr` also holds `TopDraw 1.0`, `TopDraw 1.1` or `TopDraw 2.0`, after its tables of styles.

TrID knows all but the older `.tdr`.

Names other tools give it: `Top Draw Drawing`.

## Versions and variants

| Program | Files in the download dated | What it saves |
|---|---|---|
| 1.0 | October 1993 | the older kind, marked `TopDraw 1.0` |
| 1.0a | November 1993 | its samples are marked `TopDraw 1.0` |
| 1.0b | February 1994 | its samples are marked `TopDraw 1.0` |
| 2.0 | June 1994 | its samples are marked `TopDraw 1.1` |
| 2.01 | August 1994 to February 1995 | the older kind, marked `TopDraw 2.0` |
| 3.00 | February 1996 | its samples are the newer kind, version number 300 |
| 3.10 | May 1996 | the newer kind, version number 300 |

- **Drawing** (`.tdr`): the older kind keeps all styles in tables, and objects point to them. In the newer kind each object carries its own style.
- **Shape library** (`.tds`): a list of named shapes, for drawing, for pens and for arrows. It uses the same objects as a drawing, and has an older and a newer kind too.

## What opens it

| Program | What it does |
|---|---|
| Top Draw (closed, Windows 3.1) | the original program. 3.10 also exports WMF, BMP and PCX |
| dexvert | identifies only |

The program was run in Wine 11 on Linux: 1.0, 2.01 and 3.10 start, draw and save there. The evaluation versions do not open everything: 3.10 refuses files from before 3.00, and 2.01 refuses those marked `TopDraw 1.0`, saying that the registered version is needed. 2.01 opens those marked `TopDraw 1.1`. Use the version that a file belongs to.

## Documentation

None from the makers was found that describes the files. The layout below was worked out for this page.

## Samples

- Drawings and libraries come with every version of the program, linked below. The files with names ending in `_` are packed with Microsoft's `COMPRESS`.
- [dexvert samples: topDrawDrawing](https://sembiance.com/fileFormatSamples/image/topDrawDrawing/): 3 drawings of the newer kind, all from the program
- [dexvert samples: topDrawShapes](https://sembiance.com/fileFormatSamples/archive/topDrawShapes/): 3 libraries of the older kind, all from the program
- 5 on DiscMaster, by the count of the ArchiveTeam wiki

## Original software

All are evaluation versions.

- [1.0](http://cd.textfiles.com/goldmedal/volume1/WINDOWS/WIN31/TOPDRAW.ARJ)
- [1.0a](http://cd.textfiles.com/cream/cream03/screen/topdraw1.zip)
- 1.0b: [part 1](http://cd.textfiles.com/somuch/smsharew4/WINMM/TOPDR10A.ZIP), [part 2](http://cd.textfiles.com/somuch/smsharew4/WINMM/TOPDR10B.ZIP), [part 3](http://cd.textfiles.com/somuch/smsharew4/WINMM/TOPDR10C.ZIP)
- 2.0: [part 1](http://cd.textfiles.com/cica/cica9502/disk1/DISC1/DESKTOP/TOPDR20A.ZIP), [part 2](http://cd.textfiles.com/cica/cica9502/disk1/DISC1/DESKTOP/TOPDR20B.ZIP), or [in one file](https://archive.org/details/TOPDR_zip)
- [2.01](http://cd.textfiles.com/nightowl/nopv16/001A/TOPDR21.ZIP)
- [3.00](https://files.mpoli.fi/software/WIN32/GRAPHICS/TOPDR30.ZIP)
- [3.10](https://www.sac.sk/download/graph/topdr31.zip)

## Related formats

None known. Bitmaps are stored inside as whole BMP files, and linked or embedded objects in the format of OLE 1.

## Technical specification

Worked out from files saved by the program, and from its code. **Test** below means that one thing was changed in the program and the saved files were compared, or that the program's own picture shows it. **Code** means that it was only read in the program's code or seen in the files.

- 188 files were made for this, each with one change: 160 with 3.10, 25 with 2.01 and 3 with 1.0.
- A reader made from this layout reads them all to the last byte. It does the same with the 31 different drawings and libraries that come with the seven versions. A second reader, written only from this page, also read them to the last byte.
- It also draws them. All 8 different drawings of the newer kind were compared with the BMP files that 3.10 exports, and so were 31 of the test files. Of the older kind, 6 drawings were compared by eye with the screen of 2.01 and 3 with that of 1.0. Shapes, colours, gradients, tiles, dashes, arrows and text sit in the same places. What differs is smoothing, letters in fonts that were missing, and random textures.

Numbers are little-endian. `u16` and `u32` are unsigned and `i16` signed; `f32` is a float. Colours are 4 bytes: red, green, blue, 0.

**Lengths** are in units of 1/1024 inch. x goes right and **y goes down**, and 0, 0 is the middle of the page. **Angles** are signed whole degrees, clockwise. Objects, and layers, are stored from back to front. All of this is from tests.

A **text** is a `u16` length and that many bytes. The length counts the 0 at the end; 0 means no text.

A **table** is a `u16` item size, a `u16` number of items, two more `u16`, then the items.

### Drawing, from 3.00 on

| Part | Contents |
|---|---|
| Header | 142 bytes, below |
| 3 texts | title, author, comments (test) |
| 2 rulers | each a `u32` 88 and 88 bytes: name of the unit and its marks |
| Object header | of type `8A` |
| `u16` | number of pages (test) |
| Pages | |

| Byte | Kind | Header field | Known from |
|---|---|---|---|
| `00` | `u16` | 142, size of the header | code |
| `02` | 9 bytes | `Top Draw` and a 0 | all files |
| `0E` | `u16` | version: 300, also in files from 3.10 | code |
| `14` | `u16` | 1024, units in an inch | test |
| `16` | `u16` | 1 if landscape | test |
| `1C`, `20` | `f32` | page width and height in inches, already swapped for landscape | test |
| `2C` | `u16` | 1 if the horizontal ruler counts the other way | test |
| `2E` | `u16` | probably the same for the vertical ruler | guess |
| `30`, `32` | `i16` | where the rulers begin, x and y. Here y goes up | test |
| `3A` | `u16` | 1 if the grid goes out to the rulers | test |
| `3E` | `u16` | 3 if things snap to the grid, 0 if not | test |
| `46` | `u32` | page colour | code |
| `56` | `u16` | 300, probably dots per inch for new bitmaps | guess |
| `5A` | text | name of the ruler's unit | seen |

Bytes `0C`, `0D`, `10`, `11` and `5F` to `79` can hold leftovers from memory, which change from one save to the next. Ignore them. The rest was always the same or is not understood.

**A page** is:

| Kind | Meaning |
|---|---|
| `u8` | which layers can be edited: 1 also those behind, 2 all (test) |
| `u8` | 2 if the two lists follow |
| `u16` | 1 |
| object header | of type `81` |
| `u16`, objects | the layers |
| 2 lists | each a `u16` count and that many `u16`; empty in all files |

### Objects, from 3.00 on

Every object begins with this header:

| Kind | Meaning |
|---|---|
| `u16` | 12 |
| `u32` | type |
| `u32` | flags |
| `i16`, `i16` | x and y of the middle |
| `u32` | number of properties |
| | for each: a `u32` tag and its value |

| Flag | Meaning (all from tests) |
|---|---|
| `1` | locked |
| `2` | hidden |
| `10` | on a layer: hidden |
| `20` | on a layer: locked |
| `40` | on a layer: not printed. On an ellipse of type `04`: only a part of it |
| `20000` | on a bitmap: linked, only the file name is stored |

The other flags seen, `04`, `08` and `80`, do not change the picture.

| Type | Object | What follows the header | Known from |
|---|---|---|---|
| `01` | polyline | a table of points | test |
| `02` | curve | a table of nodes | test |
| `04` | ellipse, arc, pie | nodes, two matrices, four corners | test |
| `06` | shape of a library | `u16` 38, name in 32 bytes, 2 × `u16`, `u16` 1 if an object follows, the object | test |
| `08` | bitmap | see below | test |
| `09` | OLE object | see below | code |
| `0A` | rectangle | see below | test |
| `0B` | ellipse | see below | test |
| `41` | note | a table of points | test |
| `80` | outline of a letter | `u16` count, objects | seen |
| `81` | page | `u16` count, objects | seen |
| `82` | list | `u16` count, objects. Found in the library `ASSORTED` | seen |
| `84` | layer | `u16` count, objects | test |
| `85` | group | `u16` count, objects | test |
| `86` | merged group: one shape, where areas that overlap twice are holes (even-odd) | `u16` count, objects | test |
| `89` | shape library | see below | test |
| `8A` | drawing | nothing | seen |

A type with the bit `80` set is a list of other objects.

**Points** are `i16` x and y. The last word of a table's header is `0100` when the line is closed (test). The rectangles that the program's own tool draws are closed polylines of 4 points.

**Nodes** take 24 bytes:

| Kind | Meaning |
|---|---|
| `u16` | 1: the handles are in line; 2: they are equally long (test). `08` and `20` come from selecting |
| `u16` | leftover |
| `i16` × 2 | the node |
| `i16` × 2 | the handle before it |
| `i16` × 2 | the handle after it |
| `i16` × 4 | box around the part up to the next node. In the last node of an open curve it is leftover |

The curve between two nodes is a cubic Bézier curve. A straight part has both handles on their nodes.

**Type `04`** has its curve ready as nodes, so a reader can draw it like type `02`. After the nodes come two matrices of 9 `f32`, from a frame of ±1000 to the page and back, and 4 points: the corners of the frame.

**Types `0A` and `0B`:** `u16` 100, `u16` form, then 4 points of `i16`: p1, p2, and the top left and bottom right corners.

| Type | Form | Shape |
|---|---|---|
| `0A` | 1 | rectangle |
| `0A` | 2 | rounded rectangle. p1 is the inner corner of the rounding at the top left |
| `0B` | 1 | whole ellipse |
| `0B` | 2, 3, 4 | arc, pie, chord. It runs clockwise from p2 to p1 |

**Fault in the program:** when a shape of type `0A` or `0B` was rotated or slanted, 3.10 saves it upright, and it stands upright when opened again. These two types come from the shapes in a new, empty library (Shapes > File > New). None of the bundled files has them.

**Bitmaps:** `u16` flags, where 2 means a tile; box in pixels, 4 × `i16`; box on the page, 4 × `i16`. For a tile, `i16` width and height and a `u16`, how far every other row is moved, in percent of the width. Then a whole BMP file, unless the bitmap is linked. Property 220 has the file name.

**OLE objects:** `u16`, box of 4 × `i16`, 64 bytes, then the object and its picture as OLE 1 stores them. No file with one was found, so this part is untested.

### Properties

| Tag | Value | Known from |
|---|---|---|
| 200 | text: name, for example of a layer | test |
| 210 | text, not understood and not seen | code |
| 220 | text: file name of a bitmap | test |
| 300 | text object, below | test |
| 401 | `u32`, not understood and not seen | code |
| 1000 | line: `u16` flags, `i16` width. Then the pen shape, if flag `08` is set | test |
| 1100 | line colour, black if missing | test |
| 1300 | `u16` width of the pen in percent, `u16` its angle | test |
| 1400 | dashes, below | test |
| 1500 | arrow at the end, below | test |
| 1700 | arrow at the start, below | test |
| 2000 | `u32` fill: kind in bits 8 to 15, flags below | test |
| 2100 | first fill colour, white if missing | test |
| 2200 | second fill colour, black if missing | test |
| 2300 | gradient, below | test |
| 2400 | brush: a BMP file of 8×8 pixels, 1 or 4 bits | test |
| 2500 | an object of type `08`, the bitmap to fill with | test |
| 3000 | texture, below | test |

**Line flags.** `01` the pen turns with the line, `02` the width grows with the shape, `04` arrows do not grow with the line, `08` a pen shape follows. The high byte is 0, 1 or 2 for a rectangular, round or diamond pen, and 5 for none. A width of -1 means no line, and 0 the thinnest one.

**Pen and arrow shapes** are a `u16`. If it is 1, a `u16` number follows; if 0, an object of type `06`. Numbers 0 to 3 are a rectangle, an ellipse, a diamond and a bar with round ends. An object stored in this way gets the next free number: the first in the file is 4, the next is 5, and later styles use that number.

**Dashes:** `u16` 8, `u16` length, `u8` number of dashes *n* (up to 4), `u8` 100, then 4 bytes, one for each dash. A pattern has *n* dashes, each with a gap after it, and is *n* × length long. The byte for a dash is its share, and each gap has the share 100. A dash of 0 is a dot. With length 256 and one dash of 25, a dash takes 25/125 of the 256 units.

**Arrows:** `u16` number, `u16` length in percent of the height, `u16` height, `u16` 0, then the shape. The number seems to be the shape's place in the library. It is not needed to draw it.

**Fill kinds**

| Kind | Fill |
|---|---|
| `00` | none |
| `01` | one colour |
| `02` | gradient, linear |
| `03` | gradient, radial |
| `04` | gradient, conical |
| `05` | gradient, square |
| `14` | brush. Bit `20000` of the value is set when it has two colours |
| `15` | bitmap |

**Gradients:** `u16` 8, `i16` x and y of the middle in percent of the shape's size, counted from its centre, `i16` angle, `u16` number of steps, `u16` 100, then a table of 4-byte items: red, green, blue, and a place from 0 to 100.

- Linear: at angle 0 it runs from the top (0) to the bottom (100), over the full extent of the shape in that direction.
- Radial and square: 100 is the middle, and 0 is as far away as the furthest corner of the box around the shape.
- Conical: 0 is to the right at angle 0, and 100 on the opposite side. With flag 8 in the low byte of property 2000, it goes from 0 to 100 in one full turn, clockwise.

**Textures** are drawn over the fill. `u16` 36, then:

| Byte | Kind | Meaning |
|---|---|---|
| 0 | `u8` | 0 |
| 1 | `u8` | 1 pattern, 2 tiles |
| 2 | `u8` | pattern: 0 lines, 1 crossed lines, 2 rings, 3 spokes. Tiles: 0 rectangles, 1 diamonds, 2 ellipses, 3 triangles, 4 hexagons |
| 3 | `u8` | 0 |
| 4 | colour | lines, the first family of crossed lines, or the outline of tiles |
| 8 | colour | the second family of crossed lines, or the inside of tiles |
| 12 | `u16` × 2 | thickness of the two families of lines, or width and height of a tile |
| 16 | `u16` × 2 | distance between the lines of each family, measured square to them |
| 20 | `i16` × 2 | place of the origin, counted from the middle of the shape |
| 24 | `i16` × 2 | angles of the two families |
| 28 | `i16` | not 0 when placed at random |
| 30 | 6 bytes | 0 |

Tiles sit where the lines of the two families cross, and stay upright. For rings, the first distance is the one between rings. For spokes it is the angle between them in degrees. For both, the origin is in percent of the shape's size.

### Text

Property 300, for all versions:

| Kind | Meaning |
|---|---|
| `u16` | 8 |
| `u16` | version: `40` in files of 1.x, `48` in those that come with 2.0, `C0` from 3.00 on |
| `u16` | 1 text in paragraphs, 2 text on a line (test) |
| `u16` | flags |
| `u16`, `u16` | 10 before 3.00 and 300 from then on, then `3F` |
| 5 numbers | size of the style list in bytes, size of a style, number of places, and two more. They are `u16` before 3.00 and `u32` from then on |
| styles | |
| 32 bytes each | font name, one for each style in use |

The style list can be some bytes longer than places × size of a style: 8 or 32 bytes in 7 of the drawings that come with the program. Go by its size in bytes, and skip the rest.

A style is in use if it is the first, or if its link is negative.

| From 3.00 on | Before | Meaning |
|---|---|---|
| `i32` at 0 | `i16` at 0 | link, or minus the number of uses |
| `u16` at 4 | `u16` at 2 | 1 bold, 2 italic, 4 struck out, 8 underlined, `80` or `C0` own letter width (test) |
| `u16` at 6 | `u16` at 4 | size in 1/10 point (test) |
| `u16` at 8 | `u16` at 6 | letter width in 1/10 point (test) |
| `i16` at 10 | `i16` at 8 | extra space between letters in 1/10 point (test) |
| `i16` at 12 | `i16` at 10 | raised or lowered by, in 1/10 point (test) |
| `u16` at 14 | `u16` at 12 | number of the font |
| `u32` at 20 | `u32` at 16 | colour (test) |

The tests of these fields were made with 3.10. The older column was checked with the bundled drawings.

**Kind 1, paragraphs:**

| Kind | Meaning |
|---|---|
| `u16` | bits 0 and 1: at the top, middle or bottom of the box. `10`: the width fits the text (test). `04` and `20`: probably free text, and that the height fits |
| `u16` × 2 | margin at the top and bottom (test) |
| 130 bytes | only in version `40`; not needed for the picture |
| `i16` × 4 | the box |
| `u16` | number of paragraphs |
| paragraphs | |
| `i16` | angle of the whole text around the middle of the box (test). Not in version `40` |

A paragraph is 48 bytes (12 in version `40`), its box (4 × `i16`), and its characters. The first bytes are all from tests:

| Byte | Kind | Meaning |
|---|---|---|
| 0 | `u16` | bits 0 and 1: left, centred, right, justified. Bits 2 and 3: line spacing single, 1½, double |
| 2 | `i16` | indent of the first line |
| 4 | `u16` | left margin |
| 6 | `u16` | right margin |
| 8 | `u16` | space between paragraphs |
| 10 | `u16` | line spacing in percent |

Byte 12 is 512, probably the distance of the tabs.

**Kind 2, on a line:** 5 × `i16`: flags, distance from the line in percent of the text height, angle, 0, 0. Then a `u16` 0, the characters, an object of type `80` with the outline of each letter, a `u16` 100, and a table of one box (4 × `i16`) for each letter. The flags are 1 tops of the letters on the line, 2 all letters at the given angle, 4 stretched to fit (test). The outlines are not yet moved to their places. The object that has the text is the line itself.

**Characters** from 3.00 on are a table of 20-byte items:

| Byte | Kind | Meaning |
|---|---|---|
| 0 | `u16` | usually 0. With bit 4, a further record follows the table (code, not seen) |
| 2 | `u8` | the character, in the Windows code page. `B6` ends a paragraph |
| 4 | `u16` | number of its style |
| 6 | `i16` × 2 | left and top on the page, before the text is turned |
| 10 | `u16` × 3 | width, height, and height above the base line |
| 16 | 4 bytes | not understood |

In versions `40` and `48` there is a `u16` 100 and three tables instead: the characters (1 byte each), the numbers of their styles (2 bytes) and their places (14 bytes: x, y, width, height, height above the base line, 4 more bytes). For text on a line, the places come before the styles.

So a reader can put every letter where the program did, without breaking lines itself.

### Drawing, before 3.00

| Part | Contents |
|---|---|
| 3 texts | title, author, comments |
| Style block | below |
| Header | 142 bytes |
| 2 lists | each a `u16` count and that many `u16` |
| Page | one page, as above, but without its lists |

The header begins with the `u16` 142 and `TopDraw 1.0`, `1.1` or `2.0`. The number 1024, landscape and the page size are at the same places as in the newer one. There are leftovers from memory in it too. The rest was not tested.

Objects have a shorter header, and then the same contents:

| Kind | Meaning |
|---|---|
| `u16` | 10 |
| `u8` | type |
| `u8` | flags. `10` does not hide a layer here |
| `u16` | number of its shape style |
| `i16`, `i16` | x and y |
| `u16` | 1 if a text object follows |
| text | name |

**The style block** is a `u16` 103 and four lists: shape, line, fill and texture styles. After them comes a `u16`, and if it is not 0, a shape library with the shapes for pens and arrows. Each list begins with 7 × `u16`: 10, the number of the list (0, 1, 3, 4), size of the list in bytes, size of a style, number of places, and two more. As in a text, the list can be longer than its places (16 bytes, in many drawings).

Each style begins with an `i16` link. It is in use if it is the first of its list, or if the link is negative.

| Shape style, 12 bytes | |
|---|---|
| 4 | `u16` number of the line style |
| 6 | `u16` number of the fill style |
| 8 | `u16` number of the texture style |

| Line style, 38 bytes (tests with 2.01) | |
|---|---|
| 2 | `u8`: 2 has a line, 0 none |
| 3 | `u8`: 1 pen turns with the line, 4 arrows |
| 4 | `u16` pen shape |
| 6 | colour |
| 10 | `u16` width |
| 12 | `u16` width of the pen in percent |
| 16 | `u16` angle of the pen |
| 18 | 8 bytes, dashes as above |
| 26 | `u16` arrow shape at the start |
| 28 | `u16` arrow shape at the end |
| 30 | `u16` height and `u16` length in percent of the arrow at the start |
| 34 | the same for the arrow at the end |

Pens and arrows are numbered from 0, in the library of the style block. `7FFF` is none.

| Fill style, 20 bytes (tests with 2.01) | |
|---|---|
| 3 | `u8` kind: 0 to 4 as above |
| 4 | first colour |
| 8 | second colour |
| 12 | `i16` angle |
| 14 | `i16` × 2 middle in percent |
| 18 | `u8` number of steps |
| 19 | `u8` part of the way that does not change, in percent, half of it at each end |

A gradient goes from the first colour at 0 to the second at 100.

| Texture style, 36 bytes (checked by picture) | |
|---|---|
| 2 | 4 bytes, the same as bytes 0 to 3 above |
| 6 | 4 bytes, leftovers |
| 10 | first colour |
| 14 | second colour. When its fourth byte is 4, the inside of tiles is clear |
| 18 | `u16`: 1 at random |
| 20 | the same as bytes 12 to 27 above |

### Shape library

| Kind | Meaning |
|---|---|
| `u16` | 40 |
| `u16` | 1 before 3.00, 3 from 3.00 on |
| `u16` | 1 before 3.00, 0 from 3.00 on |
| 32 bytes | name, ended by a 0; the rest can be leftovers |
| `u16` | 1 if a style block follows. It does in the three older `.tds` files, and doesn't in the libraries inside older drawings |
| style block | as in an older drawing |
| object header | of type `89` |
| `u16`, objects | the shapes, of type `06` |

### Example

The end of a drawing from 3.10 with one rectangle, 2 inches wide and 1 inch high:

    0C 00  01 00 00 00  0C 00 00 00  00 00 00 FE  00 00 00 00
    04 00 04 00 00 00 00 01  00 FC 00 FC  00 04 00 FC  00 04 00 00  00 FC 00 00
    00 00 00 00

| Bytes | Meaning |
|---|---|
| `0C 00`, `01 00 00 00`, `0C 00 00 00` | object header, type 1 (polyline), flags |
| `00 00 00 FE` | its middle: 0, -512, half an inch above the middle of the page |
| `00 00 00 00` | no properties, so a thin black line and a white fill |
| `04 00 04 00 00 00 00 01` | table: 4 bytes each, 4 points, closed |
| `00 FC 00 FC` ... | -1024, -1024; 1024, -1024; 1024, 0; -1024, 0 |
| `00 00 00 00` | the two empty lists of the page |

### Reading safely

Counts and sizes in the files are not checked by anything, and lists can hold lists. Limit the depth, and check each size against the end of the file. All 219 files tried end exactly after the last part.

## Open questions and notes

- Some fields are only guesses, and are marked so above. Two numbers of a library shape and most of the rulers are not understood.
- How a texture placed at random is laid out is not known. The files hold only a small number.
- No file with an OLE object was found, and none with the properties 210 and 401.
- How the newer kind stores tiles with a clear inside is not known. It was seen only in older files.
- 2.01 draws radial gradients with a larger dark middle than 1.0 and 3.10 do. The files hold the same numbers.
- Only evaluation versions were run. What a registered version saves was not tested.
- The older kind was tested less: 28 files made with 1.0 and 2.01, for lines and fills. Its text, ellipses and textures were checked with the bundled drawings.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Top_Draw>
- [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Top_Draw), CC0: maker, extensions, and where the programs are
- Layout: `TOPDRAW.EXE` of 1.0, 2.0 and 3.10, read 2026-12-24, and files saved by 1.0, 2.01 and 3.10, made on the same day
- [dexvert: `src/format/image/topDrawDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/topDrawDrawing.js)
- <https://archive.org/details/TOPDR_zip>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
