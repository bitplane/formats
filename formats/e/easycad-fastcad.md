---
id: easycad-fastcad
name: "EasyCAD / FastCAD"
also_known_as: ["EXF"]
kinds: ["vector"]
extensions: ["fcd", "fcw", "fct", "ec", "ecw", "fc7", "exf"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Mike Riddle", "Evolution Computing"]
first_released: "~1986"
date_basis: "estimate, with a sourced limit of <=1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fastCAD", "easyCADDrawing", "fastCADForWindowsDrawing"]
opened_by: "original software"
status: researched
needs: ["date", "reverse engineering"]
---

# EasyCAD / FastCAD

The drawing files of EasyCAD and FastCAD, two CAD programs by Mike Riddle, who also wrote the program that AutoCAD came from. EasyCAD is the smaller, 2D-only one.

## How to recognise it

All of these start with readable text (TrID):

| Extension | Text at the start | Program |
|---|---|---|
| `.fcd` | `ECAD v` and a version number | EasyCAD |
| `.fcd` | `FCAD v` and a version number | FastCAD |
| `.ec`, `.ecw` | `ECWin ` and a version number | EasyCAD for Windows |
| `.fcw`, `.fc7` | `FCW (FastCAD for Windows)` | FastCAD for Windows |

Names other tools give it: `FastCAD drawing`.

## Versions and variants

| Program | Versions seen in files |
|---|---|
| EasyCAD | 2.50, 2.67, 2.72 |
| FastCAD | 1.32, 2.34 |
| EasyCAD for Windows | 4.02 |
| FastCAD for Windows | 5.06, 5.16, 5.21, 6.03 |

These are from samples, except 5.16, which wrote the drawings made for this page. TrID also knows version 7.0 of FastCAD for Windows. The oldest sample is from August 1988.

EXF is a text format by the same maker for exchanging drawings. Both DOS programs read and write it.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| EasyCAD, FastCAD | the original programs. The DOS versions also import and export DXF and EXF ([EasyCAD's help](https://discmaster.textfiles.com/view/35134/Phoenix%20CD%20Version%203.0.iso/ts/06a/easycad.zip/ECAD.HLP)) |
| fastCAD (run by dexvert, win7) | original program |

The demo of FastCAD 32, version 5.16, was used for the FCW part of this page. It saves drawings, and writes DXF and DWG for AutoCAD 2.5 to 14. The DOS programs and EasyCAD for Windows were not run.

## Documentation

- [`ECAD.HLP`](https://discmaster.textfiles.com/view/35134/Phoenix%20CD%20Version%203.0.iso/ts/06a/easycad.zip/ECAD.HLP) and [`FCAD.HLP`](https://discmaster.textfiles.com/view/2019/The%20640%20Meg%20Shareware%20Studio%20CD-ROM%20Volume%20I%20%28Data%20Express%29%281992%29.ISO/cad/fcdemo.zip/FCAD.HLP), the help texts of the DOS programs; they describe the objects, not the file
- [Looking under the hood of the .FCW file format](https://rpgmaps.profantasy.com/looking-under-the-hood-of-the-fcw-file-format/) (2011), by a user of Campaign Cartographer; covers the header only
- [`2dtoexf.c`](https://discmaster.textfiles.com/view/10609/Infomagic%20-%20Games%20of%20Daze%20%28Summer%201995%29%20%28Disc%201%20of%202%29.iso/x2ftp/msdos/utils/3dkit1/2dtoexf.c) (1992), a small program that writes EXF
- [Wikipedia: FastCAD](https://en.wikipedia.org/wiki/FastCAD)

## Samples

- [dexvert samples: fastCAD](https://sembiance.com/fileFormatSamples/image/fastCAD/)
- DiscMaster: 24 files of EasyCAD for Windows and others under [easyCADDrawing](https://discmaster.textfiles.com/search?format=easyCADDrawing), at least 200 under [fastCAD](https://discmaster.textfiles.com/search?format=fastCAD) and [fastCADForWindowsDrawing](https://discmaster.textfiles.com/search?format=fastCADForWindowsDrawing)

## Original software

- FastCAD 32, Windows, from [fastcad2.com](https://fastcad2.com/), the site dexvert names. The site's security certificate could not be checked, so the page was not opened

## Related formats

- [DWG (AutoCAD Drawing)](../d/dwg-autocad-drawing.md): also goes back to a program by Mike Riddle

## Technical specification

### What a drawing can hold

From the help texts of the DOS programs, which list the same things:

- Points, lines, circles, arcs, ellipses, paths, polygons, smooth polygons, splines, wide lines, arrows, text, dimensions and parts. Paths and polygons can have up to 126 points, and so can splines
- Dimensions that follow the objects they measure: horizontal, vertical, parallel, angular, radius, diameter and ordinate
- 256 layers, which can be hidden or frozen
- 16 line styles and 24 fill patterns, plus none
- 8 saved views
- A part is a drawing in its own file, put into another one

### FCW

The start of the header is from the article on FCW. The rest was worked out from two groups of files:

- 131 drawings with known contents, made with the demo of FastCAD 32, version 5.16. They were compared with pictures of the program's screen, and some with its DXF
- 19 found drawings, of versions 5.06 (3), 5.21 (1) and 6.03 (15). Most of the last are maps from Campaign Cartographer

All 150 are read to the last byte. Where the two groups differ, the text says which version it means. Nothing here was checked against a version 6 program.

| Offset | Size | Contents |
|---|---|---|
| 0 | 26 | name of the program |
| 26 | 4 | version |
| 30 | 14 | more of the version text |
| 44 | 3 | `0D 0A 1A` |
| 47 | 1 | version of the database: 21 in 5.06 and 5.16, 23 in 5.21, 24 in 6.03 |
| 48 | 1 | 1 if everything after the header is compressed. Always 0 in 5.16 |
| 127 | 1 | `FF` |

The compression is the "implode" method of PKWARE's Data Compression Library, in one piece.

After the header the file is a chain of blocks. Each starts with its length as a u32, counting those four bytes, and the byte after it is its kind. Numbers have the low byte first. Coordinates are f32, whatever the unit, so 1000000.1 comes back as 1000000.125.

A template (`.fct`) and a symbol catalogue (`.fsc`) have the same layout.

#### Start of an object

It is 24 bytes long when the byte at 47 is 21 or 23, and 28 bytes when it is 24.

| 5.x | 6.03 | Contents |
|---|---|---|
| 0 | 0 | u32 length |
| 4 | 4 | u8 kind |
| 5 | 5 | u8 flags: 1 arrow at the start, 2 arrow at the end, 0x40 inside another object. In 6.03 most objects inside others don't have 0x40, some outside have it, and there are more flags that were not worked out |
| 6 | 7 | u8 colour |
| | 8 | u8 second colour, nearly always the same |
| 8 | 12 | u16 layer |
| 10 | 14 | u16 line style |
| 12 | 16 | u16. In 5.16, the number of the last group the object was in, after ungrouping. In 6.03 probably the same |
| 14 | 18 | u16 fill |
| 16 | 20 | f32 width of the line, in drawing units |
| 20 | 24 | u32 number of the object |

#### Objects

The offsets from here on are for 5.x. **Add 4 for 6.03.** This was checked in found files for kinds 1 to 3, 5 to 10, 17, 18, 28, 29 and 129. The other kinds were only seen in 5.16.

| Kind | Object | Data from offset 24 |
|---|---|---|
| 1 | point | x, y |
| 2 | line | two points |
| 3 | path or polygon | see below |
| 5 | text | see below |
| 6 | circle | centre, radius |
| 7 | arc | centre, radius, start angle, angle covered |
| 8 | ellipse | centre, long radius, short radius as a part of the long one, angle |
| 9 | part of an ellipse | the same, then start angle and angle covered. The start is a direction in the drawing, not counted from the long axis |
| 10 | area to click on | two corners, then from 40 the same fields as a text has from 24. The command starts at 72, such as one to open another map |
| 14 | 3D line | x, y, z of both ends |
| 15 | 3D path | as kind 3, with x, y, z for each point |
| 17 | one shape from several outlines | two bytes, then its objects. The inner outlines are holes. Its own colour and fill count, not those of the parts |
| 18 | group | its objects. Groups can be in groups |
| 20 to 23 | dimensions | see below |
| 28 | definition of a symbol | two corners with three numbers each; u32; name from 52, 32 bytes; its objects from 84 |
| 29 | placed symbol | two corners with three numbers each; name from 48, 32 bytes; 4 bytes; from 84 a matrix of 3 rows with 4 numbers, the last of each row being the shift; its attributes from 132 |
| 30 | attribute | see below |
| 129 | note | two bytes; name from 26, 32 bytes; text from 58, with `0D 0A` between lines |

Angles are in radians and turn to the left. Only hatches have degrees.

Kinds 17, 18, 28 and 29 hold other objects. In 5.x these are inside the length of the block, with a u32 of 4 after the last one. In 6.03 the block has only its own fields. The objects follow it, between a block of kind 0 and one of kind 1, both 5 bytes long.

#### Paths

| Offset | Contents |
|---|---|
| 24 | u8 type: 0 straight, 1 B-spline, 2 smooth through its points, 3 Bézier |
| 25 | u8 number of steps for drawing each piece, 8. It is 0 in some files of 6.03 |
| 26 | f32 start |
| 30 | f32 end |
| 34 | u16 number of points |
| 36 | u8, 0x80 when closed |
| 37 | u8, not used |
| 38 | the points |

Start and end count pieces along the path. The whole path is 0 to n - 1 when it is open and 0 to n when it is closed, with n points. A closed straight path that 5.16 read from a DXF ends at n - 1, but its last side is still drawn. So close a path whenever 0x80 is set. Point 0 is the first.

At `u = i + f`, with f from 0 to 1, take the points a, b, c, d with the numbers i - 1 to i + 2. In a closed path the numbers go round. In an open one, the point before the first is `2 P0 - P1`, and the one after the last is `2 Pn-1 - Pn-2`. That makes an open B-spline begin and end at its first and last point.

| Type | Point at u |
|---|---|
| 1, uniform cubic B-spline | `((1-f)³ a + (3f³-6f²+4) b + (-3f³+3f²+3f+1) c + f³ d) / 6` |
| 2, Catmull-Rom | `((-f³+2f²-f) a + (3f³-5f²+2) b + (-3f³+4f²+f) c + (f³-f²) d) / 2` |
| 3, Bézier | four points: start, control, control, end. Only one piece was made. Its range is 0 to 3, all of it |

Every point of the curves in five DXF files from the program lies on these formulas. They were an open and a closed path, one cut at one end, one cut at both ends and a Bézier. The screen agrees within a pixel.

Trimming in 5.16:

- A straight path gets new end points, and its range is whole again
- A smooth path keeps all its points, and only start or end changes, such as 0 to 2.7375. The points left out still bend the curve
- A closed smooth path that is broken becomes open, with points repeated: 5 points became 9, with the range 1.8843 to 2.7375

In 6.03, 156 of 2,633 open B-splines are cut. 139 closed straight paths end at n - 1 instead of n. They are all in one file and on one layer, and were once in groups, so they may come from a DXF too, but nothing in the file proves it. In four of the 6.03 files, 39 paths have bytes left over at the end, which look like points that were removed.

#### Text

| Offset | Contents |
|---|---|
| 24 | u16 font, a number from table 17 |
| 26 | x, y |
| 34 | f32 height |
| 38 | f32 width compared with normal |
| 42 | f32 angle |
| 46 | f32 distance between lines, in percent of the height. 150, sometimes 100 in 6.03 |
| 50 | u8 style: 1 letters below each other, 16 bold, 32 italic, 64 underlined, 128 struck out. |
| 54 | u8 where the text sits on its point |
| 56 | the text, `0D 0A` between lines, ended by 0 |

For the place, 0 is lower left, 4 the middle, 8 upper right, and 18 centred with a gap above the point. The numbers probably run 0 1 2 for the lowest row, 3 4 5 and 6 7 8 for the others. With several lines and place 0, the point is at the start of the **last** line, and the others stand above it.

#### Dimensions

Kinds 20 to 23 start the same way:

| Offset | Contents |
|---|---|
| 24 | u16 font |
| 26 | u16 arrowhead |
| 28 | u16 flags: 0x8000 radius, 0xC000 diameter; 0x1000 in slanting and angular ones; 0x10 text along the line; 0x40 tolerance shown |
| 30 | f32 height of the text |
| 34 | f32 length of the arrow |
| 38 | f32 gap at the measured point |
| 42 | f32 how far the line goes past |
| 46 | f32 height of the arrow |
| 50 | f32 tolerance up, f32 tolerance down |
| 58 | f32 distance between dimensions with a common base |
| 62 | u8 number of decimals |
| 63 | text before the number, ended by 0, then the text behind it, ended by 0 |

| Kind | Dimension | The rest |
|---|---|---|
| 20 | horizontal, vertical, parallel | from 98: first measured point, end of its line, second measured point, end of its line; f32 fixed value at 138 |
| 21 | angular | from 102: corner, radius of the arc, start angle, angle covered, radius of the text; f32 fixed value at 134 |
| 22 | radius or diameter | from 108: centre, radius, angle, length of the pointer |
| 23 | ordinate | u16 number of values at 96, the zero point at 98, one number that wasn't worked out; from 110 two numbers for each value, the first being the value |

The measured number is not in the file. It is worked out from the points, unless the fixed value isn't 0. After a stretch, one dimension showed its new length of 7.616, and one with a fixed value still showed 12.500. No link to the measured object was found.

#### Symbols and attributes

The matrix takes a point of the definition to its place in the drawing. An object of colour 31 in a definition takes the colour of the placed symbol; the other colours stay. Text and line widths grow with the symbol. Hatches keep their distances, and dashes their length, also when it is on paper.

An attribute has a tag, a question that the program asks when the symbol is placed, and an answer:

| Offset | Contents |
|---|---|
| 24 | u16, 0x8000 in a placed symbol, 0 in a definition |
| 26 | u32 offset of the tag, counted from the start of the block |
| 30 | u32 offset of the question |
| 34 | u32 offset of the value |
| 38 | u16 1, perhaps the font |
| 40 | x, y, height, width, angle and distance between lines, as in a text |

A placed symbol repeats the attribute with its own value. Its position is still that of the definition, so it needs the matrix too. The screen shows the value in a placed symbol, and the tag elsewhere.

#### Tables

Blocks of kind 0 that are longer than 5 bytes are settings and tables, and the byte at 5 says which. In 3, 6 and 7, every entry starts with its own length as a u32.

| Byte at 5 | Table | Contents |
|---|---|---|
| 0 | settings | u8 background colour at 28; the box around the drawing, 6 f32 from 32; f32 at 60, inches in a unit, 0.03937 for millimetres |
| 2 | sets of views | u16 number of sets at 14, and of the current one at 16, from 0. The first entry starts at 18: u32 length, name of 32 bytes, u32 number of windows; from 58 width, height and centre of the view in the first window |
| 3 | layers | from 16: u16 number at 4, u8 flags at 6 (1 hidden, 2 frozen), name at 10 |
| 6 | line styles | from 18, see below |
| 7 | fills | from 16, see below |
| 8 | named views | from 16 width, height and centre |
| 16 | styles for dimensions | not worked out in full |
| 17 | fonts | not worked out in full |

In 5.16, new layers, line styles and fills are numbered from 256.

**Line style**: u16 number at 4, f32 length of the pattern at 10, u16 number of sections at 14, u16 flags at 16, name of 32 bytes at 18, then the sections as f32 parts of 1, drawn and empty in turn. The flags are 1 when the first section is drawn, 4 when the pattern is stretched to fit the ends, and 8 when its length is on paper.

**Fill**: u8 type at 4, u8 offset of the data at 5, u16 number at 6, u8 1 when the outline is drawn at 8, name from 9. The data:

| Type | Fill | Data |
|---|---|---|
| 0 | dots | 8 × 8 dots, a byte for each row |
| 1 | hatch | four sets of u16 line style, f32 distance, f32 angle in **degrees**, f32 x, f32 y. A set with distance 0 isn't used |
| 2 | picture | u16, then the path of a BMP file. The picture itself isn't in the drawing |
| 3 | symbol | f32 distance in x and y, f32 scale in x and y, f32 angle in radians, name of the symbol |

A hatch is not tied to the shape's own points. In 5.16 one of its lines goes through a corner of the upright box around the finished shape, moved by x and y:

| Angle | Corner | Lines |
|---|---|---|
| 0 to 90 | lower left | rising |
| over 90, under 135 | upper left | falling, steep |
| 135 to under 180 | lower right | falling, flat |

One rule gives all three. A rising line can start at the lower left or upper right corner, and a falling one at the upper left or lower right. Of the two, the program takes the left one for steep lines and the lower one for flat lines. For rising lines both are the lower left. The proportions of the shape don't matter. This was measured to a pixel at 17 angles on a wide shape and 4 on a high one. The change comes after 133 and no later than 135.

Over 180 degrees the lines are mirrored: 200 in the file is drawn as 160, and 340 as 20. The corner is that of the angle as drawn.

So a hatch moves with its shape, but doesn't turn or scale with it, also in a placed symbol.

Unused bytes can hold bits of memory. Stop a name at its 0 and a table at its end.

#### Sheets for printing

FastCAD 32 has sheets that it calls print assemblies. Each is an object of kind 128, whose length counts its views too. These are the places in the object:

| Place | Type | What |
|---|---|---|
| 26 | text | name of the sheet |
| 61 | u16 | which way the paper is: 1 upright, 2 sideways (this is how Windows has it for printers, only 1 was seen) |
| 63 | u16 | kind of paper: 1 for Letter |
| 65 | 2 u16 | length and width of the paper, in tenths of a millimetre |
| 127 | u16 | number of views |
| 129 | | the views, of 362 bytes each |

A view has:

| Place | Type | What |
|---|---|---|
| 0 | u32 | its length, 362 |
| 4 | 4 f32 | left, bottom, right and top on the paper in millimetres, from the bottom left |
| 20 | u32 | what it shows: 0 everything, 2 what was in the window on the screen |
| 28 | 2 f32 | always 1 |
| 36 | u32 | flags: 1 a frame, 2 all in black |
| 70 | text | the file that it shows. It starts with `$` if that's in the folder of the drawing |

What it shows is made as big as fits and put in the middle. This was checked with two sheets against the program's own window for them. Other scales weren't tried.

#### Colours

The 256 colours of 5.16, read from the screen, as RGB with 8 in a row. All were checked against a second picture of the screen. 31 has no colour of its own and shows the one drawn before it, here 30, or that of the symbol. Whether 6.03 has the same colours is not known.

```
  0 000000 00ff00 e00000 0000ff ffff00 00ffff ff00ff af00ff
  8 ff6700 6888ff f89858 a84800 888838 006838 606060 ffffff
 16 f5f5f5 000000 a6a6a6 fff8e0 008080 e87640 678096 509e65
 24 b1403d a84a79 408080 4393be 8080c0 fff0bd 56abab 56abab
 32 25160b 372110 492c15 5b371a 6d421f 7f4d24 915829 a3632e
 40 ad7445 b7855c c19673 cba78a d5b8a1 dfc9b8 e9dacf f3ebe6
 48 080a3b 0b0b57 0e0c73 110d8f 140eab 170fc7 1a10e3 1d11ff
 56 362bff 4f45ff 685fff 8179ff 9a93ff b3adff ccc7ff e5e1ff
 64 03373b 044f57 056773 067f8f 0797ab 08afc7 09c7e3 0adfff
 72 25e2ff 40e5ff 5be8ff 76ebff 91eeff acf1ff c7f4ff e2f7ff
 80 062e17 084422 0a5a2d 0c7038 0e8643 109c4e 12b259 14c864
 88 2ece75 48d486 62da97 7ce0a8 96e6b9 b0ecca caf2db e4f8ec
 96 0a3907 0f5509 14710b 198d0d 1ea90f 23c511 28e113 2dfd15
104 44fd2f 5bfd49 72fd63 89fd7d a0fd97 b7fdb1 cefdcb e5fde5
112 2d3a0c 43560f 597212 6f8e15 85aa18 9bc61b b1e21e c7fe21
120 cdfe39 d3fe51 d9fe69 dffe81 e5fe99 ebfeb1 f1fec9 f7fee1
128 3b3709 57500c 73690f 8f8212 ab9b15 c7b418 e3cd1b ffe61e
136 ffe837 ffea50 ffec69 ffee82 fff09b fff2b4 fff4cd fff6e6
144 3a1d04 562806 723308 8e3e0a aa490c c6540e e25f10 fe6a12
152 fe7a2c fe8a46 fe9a60 feaa7a feba94 fecaae fedac8 feeae3
160 3a0303 560403 720503 8e0603 aa0703 c60803 e20903 fe0a03
168 fe251f fe403b fe5b57 fe7673 fe918f feacab fec7c7 fee2e3
176 3a071d 560729 720735 8e0741 aa074d c60759 e20765 fe0771
184 fe2280 fe3d8f fe589e fe73ad fe8ebc fea9cb fec4da fedfe9
192 3a042b 56063f 720853 8e0a67 aa0c7b c60e8f e210a3 fe12b7
200 fe2cbf fe46c7 fe60cf fe7ad7 fe94df feaee7 fec8ef fee2f7
208 34063b 4a0757 600873 76098f 8c0aab a70bc7 b80ce3 ce0dff
216 d327ff d841ff dd5bff e275ff e78fff eca9ff f1c3ff f6ddff
224 24063b 360657 480673 5a068f 6c06ab 7e06c7 9006e3 a206ff
232 ac21ff b63cff c057ff ca72ff d48dff dea8ff e8c3ff ffdef2
240 1c1c1c 282828 343434 404040 4c4c4c 585858 646464 707070
248 7f7f7f 8e8e8e 9d9d9d acacac bbbbbb cacaca d9d9d9 e8e8e8
```

#### What the program's DXF loses

The DXF of 5.16 is a good check of positions, but not of everything:

- A curve becomes short straight pieces, 8 for each piece, with its own points as the frame
- Hatches, dots and pictures are gone, and groups are taken apart
- A hidden layer comes out as an ordinary one. A frozen layer stays frozen
- Colours 41 to 255 keep their number, but AutoCAD's colours of those numbers are different ones. The DWG has the same fault. The colours 0 to 40 get other numbers, which are:

```
250   3   1   5   2   4   6 212  20 150  30  24  62  78   8   7
  9 250 252 253 254  22 144  60 242  19 143 137 163  41 130 130
 39  38  37  27  18  17  16  34  25
```

### FCD and EC

These are laid out differently. The text at the start is longer, with `0D 0A 1A` at offset 66 in `.fcd` files and 65 in `.ec` files. Coordinates in `.ec` files are 4-byte floating-point numbers too, and their first block after byte 128 has its length first. How the objects are stored was not worked out.

### EXF

Only what the small C program writes is known. The first line is a file name. Each object is its name on a line, such as `LINE`, then a line of numbers with commas between them and an empty line. For a line, the third to sixth numbers are the ends. The last line is `EOF`.

## Open questions and notes

- Campaign Cartographer, a map drawing program, is based on FastCAD and uses `.fcw` files. Most of the found samples of 6.03 are its maps
- An archive.org search for either name found nothing
- Not worked out in FCW: the other flags and the second colour in 6.03, the number before a picture's path, arrowheads other than the first, sets of views with several windows, and most of tables 4, 5, 9, 16 and 17
- Dimensions, attributes, 3D objects and Bézier paths of 6.03 were not seen
- People [write add-ons for Campaign Cartographer in C++ or C#](https://forum.profantasy.com/discussion/comment/5095/); whether the documents for that describe the file was not checked

## Sources

- 131 drawings made for this page with the demo of FastCAD 32, version 5.16, with pictures of its screen and its DXF
- Date limit: a sample from 1988 on [DiscMaster](https://discmaster.textfiles.com/search?format=fastCAD)
- [dexvert: `src/format/image/fastCAD.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/fastCAD.js)
- <https://fastcad2.com/>
- [Wikipedia: FastCAD](https://en.wikipedia.org/wiki/FastCAD)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (FastCAD drawing (generic))
- [`ECAD.HLP`](https://discmaster.textfiles.com/view/35134/Phoenix%20CD%20Version%203.0.iso/ts/06a/easycad.zip/ECAD.HLP), [`FCAD.HLP`](https://discmaster.textfiles.com/view/2019/The%20640%20Meg%20Shareware%20Studio%20CD-ROM%20Volume%20I%20%28Data%20Express%29%281992%29.ISO/cad/fcdemo.zip/FCAD.HLP), [`2dtoexf.c`](https://discmaster.textfiles.com/view/10609/Infomagic%20-%20Games%20of%20Daze%20%28Summer%201995%29%20%28Disc%201%20of%202%29.iso/x2ftp/msdos/utils/3dkit1/2dtoexf.c)
- [Looking under the hood of the .FCW file format](https://rpgmaps.profantasy.com/looking-under-the-hood-of-the-fcw-file-format/)
