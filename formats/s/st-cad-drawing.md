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

**Not to be confused with [ST CAD by Yaron Kidron](st-cad-kidron-drawing.md)**, another program for the Atari ST.

A drawing from ST-CAD, a program for technical drawings and circuit diagrams on the Atari ST.

## How to recognise it

Files start with `STCAD0` and three more digits. Symbol libraries start with `ST-CAD-SYM0`.

## Versions and variants

| Extension | What it holds | Signature |
|---|---|---|
| `.dvg` | a drawing | `STCAD` and a version number: 0094, 0095, 0098, 0101 and 0110 in samples |
| `.ptp` | a drawing used as a template for new ones | as above |
| `.sym` | a library of up to 255 symbols | `ST-CAD-SYM0` |

A different program for the Atari ST was also called [ST Cad](https://discmaster.textfiles.com/view/21225/Floppyshop%20-%20DTP/Floppyshop%20-%20DTP.iso/cad/st_cad/st_cad.doc), by Yaron Kidron. Its `.cad` files have [a page of their own](st-cad-kidron-drawing.md).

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

No description was found. This was worked out in two steps:

- From 29 files of versions 0094 to 0110. 28 of them can be read to their last byte, and nine were drawn and look right. The other one has version 0094 and holds no objects; its header is a little different
- From 25 files and a symbol library made for this purpose in ST-CAD 1.63, which writes version 0110. What was drawn is known, and the files hold exactly that. Where this corrected the first step, the older samples agree with the correction

The program was run but not taken apart. The names of the values come from its [guide](https://discmaster.textfiles.com/view/26802/STC_CD_10_1998.iso/ANWEND/STCAD103/GUIDES/ST_CAD.TXT).

Numbers have the high byte first. A float has 4 bytes. Lengths are millimetres in real size, y points up, and angles are in radians except in text. Text uses the Atari ST's characters and ends with a zero.

### File

| Size | Meaning |
|---|---|
| 9 | `STCAD` and four digits |
| texts | six: author, keywords and four lines of notes. Often all empty |
| 4 | when it was started, in seconds since 1970 |
| 4 | mostly 0; in two files a time a few seconds after the first |
| 4 | when it was last saved |
| 4 | number of objects |
| 4, 4 | floats: the origin, in millimetres from the lower left corner of the sheet, mostly 0, 0. Places in the file are always from the corner of the sheet, and the program shows them from the origin |
| 4 | number of objects that were selected when it was saved |
| 4, 4 | floats: width and height of the sheet in millimetres |
| 2 | size of the sheet: 0 to 4 for A0 to A4, 6 for a free size. 5 for A5 |
| 2 | 0 upright, 1 on its side, 2 for a free size |
| 4 | float: scale. 0.5 is 1:2 |
| 2 | unit: 0 millimetres, 1 centimetres, 5 inches. 2 decimetres, 3 metres, and 4 is probably kilometres |
| 2 | not known, always 0 |
| 2, 2 | decimals of lengths, and the way to write them: 0 decimal |
| 2, 2 | the same for angles |
| 2 | line group: 0 none, 1 = 0.35, 2 = 0.5, 3 = 0.7, 4 = 1.0. 1 and 3 weren't checked |
| 2 | mostly the next free group number |

The objects come last, after the layers and settings. Their order is the order of drawing, so the first one lies behind the others.

**From version 0110:**

| Size | Meaning |
|---|---|
| 2 | number of layers |
| 38 each | a layer: name, 32 bytes with zeros at the end; u16 pen; u16 line style; u8, 1 shown or 0x80 switched off; u8, leftover memory |
| 45 | settings, see below |
| 4 × 16 | 16 pens: u16 width in thousandths of a millimetre, u8 colour in the output, u8 0 |
| 19 | nine switches for what is shown, resolution of curves (36), size of the pick box (5), current layer, three pairs of a flag and a pen (drawing, text, dimensions), current line style. With flag 1 the pen comes from the layer |

The settings:

| Size | Meaning |
|---|---|
| 4 | float: height of the numbers in dimensions, in millimetres |
| 2 | u16: style of dimensions, 1 or 2 |
| 2 | u16: shape of all points, see the styles below |
| 4 | float: size of all points in millimetres. Negative means percent of the window |
| 2 | u16: font of dimensions |
| 3 | grid, right angles only, snap: 1 on. The order is a guess from the dialog |
| 4, 4 | floats: spacing of the grid |
| 8 | 0, perhaps the base point of the snap |
| 4 | float: angle of the snap |
| 4, 4 | floats: spacing of the snap |

Colours of pens: 0 white, 1 black, 2 red, 3 green, 4 blue, 5 cyan, 6 yellow, 7 magenta, 8 grey, 9 dark grey, 10 to 15 pale versions of 2 to 7. These are the colours on the screen: the "colour in the output" of a pen changes nothing there.

**Versions 0095 to 0101:**

| Size | Meaning |
|---|---|
| texts | the names of 256 layers. Most are empty |
| 45 | settings, the same as in version 0110 |
| 12 | switches |
| 256 | a byte for each layer: mostly 8, 1 for a few in use |

### Objects

| From 0110 | Before | Meaning |
|---|---|---|
| 1 | 1 | type |
| 2 | 2 | u16: bit 0 selected when saved, 0x4000 on a layer that is switched off |
| 1 | 1 | layer |
| 1 | | flags: 1 = pen comes from the layer; 128 = a filled area has an outline; ends of a dimension, see below |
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
| 11 | straight dimension, also for a diameter | x, y of the two measured points; distance of the dimension line, 0 for a diameter across the circle; its angle; x, y of the number |
| 12 | radius | centre x, y; x, y of the point on the circle; probably the length of the pointer line, negative when it is outside; angle; x, y of the number |
| 15 | angle | centre x, y; radius and angle of the first measured point; radius and angle of the second; radius of the dimension line; angle of the number |
| 31 | construction line | x, y of both ends. A ray starts at the first. The ends lie far outside the sheet |
| 32 | filled area | x, y of four corners |

Many things that can be drawn aren't kept as such:

- Rectangles, polylines, polygons and freehand lines are single lines in one group
- A hatching is its finished lines, type 2, in one group. The pattern, the spacing and the outline aren't saved
- A placed symbol is a copy of its objects in one group, already scaled and turned. Neither its name nor its library is saved
- Several lines typed as one text are separate texts in one group

**Text:** x, y as floats; height, then width of the letters in points; u16 font; u16 turn in tenths of a degree; i16 slant in tenths of a degree, with the sign turned round: 20 degrees in the program is -200; u16 of leftover memory; the text. Height and width are 32-bit numbers in 1/65536 of a point from version 0110, and u16 whole points before. A negative width means mirrored text. A text of 5 mm has 19.83 points, so 3.966 points for each millimetre. The size is that on paper, so divide it by the scale of the drawing. Font 5003 is the one in nearly all samples.

**Style** depends on the object:

| Object | Values |
|---|---|
| lines, circles, arcs | 0 from the layer, 1 solid, 2 dash and dot, 3 short dashes, 4 long dashes, 5 dash and two dots, 6 dots |
| point (in the settings; what a point itself has here is leftover memory from version 0110) | 0 one pixel, 1 nothing, 2 upright cross, 3 diagonal cross, 4 short stroke up; plus 32 for a circle, 64 for a square |
| text | which part of the letters is at y: 0 baseline, 1 height of small letters, 2 top of capitals, 3 bottom of the cell, 4 bottom of the letters, 5 top of the cell; plus 8 for centred, 16 for right-aligned |
| dimension | bits 0 and 1 are the number of decimals; 4 show the unit; 8 diameter sign in front; 16 bracket; 32 no number, because an object 10 has it |
| filled area | strength of the colour, 0 to 255. Higher is stronger |

**Ends of a dimension line** are in the upper half of the flags byte, or of the pen byte before version 0110: two bits for each end, the left end first, 0 arrow inside, 1 arrow outside, 2 dot, 3 none.

A dimension has no lines or arrows of its own in the file. The program draws them.

### What the program draws

Seen on the screen of version 1.63, in an emulator that showed all text level and left out the crosses and squares of points.

- **Dashes** are lengths in the drawing, and not on the paper, whatever the scale or the zoom. Lines and gaps in millimetres: style 2 has 10, 1.25, 1.25, 1.25; 3 has 3, 4; 4 has 5, 1.25; 5 has 10, 1.25, 1.25, 1.25, 1.25, 1.25; 6 has 1, 2
- **Lines** are all thin on the screen, whatever their pen's width
- **A filled area** is its pen's colour on that many 256ths of its dots, and white between them, so it hides what's behind it even with strength 0. 255 is solid
- **Extension lines** start at the measured point and go 2 mm past the dimension line, on paper. An angle whose line is nearer to its centre than the points has them go 2 mm inwards. An end of the kind "none" has no extension line either
- **Arrows** are thin triangles, 0.7 of the height of the numbers long and 0.2 wide. An arrow outside has a tail of 4 mm. A dot is a circle with a radius of 0.09 of that height
- **Numbers** have a decimal comma, and with a unit end in " mm", " cm", " dm", " m" or "in.". Style of dimensions 1 puts them above the line and 2 in a gap of it
- **A radius** whose first end is "none" has a line from the centre. Otherwise only the pointer line is drawn
- **A font that isn't there** gives one message when a file is opened, and the system's font is used

### Symbol library

| Size | Meaning |
|---|---|
| 14 | `ST-CAD-SYM0110` |
| texts | six: author, topic and four lines of notes |
| 4 | when it was started, in seconds since 1970 |
| 4 | when it was last changed |

Then symbols follow until the end of the file, without a count:

| Size | Meaning |
|---|---|
| text | name |
| 4, 4 | floats: base point x, y |
| 4 | number of objects |
| 4 × 4 | floats: box round the objects, x1, y1, x2, y2 |
| | the objects, as in a drawing |

The objects keep the coordinates of the drawing they came from. To place a symbol, take the base point off first. The clipboard file `scrap.dvg` starts with `ST-CAD_SYM0110`, with an underscore, then has base point, u32 count and objects.

## Open questions and notes

- The numbers of the format do not match those of the program: 0110 and 1.03 are close, but no list was found
- The u32 between the two dates and the u16 after the unit are always 0 or nearly so, and not known
- Types 8, 13 and 14 were not seen. No command that was tried in version 1.63 writes them
- The switches after the settings are only partly known, in any version
- Without a registration, version 1.63 opens files with up to 200 objects

## Sources

- Date limit: samples from March 1996 on [DiscMaster](https://discmaster.textfiles.com/search?format=stCADDrawing)
- [ST-CAD's guide](https://discmaster.textfiles.com/view/26802/STC_CD_10_1998.iso/ANWEND/STCAD103/GUIDES/ST_CAD.TXT)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (ST-CAD Drawing)
- <https://www.atariuptodate.de/en/591/st-cad>
