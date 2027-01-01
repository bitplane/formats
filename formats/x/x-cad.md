---
id: x-cad
name: "X-CAD (Amiga)"
also_known_as: []
kinds: ["vector"]
extensions: ["xdr", "sym", "sft", "ptf"]
mime_types: []
platforms: ["Amiga"]
developers: ["Cadvision International", "Digital Multimedia"]
first_released: "<=1988"
date_basis: "sourced limit: sold in a magazine of December 1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["xCADDrawing"]
opened_by: "original software"
status: researched
needs: ["reverse engineering"]
---

# X-CAD (Amiga)

Technical drawings from X-CAD, a drawing program for the Amiga. Shops sold it by December 1988. It has two parts, one for flat drawings and one for 3D models, and each has its own kind of file.

## How to recognise it

| File | Start |
|---|---|
| flat drawing, `.xdr` | `ACDR` |
| 3D model, no extension | `CMAP`, then `00 00 00 30`, 48 bytes, and `UNIT` |
| symbols, `.sym` | `ACSY` |
| fonts, `.sft` | `ACSF` |
| font of X-CAD 2000 | `ACXF` |
| screen menus | `ACSM` |

The rows for `.sft` fonts and menus are from TrID. The others were seen in files that came with X-CAD 2000. There is only one 3D model among them. The sheet that the standard font was drawn on is a flat drawing too, but has no extension.

Names other tools give it: `X-CAD Drawing`.

## Versions and variants

The program was sold in versions called Designer, Professional, 2000 and 3000. X-CAD 2000 and 3000 have the 3D part. A drawing made in one opens in the other.

A description of the format of flat drawings covers versions 1.3 and 1.4 and X-SKETCH. The layout is the same in every drawing seen, apart from the size of the numbers in revision 1. The revision is in the header:

| Revision | Seen in |
|---|---|
| 1 | the sheet for the standard font, on a disk of X-CAD Professional 1.0 |
| 2 | drawings on disks of X-CAD Professional and version 1.3, and one that comes with the description |
| 3 | blank sheets on a disk of version 3.1, and `OXFORD-MODEL.xdr` |
| 100 | everything saved by X-CAD Designer 1.0 and X-CAD 2000 |

X-CAD Designer opened drawings from X-CAD 2000. Given the same commands, the two saved the same data.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| X-CAD (Amiga, closed) | original program |
| dexvert | identifies only |

The line on dexvert comes from its own source.

X-CAD was sold with a dongle, a part that plugs into the computer. Without it the program does not save. In the copy that CU Amiga gave away, this check is switched off.

## Documentation

- [X-CAD Database format](https://discmaster.textfiles.com/view/6987/CAM_CD_1.iso/files/213b.lha/XCad_DBase_Format/XCAD_DBFORMAT): flat drawings, with every kind of object, and an example in C. 1,890 lines. The example is signed G. Osis, 6 October 1988, and draws the ready-made strokes

## Samples

- [dexvert samples: xCADDrawing](https://sembiance.com/fileFormatSamples/image/xCADDrawing/)
- [34 files that DiscMaster takes for X-CAD drawings](https://discmaster.textfiles.com/search?format=xCADDrawing), 31 of them `.xdr`. Going by their names, many are copies: there are ten drawings and the sheet for the standard font
- `OXFORD-2000`, a 3D model, with X-CAD 2000 below

## Original software

- X-CAD 2000 3.1, both parts, given away on cover disk 144 of CU Amiga, November 1996. The same program is on the magazine's [Super CD-ROM 6](https://discmaster.textfiles.com/browse/1105/CU%20Amiga%20Magazine%27s%20Super%20CD-ROM%2006%20(1996)(EMAP%20Images)(GB)(Track%201%20of%204)%5B!%5D%5Bissue%201997-01%5D.iso/cucd/magazine/installxcad)
- X-CAD Designer, the older program with only the flat part, given away on [cover disk 96 of CU Amiga](https://discmaster.textfiles.com/browse/29176/CU%20Amiga%20Cover%20Disks%20(ADFs%20Raw%20with%20TIFF%20Disk%20Scans).rar/56%20CU%20Amiga%20December%201994/CU%20Amiga%20Disk%2096%20December%201994.adf), December 1994. It calls itself release 1.0, 1989, and saves drawings
- [X-CAD 3000](https://discmaster.textfiles.com/browse/13174/globalamigaexperience.iso/graphic/cad/xcad3000), a demo that cannot save or plot
- On archive.org, not opened: [X-CAD Designer 1.0](https://archive.org/details/X-CAD_Designer_v1.0_1989_Cadvision) (1989), and [X-CAD Professional](https://archive.org/details/x-cad-pro) (1990), which is said to include the manual. Both name Cadvision as the maker

## Related formats

None known.

## Technical specification

This is for flat drawings. It follows the published description, and was checked in two ways. A reader written from it opened all eleven drawings found, with nothing left over. Our own drawings, with every kind of line, curve, fill and text that X-CAD 2000 offers, were compared with what that program shows and prints. Things that the description gets wrong or leaves out are marked †.

Numbers are big-endian, and nothing is compressed. A `double` is 8 bytes. **In revision 1, every `double` is a 4-byte float.** † X-CAD 2000 does not know this, and cannot show such a file. Names are padded, so read them up to the first zero byte. Angles are in radians, anticlockwise, and y points up.

### Header

| Byte | Size | Meaning |
|---|---|---|
| 0 | 4 | `ACDR` |
| 4 | 2 | revision |
| 6 | 4 | number of objects |
| 10 | 4 | size of everything after the header |
| 14 | 2 | flags: 1 there are no strokes; 2 there is a password, said to be 8 bytes after the header |

Revision 1 sets the first flag but has strokes all the same. † X-CAD 2000 takes no notice of the size, the password flag or anything after the last object. It refuses revision 0, but opens revisions it does not know. It also refuses a file that ends too early. No file with a password has been seen.

### Objects

Each object starts with 26 bytes, then has blocks of data, then strokes:

| Byte | Size | Meaning |
|---|---|---|
| 0 | 2 | number: 1 the settings, 2 the sheet, 3 to 33 other viewports, 34 to 512 attributes, 1025 and up the drawing |
| 2 | 4 | not used in a file |
| 6 | 2 | bits 0 to 4 kind, below; bit 6 visible; bits 8 to 15 layer |
| 8 | 2 | bits 0 to 4 viewport, where 0 is the sheet; bits 5 to 8 depth |
| 10 | 4 | not 0 if there are strokes |
| 14 | 4 | not 0 if there are blocks |
| 18 | 8 | four words, for programs to use. In a copy and its original, the first is the number of the other one. The second can be the next object of the same copy † |

A block has 10 bytes, then its data: u32, not 0 if another follows; u8 type; u8 subtype; u32 size of the data. The types and subtypes are single bytes, though the description has them as pointers. †

| Kind | Object | Blocks |
|---|---|---|
| 0 | settings | 2 |
| 1 | viewport | 1, 18 and defaults for new objects |
| 2 | attribute | 12 name, 13 |
| 3 | string: joined lines | 3 |
| 4 | arc or circle | 3 centre, 5 |
| 5 | ellipse | 3 centre, 6 |
| 6 | construction point | 3 |
| 7 | polygon | 3 for each boundary |
| 8 | line | 3 |
| 9 | spline | 3 |
| 10 | hatching | 3 for each boundary, 8 |
| 11 | text | 3, 11, 12 |
| 12 | text node | 3, 11, 13 |
| 13 | dimension | 11, 17, 19 |
| 14 | symbol | 3, 12 name, 16 |
| 15 | terminal | 3, 21 |
| 16 | netline | 3 |

Any object can have a block 4 for its line or fill, and 22 for attributes.

### Blocks

| Type | What it holds |
|---|---|
| 1 | viewport, below |
| 2 | a setting, by subtype. 1: 16-byte name and u16 layer. 2: 16-byte name and 256 bits, the layers in a list, from the lowest bit of the first word. 3 and 6: colours, below. 4: a byte for the colour of each of 256 layers, below. 5: 10-byte name and four s16, a part of the sheet to zoom to. 7, 8, 9: names of the symbol folder, pattern file and font file |
| 3 | x and y as doubles for each point. In polygons and hatching, subtype 2 is the first boundary and 3 any other. The first point of a boundary is repeated at the end. † In a spline, subtype 4 means it is closed |
| 4 | line or fill, below |
| 5 | doubles: radius, start, end |
| 6 | doubles: two radii, angle of the first one, start, end |
| 7 | doubles: left, bottom, right and top of the object, in the viewport's units † |
| 8 | doubles: distance between lines, angle |
| 11 | text style, below |
| 12 | text, with a zero at the end. Lines are split by byte 10 |
| 13, 14, 15 | u16 numbers of objects that are children, equals or parents of this one. The subtype is the reason |
| 16 | doubles: scale across and up, angle; then u16 flags. Bit 0 is upside down, before it is turned |
| 17 | dimension style: u32 flags; floats for gap, extension, arrow length and width; double scale; u16 fraction; u8 places; u8 units; two floats for tolerance. The last two are missing in older files |
| 18 | double: scale of the viewport, such as 100 for 1:100 |
| 19 | dimension: u8 type (0 horizontal, 1 vertical, 2 linear, 3 point, 4 angular, 5 diametric, 6 radial), u8 flags, five points, double radius, u8 viewport, u8 number of points used. The radius is left over from memory in types that do not use it †. An angle has its corner, its two ends and a point on the arc. A radius or a diameter counts only one point, the outer end of its line. The centre is in the third, and the first number of the fifth is the radius again † |
| 20 | pairs of points, for parts of a line that are hidden |
| 21 | s16: how many lines a terminal can take, or -1 for any number |
| 22 | u16 number of the attribute, then its value, by subtype: 1 none, 2 s32, 3 doubles, 4 text |

The text that a dimension shows is not stored, unless it was typed in. † The description says that bit 0 of the flags in block 19 puts a typed text in place of the measurement, but X-CAD Designer writes the measurement all the same when it opens a file without strokes. † The flags of block 17 and the reasons in 13 to 15 are listed in the description.

A viewport has 98 bytes:

| Byte | Size | Meaning |
|---|---|---|
| 0 | 22 | name. The sheet is `SHEET` |
| 22 | 16 | width and height, as doubles |
| 38 | 2 | units: 0 mm, 1 cm, 2 m, 3 km, 4 inches, 5 feet, 6 miles |
| 40 | 16 | origin, as doubles. Add it to every point |
| 56 | 8 | scale, as a double: display units for each unit |
| 64 | 8 | position of the top left corner, then width and height, in display units |
| 72 | 8 | the part shown, in display units |
| 80 | 2 | 1 open, 0 closed. Objects in a closed viewport are not shown |
| 82 | 16 | bottom left corner on the sheet, as doubles, in the sheet's units |

The longer side of the sheet is 32767 display units, in every file. Drawing is cut off at the edges of the viewport. Objects in a viewport that does not exist are not shown.

### Colours and layers

There are two blocks of colours, both with a u16 for each: 4 bits each for red, green and blue. The first eight are for drawing and the ninth is the pointer. The description only has subtype 6. Drawings also have subtype 3, some of them both, and **X-CAD 2000 uses 3 and ignores 6**. †

Each layer has a byte: bits 0 to 2 are its colour, and bit 7 says that the layer was showing when the drawing was saved. † X-CAD 2000 shows every layer when it opens a file.

X-CAD Designer and X-CAD 2000 draw on a background of colour 1. In drawings of revision 2 and 3, layer 0 is in colour 1, which is light, and colour 0 is black. So those probably came from programs with colour 0 behind, and X-CAD 2000 hides some of their lines.

### Lines

Block 4 has these subtypes:

| Subtype | What it holds |
|---|---|
| 1 | u8 weight, u8 style |
| 2 | 16-byte name of a line font in another file, float scale |
| 3 | a line font: u8 type, u8 units, 16-byte name, u8 flags, u8 colour, 12-byte pattern, u8 weight, u8 style, float width, u16 count, 16 floats |
| 4 | fill of a polygon: u8 type, u8 unused, u8 flags, u8 colour, 12-byte pattern |
| 11 | like 1, for the dimensions of a viewport |

The weight is in dots, on the screen or the printer, whatever the scale. The program's commands give 1 to 5, but any number up to 255 works. † The style is one of 16 patterns of 16 dots, repeated from the highest bit. † On the screen a bit is one pixel, and on a printer two dots:

    0 FFFF   1 AAAA   2 CCCC   3 F0F0   4 FF00   5 F6F6   6 FAFA   7 FFCC
    8 EAEA   9 FCCC  10 FFF0  11 8888  12 C0C0  13 FF08  14 F000  15 AA00

The floats in a line font are lengths to draw and skip in turn, in the viewport's units. A length of 0 is drawn as a dot. In the flags, bit 0 says that the line has a width, bit 5 that it is filled, and bit 6 that it is filled with its own colour. A width without a fill is drawn as an outline.

In a fill, bit 6 of the flags means its own colour, bit 7 an outline in the colour of the layer, and bit 3 a half-tone. Bit 3 of the type is a pattern, and bit 5 a shadow. Fills are even-odd over all the boundaries. X-CAD 2000 fills everything on the screen in the colour of the layer.

### Curves

None of this is in the description. †

An arc is drawn from its start angle to its end angle, whichever way the numbers go: clockwise if the end is smaller. The same is true of an ellipse, but its angles are the real directions from the centre. For radii a and b, the direction `d` is at `(a cos t, b sin t)`, where `t = atan2(a sin d, b cos d)`. X-CAD Designer draws an ellipse wrongly if its first angle is below 0.

A spline goes through all its points. For the part from B to C, with A before and D after:

1. Take the circle through A, B and C, and the circle through B, C and D. If there is no A or D, or the points are in a line, use the straight line from B to C.
2. At a fraction `f` of the way, take the point on each circle that is `f` of its angle from B to C.
3. Mix the two evenly: `(1 - f)` of the first and `f` of the second.

This was within 0.06 mm of every spline that X-CAD 2000 drew on an A4 sheet.

Hatching is even-odd too. Its lines are counted from the corner of the boundaries that is lowest, looking across the lines. The first one is one whole distance in from there.

### Text

| Byte | Size | Meaning |
|---|---|---|
| 0 | 10 | name of the font, which is not in the file |
| 10 | 4 | height of a capital, as a float |
| 14 | 4 | width of a letter |
| 18 | 4 | angle |
| 22 | 4 | space after each letter, as a part of its width |
| 26 | 4 | slant |
| 30 | 1 | s8: -1 left, 0 centre. Anything else is right |
| 31 | 1 | flags: 1 all letters take the same space; 2 filled; 4 upside down, below the line that it would be above, and before it is turned † |
| 32 | 4 | distance between lines, as a part of the height |

The point in block 3 is on the baseline of the first line, at its left, centre or right. The space after a letter is 0.3 in all the files, for the usual gap of 0.3 widths. The description says that it would be 1.3. † When all letters take the same space, each one is `width × (1 + space)` after the last.

### Strokes

X-CAD keeps a list of what it drew for each object, which is enough to show a drawing without its fonts, symbols and patterns. They come in groups, and each group and list has a header:

- Group, 10 bytes: u32, not 0 if another group follows; u8 to add to the layer; u8 to add to the depth; u32, not 0 if there are lists. The two u8 are not pointers either †
- List, 10 bytes: u32, not 0 if another list follows; u8 type; u8 unused; u32 size

The data is made of u16. For type 1 (lines), 2 (a filled area) and 3 (a filled line):

1. The style. For lines, the low byte is the style and the high byte is the weight. For fills, see below.
2. For fills with bit 6 in the style, a 12-byte name of a pattern.
3. The box around it, 4 numbers, or a single `FFFF`.
4. For type 3 only, the width.
5. The number of parts. Each has its length along the line, a number of lines, and one point more than that. X-CAD Designer draws a line whose length is 0 as a dot †

The parts of a fill are even-odd together. Type 4 is a mark that is always the same size: its shape, the number of points, and the points. The shapes are 0 a plus, 1 a triangle and 2 a diamond with a cross. X-CAD 2000 draws any other as a dot. † Marks are shown on the screen but not printed.

Points are in display units from the top left corner of the viewport, with y pointing down and 16384 added to both numbers.

| Bits of a fill's style | Meaning |
|---|---|
| 0 to 3 | colour, if bit 4 is set |
| 5 | outline in the colour of the layer |
| 6, 7 | pattern, and whether its background is the colour of the layer |
| 8, 9 | half-tone, shadow |

An object that has no strokes, in a drawing where others do, is not shown. When a drawing has no strokes at all, X-CAD Designer and X-CAD 2000 work them out as they open it. If any of it is then outside its viewport, X-CAD Designer stops with error 1000, and there is no drawing. †

In real drawings the strokes were nearly always the same as the exact shapes, to within 2.5 display units. All 2,779 lines in `OXFORD-MODEL.xdr` were.

### Symbols

Each `.sym` is one symbol. † These were saved by X-CAD Designer:

| Byte | Size | Meaning |
|---|---|---|
| 0 | 4 | `ACSY` |
| 4 | 2 | 1 |
| 6 | 4 | size of everything after the first 128 bytes |
| 10 | 4 | number of objects |
| 48 | 16 | the point that it is held by, as two doubles |
| 128 |  | the objects |

An object here starts with a u16 of 1 and a u32 for the size of the rest: u16 number, u16 and u16 flags, u16 number of blocks and a u32 pointer. Then come the blocks, each with its type, subtype, u32 size and data, and 4 bytes between one and the next. The flags and blocks are the ones that drawings have. There are no strokes, and nothing says what unit it is in. The points are where they were in the drawing that it was made from, so the point that it is held by has to be taken off.

A drawing has the name of the file, such as `symbols:mark`, and not what is in it.

## Open questions and notes

- The layout of the 3D models is not known. X-CAD's own files call them drawings too.
- Fonts and pattern files were not looked at.
- Attributes, terminals, netlines, text nodes, hidden parts and named line fonts were only read from files that we built, because X-CAD 2000 has no commands for them.
- Fills with their own colours, outlines and half-tones were only seen in one drawing, from version 1.3, and a pattern in one other. How they look was not compared with the programs that made them. No shadow was seen.
- X-CAD 2000 draws the whole of a line that has hidden parts.
- Some drawings that we built made X-CAD 2000 hang or crash. They had polygons that were not closed, or hatching with odd values. The exact cause was not found.
- X-CAD 2000 sometimes leaves out a blank row between things when it prints on an Epson printer, so prints can be a dot or more too short.

## Sources

- Cover disks: CU Amiga [58](https://archive.org/details/cuamiga-magazine-058), December 1994, and [81](https://archive.org/details/cuamiga-magazine-081), November 1996
- Parts, versions and the demo: the `info` file of X-CAD 3000 below, 1995
- The dongle: `pmods/savedraw.ld` in both programs. They differ in 5 bytes, 3 of which switch off the check
- Date: <https://archive.org/stream/Ahoys_AmigaUser_Issue_4_1988-12_Ion_International_US/Ahoys_AmigaUser_Issue_4_1988-12_Ion_International_US_djvu.txt>
- <https://discmaster.textfiles.com/view/13174/globalamigaexperience.iso/graphic/cad/xcad3000/info>
- [dexvert: `src/format/image/xCADDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/xCADDrawing.js)
- <https://discmaster.textfiles.com/view/6987/CAM_CD_1.iso/files/213b.lha/XCad_DBase_Format/XCAD_DBFORMAT>
- What the description leaves out, and what the programs show, print and refuse: our own drawings, made and opened in X-CAD 2000 and X-CAD Designer as CU Amiga gave them away, on 24 December 2026
- Revisions, and colours in older drawings: the drawings on DiscMaster, read on 24 December 2026
- Cadvision International: [archive.org: X-CAD Pro](https://archive.org/details/x-cad-pro), read 2026-12-24
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
