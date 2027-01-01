---
id: draftchoice
name: "DraftChoice"
also_known_as: []
kinds: ["vector"]
extensions: ["dch", "dcw", "sym"]
mime_types: []
platforms: ["DOS"]
developers: ["Trius"]
first_released: "<=1989"
date_basis: "sourced limit: version 1.3A of the program is on a disk from April 1989"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["draftChoice"]
opened_by: "unproven decoder only"
status: researched
needs: ["date"]
---

# DraftChoice

The drawing file of DRAFT Choice, a shareware CAD program for DOS by Trius. It holds lines, curves, text, dimensions, fills, layers and symbols, and the settings of the program.

## How to recognise it

| Kind | Extension | How it starts |
|---|---|---|
| Drawing | `.dch` | `00 00`, two bytes for the version, then `02 00 30 00` |
| Drawing by program 2.15 | `.dch` | byte `12`, the text `DRAFT CHOICE 2.15` and `1A`. The rest follows at offset 19, and starts as above |
| Drawing with 128 layers, see Open questions | `.dcw` | as the first kind |
| Symbol library | `.sym` | `00 00`, two bytes for the version, then `06 00` |

As a further check, the version is in the file twice: see record 2 below. A `.dcw` that begins with `DCWIN Drawing` is [another format](../d/draft-choice-for-windows-drawing.md).

TrID's definition, from 9 files, has `00 00` at the start, `00 02 00 30 00` at offset 3 and `88 00 00 00 00` at offset 20. It misses drawings by 2.15, and symbol libraries. It calls the format `Draft Choice drawing`.

## Versions and variants

| Version in the file | Written by |
|---|---|
| 131 | program 1.3A |
| 141 | 1.4h |
| 153 | 1.51a |
| 155 | not found; two drawings that came with 1.51g have it |
| 157 | 1.51g |
| 200 | not found; two drawings that came with 2.00 have it |
| 201 | 2.00, the copy of June 1993; and the maker of some `.dcw` files |
| 202 | 2.00, the copy of December 1993; and the maker of some `.dcw` files |
| 204 | not found; three drawings have it |
| 2150 | not found; the drawings and symbols that came with 2.15 have it |
| 2151 | 2.15 |

Three things changed:

- From 153 on, each object has one more number, the line spacing.
- From 200 on, a layer is a number. Before, it is one bit for each of 8 layers. Line styles and fills also have other numbers.
- The settings differ. They hardly matter for drawing.

Program 2.15 loads `.dch` files of every version in the table. Its manual warns that files from before version 1.5 will probably not load, but those tested did. It stops with "Record Error" at `.dcw` files. Without their record 9 they load. Program 1.51a loads newer files without a warning, but shows them wrong.

**An old drawing does not look quite the same in 2.15.** Tested with a file of version 153: 2.15 takes the layers and their colours as 1.51a does, and keeps line style 6 hidden. But it uses its own dashes, fill patterns, arrow types and rounding of splines for the numbers in the file. Below, "2.x" is for the versions from 200 on, and "1.51a" is how the program that made an older file shows it.

## What opens it

| Program | What it does |
|---|---|
| DRAFT Choice (DOS, closed) | the original program; it can also plot to an HPGL file |
| vibe2svg (AI-written decoder in dexvert) | decodes the picture: files made of filled polygons; other versions are refused; no accuracy figure |

The second row comes from the tool's own source and notes. It has not been run. The notes agree with this page on the numbers, the records, text and symbols. They are wrong about some objects: 18 is an arrow, not an ellipse, 24 a regular polygon, not an arc, and 38 a leader, not a rectangle. They lack the types 21, 29, 31, 34, 35 and 40 to 42.

## Documentation

- The program's manual describes the program, but not the layout of the file. It is `draftc.doc` in 1.51a, and `DC215.MAN` in 2.15
- [Layout notes in dexvert](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2svg/draftChoice/draftChoice.txt), AI-written; how they were worked out is not said

## Samples

- [dexvert samples: draftChoice](https://sembiance.com/fileFormatSamples/image/draftChoice/), 37 files, `.dch` and `.dcw`
- Drawings also come with the programs below. 2.15 has seven, inside `DC215U.EXE`, and the library `SAMPLE.SYM`

## Original software

All are shareware for DOS, and write the format.

- [1.3A](https://archive.org/details/fotmc-4-1989), 1989, on `FOTMC_1_BS.img`
- [1.4h](https://archive.org/details/sotmc-004), 1990, on `SOTMC004 #1.img`
- [1.51a](https://archive.org/details/draft-choice-version-1.51a), 1991
- [1.51g](https://archive.org/details/sunset_alt), 1992, `DRAFT/DRAFT_CH.EXE` in `sunset.zip`
- [2.00, June 1993](https://archive.org/details/mediashare-no-1), `CAD/DC20B.ZIP`
- [2.00, December 1993](https://archive.org/details/pegasus_grafik_2), `PROGRAMM/DOS_GRAF/DC20.ZIP`
- [2.15](https://archive.org/details/cda-no3), December 1994, `GRAPHIC/DC215.ZIP` in `CDA3.bin`

The licence does not allow taking the program apart.

## Related formats

- [KeyCAD Complete](../k/keycad-complete.md) drawings have this layout after another start. One of version 157 also has an object 39, a polygon, described there
- [Draft Choice for Windows drawing](../d/draft-choice-for-windows-drawing.md), by the same maker. TrID's pattern for it is a length byte, a name and `1A`, just like the start of a drawing by 2.15. Nothing more is known about how they relate. The `.dcw` files described here are not in that format: they have the DOS layout, with a Windows font in the settings

## Technical specification

Worked out from files, and from what the program shows, saves and plots. **Nothing here comes from the program's code.** Each object was tested by writing files from this layout, loading them in 1.51a or 2.15, and comparing the program's plots with the lines expected. Things the tests could not settle are marked "not known".

### Numbers

Integers are little-endian and have no sign. A **real** has 6 bytes, as in Turbo Pascal:

- Byte 0 is the exponent plus 129. If it is 0, the number is 0.
- Bytes 1 to 5 are the mantissa, lowest byte first. The top bit of byte 5 is the sign, 1 for negative.
- The other 39 bits are the fraction, after a 1 that is not stored.

The value is ±(1 + fraction ÷ 2^39) × 2^(byte 0 − 129). It always fits in a double without loss. For example, `82 00 00 00 00 40` is (1 + 0.5) × 2 = 3, and `80 00 00 00 00 80` is −0.5.

Lengths are in **metres**, whatever unit the drawing shows, and y points up. Angles are in radians. Text is a length byte and that many bytes, in the PC's character set.

### File

| Bytes | Meaning |
|---|---|
| 19 | only in drawings by 2.15: the text above |
| 2 | 0 |
| 2 | version. It is 0 in the versions 131 and 141, which only record 2 tells apart |
| the rest | records |

Each record is a u16 type, a u16 length, and that many bytes. The last record has type 1 and length 0. Two lengths are wrong in real files, and in what the programs write:

- Record 9 of versions 155 to 200 says 60, but has 54 bytes.
- Record 40 (tape) says 6 less than it has. 2.15 needs it that way.

A drawing starts with record 2. After it come settings, then symbols and objects. All the settings can be missing: two real drawings have only record 2, polylines and the end. A symbol library has no record 2 and no settings.

### Settings

| Type | Length | Versions | What it holds |
|---|---|---|---|
| 1 | 0 | all | end of the file |
| 2 | 48 | all | 8 reals: x and y of the window's lower left corner, version, scale of the window, grid x and y, snap x and y |
| 3 | 2 | all | u16 1. Not known |
| 4 | 40 | to 200 | sizes, below |
| 5 | 12 | to 200 | 6 u16: grid on, snap on, show coordinates, show marks, 1, 1 |
| 6 | varies | all | a symbol, below |
| 8 | 22 | to 200 | the 8 layers, below |
| 9 | 54, 36 or 12 | 155 on | the window. 54 bytes: 9 reals, not known. 36 (`.dcw`): x and y scale, left, bottom, width and height. 12 (2.15): x and y scale. The `.dch` files of 201 to 204 have none |
| 10 | 34 | 141 to 200 | 17 u16 switches |
| 11 | 17 | 200 on | one layer, below |
| 12 | 33 | 200 on | a named view: length byte 8, 8 characters, then reals for the left, bottom, x scale and y scale. There are 8. The scales are dots of the screen to a metre. Drawings saved with everything in view fit an area of 405 dots high and about 585 wide |
| 13 | 150 | 201 on | sizes, below |
| 14 | 66 | 201 on | choices, below |
| 15 | 23 | 201 on | switches, one byte each |
| 245 | 2 or 52 | `.dcw` | u16 0; or 1 and a Windows [LOGFONT](https://learn.microsoft.com/en-us/windows/win32/api/wingdi/ns-wingdi-logfonta) with 16-bit integers, 50 bytes |

The scales are pixels per metre on a 640×480 screen. The scale in record 2 is the one across; the one down is 0.909 times that.

**Only a few settings change how a drawing looks:** the layers, the unit and decimals, the text size for angle labels, and the smoothing of splines.

**Record 4:** reals for text height, text width, space between lines (1.2 times the height), text angle, line spacing (0.0381) and scale. Then u16 unit and u16 decimals.

**Record 8:** u16 with one bit for each layer that is visible, the lowest for layer 1; u16 with the bit of the current layer; u16 1 to show everything in one colour; then 8 u16 with the colours of layers 1 to 8.

**Record 11:** a length byte 12, a name of 12 characters, u8 visible, u8 protected, u16 colour. The first one is layer 1. There are 16 in `.dch` files by 2.00 (one drawing has 19), 128 in `.dcw` files and 256 by 2.15.

Colours are the 16 of a PC: 0 black, 1 blue, 2 green, 3 cyan, 4 red, 5 magenta, 6 brown, 7 light grey, and 8 to 15 their bright versions.

**Record 13**, all reals but for the three marked u16:

| Byte | Meaning |
|---|---|
| 0, 6, 12 | not known; mostly 1, 0, 1.57 |
| 18, 24 | grid x, y |
| 30, 36 | snap x, y |
| 42 | text width |
| 48 | space between lines, times the text height |
| 54 | line spacing |
| 60, 66 | arrow length, half its width |
| 72 | not known; 1.5708 |
| 78 | aspect of new circles |
| 84 | u16 way to draw circles: 1 radius, 2 diameter, 3 points, 4 ellipse |
| 86 | text angle |
| 92 | text height |
| 98 to 128 | six reals, not known; 0.1524, 0, 0, 0.0381, 0.125, 0.0381 |
| 134 | width of the plot in inches |
| 140 | correction factor of the plotter |
| 146 | u16 printer port |
| 148 | u16, not known |

**Record 14**, 33 words:

| Word | Meaning |
|---|---|
| 0 | print quality: 1 high, 2 medium, 3 low |
| 1 | current fill |
| 2 | attach to: 1 corner, 2 middle, 4 reference point, 8 tangent, 16 closest |
| 3 | mouse rate |
| 5, 6 | decimals, unit |
| 7 | text to the 1 left, 2 centre, 3 right, 4 fitted |
| 8 | text font |
| 9 | number of sides of polygons |
| 14 | 1 line, 2 spline, 3 freehand, 4 tape |
| 15 | kind of reference mark |
| 17 | arrow type |
| 20, 21, 22 | current line width, style and layer |
| 29 | **smoothing of splines**, 1 to 5, usually 3 |
| 30 | speed-up of the mouse |
| the others | not known |

In `.dch` files by 2.00 (201 to 204, but not `.dcw`) a word is missing near word 26, so smoothing is word 28 and speed-up word 29. There is one more word at the end instead.

**Record 15:** show coordinates, extent, marks, text, verify, one colour, auto, fill, line styles, production dots, snap, grid. Then two bytes not known, landscape, fit to the page, and seven more bytes not known.

**Units:** 1 mm, 2 m, 3 km, 4 inch, 5 feet and inches, 6 feet, 7 yards, 8 miles, 9 none, which shows plain metres.

### Objects

Every object starts with the same fields:

| Byte | Size | Meaning |
|---|---|---|
| 0 | 2 | line style; in the records 28 and 42 the unit |
| 2 | 1 | line width |
| 3 | 1 | the font of text, or the type of an arrow. In other objects it often has something left over, and no effect |
| 4 | 1 | fill |
| 5 | 1 | 0 |
| 6 | 2 | layer. From version 200 its number, from 1. Before, one bit for each layer, the lowest for layer 1; the highest bit set counts |
| 8 | 6 | real: line spacing. **Not there when the version at the start of the file is 0** |

The table shows what follows these 8 or 14 bytes. All fields are reals unless marked. "Step" is a pair of reals, x and y, from the point before.

| Type | Object | Fields |
|---|---|---|
| 17 | line | x, y, step to the other end |
| 18 | arrow | x, y of the tip, length, half width, angle, 6 bytes of 0 |
| 19 | circle, ellipse | centre x, y, radius, 6 bytes without effect, aspect, angle |
| 20 | text | x, y, width, height, cosine, sine of the angle, the text |
| 21 | box | x, y, width, height, angle, a real without effect |
| 22 | Bézier curve | x, y, step to the end, step from the start to the control point |
| 23 | arc | centre x, y, radius, aspect, start angle, end angle |
| 24 | regular polygon | centre x, y, radius, aspect, angle, number of sides |
| 25 | use of a symbol | x, y, scale x, scale y, angle, a real without effect, u16 number of the symbol |
| 28 | dimension | x, y, step to the end, text height, text width, u16 without effect |
| 29 | scan-line picture | x, y of the top left corner, width and height of a pixel, pixels across, u16 rows, then the rows |
| 30 | polyline | x, y, u16 without effect, u16 count, that many steps |
| 31 | mark | x, y |
| 33 | spline | as 30 |
| 34 | coordinate label | x, y, text width, text height, cosine, sine, u16 0 |
| 35 | angle label | centre x, y, radius, aspect, start angle, end angle |
| 38 | leader | x, y of the tip, step to the end, angle, arrow length, u16 shape |
| 40 | tape | x, y, u16 without effect, width, u16 count, that many steps |
| 41 | balloon | x, y of the tip, step to the centre, radius, arrow length, u16 without effect |
| 42 | radius or diameter | x, y, step to the end, text width, text height, u16 without effect |

The types 29, 40, 41 and 42 are only for 2.x. No other types were found, in files or by trying.

Both programs save the boxes they draw as polylines, but read 21. No program was found to write 41: 2.15 has a balloon command, but leaves the balloon out when it saves. The types 21, 29, 34, 35, 40, 41 and 42 are in none of the 50 drawings by other people. They are known from drawings made in the program, or by trying.

### Shapes

"Clockwise" is as seen on the screen.

- **Circle:** the radius is the one along x. The other is the radius ÷ aspect. 2.x turns the ellipse clockwise by the angle; 1.51a ignores the angle.
- **Arc:** a point at angle a is at x + r × cos a, y − (r ÷ aspect) × sin a, so arcs run clockwise. If the end is less than the start, 2.x adds a full turn, and 1.51a draws back from the start to the end. In 2.15 nothing is plotted when they are the same.
- **Regular polygon:** the corners are points on such an arc, evenly spaced from the angle on.
- **Box:** x, y is the lower left corner, about which it is turned clockwise.
- **Bézier curve:** quadratic, with one control point.
- **Spline:** put two points on each side of the polyline, ¼ and ¾ along it, and join these in place of the old points. Repeat for each step of smoothing. Version 2.x then joins the two original ends to the result. 1.51a has 3 steps, and puts the original ends back after each: they replace the first and last of the new points.
- **Tape:** a closed outline: the line itself, and another one at the given width to its left. Corners are pointed and the ends are square.
- **Mark:** a cross on the screen. It is not plotted.
- **Arrow:** with the tip at 0 and u along the angle, counter-clockwise from the x axis. L is the length, h the half width:

| Type | Shape |
|---|---|
| 0 notch | closed: tip, (L, h), (¾L, 0), (L, −h) |
| 1 delta | closed: tip, (L, h), (L, −h) |
| 2 wire | two lines, from the tip to (L, h) and (L, −h) |
| 3 half | closed: tip, (L, h), (L, 0) |
| 4 slash | a line 2L long, at 45° through the tip |
| 5 and up | nothing |

1.51a draws every arrow with the notch.

**Leader:** the shape is the low 6 bits of the last field. An arrow points at x, y, with the length given and a half width of ¼ of it: a notch for shape 1, a delta for the others. The step is dx, dy. The elbow of shapes 1 and 2 is at y + dy, and |dy| ÷ tan(angle) from x, towards the end.

| Shape | Line |
|---|---|
| 0 and above 5 | nothing, not even the arrow |
| 1 | to the elbow, then level to the end |
| 2 | a quadratic Bézier curve to the end, with the elbow as its control point |
| 3 | ¾ of dy, then all of dx, then the rest of dy |
| 4 | ¾ of dx, then all of dy, then the rest of dx |
| 5 | straight to the end |

1.51a draws them all as shape 1.

**Balloon:** a circle, a delta arrow at the tip (half width ¼ of its length), and a line from the tip towards the centre. The line's length is the difference between the distance to the centre and the radius.

**Scan-line picture:** each row is a u16 count and that many pairs of u16. The first pair is 0 and the width, and is not painted. Every other pair a, b is painted from x + a × pixel width to x + b × pixel width. Rows go down from y. There is a frame around the whole. 2.15 makes this object when it imports a PCX file, and uses only one colour.

### Text

The font is not in the file, only its number: 0 for the program's first font. Text with a font that is not loaded is not shown. The text starts at x, y. How it was aligned is not saved, only its effect on x.

- The baseline is 0.2145 times the text height above y in 2.15, and about 0.25 in 1.51a. It is measured at right angles to the text.
- Capitals are 0.75 times the text height in 2.15, and about 0.73 in 1.51a.
- The cosine and sine also scale the text if they are not those of an angle.
- Text with a width or height below 0 is not shown.

Each letter moves the text on by the text width, times the number here. These were measured in 2.15's own font:

| Number | Letters |
|---|---|
| 0.292 to 0.35 | `I` .292, `l` .294, `!` `i` .312, `,` .314, vertical bar .326, backquote .347, `'` .349 |
| 0.35 to 0.5 | `:` .367, `;` .41, `j` .413, `]` .438, `[` .445, `(` .476, `{` .48, `)` `}` .485 |
| 0.5 to 0.7 | `*` .511, `r` .524, `-` .528, `"` .533, `f` .563, `t` .566, `?` .582, `/` .586, `+` .644, digits and `.` .645, `^` .669, `J` .675, space .683 |
| 0.7 to 0.8 | `$` .718, `n` .73, `&` .733, `h` .735, `c` .746, `k` .75, `e` .753, `d` `g` `s` .755, `b` `p` `q` `u` `x` .758, `~` .761, `y` .766, `o` .773, `L` .781, `=` .786, `P` `z` .79 |
| 0.8 to 0.9 | `_` .801, `v` `>` .813, `<` .821, `E` .844, `F` `H` .848, `\` .856, `R` .861, `U` .862, `#` .864, `B` .867, `Z` .874, `a` .879, `S` .884, `D` .894 |
| 0.9 to 1 | `N` .902, `T` .91, `X` .922, `Y` .925, `K` `V` .929, `C` .93, `Q` .968, `G` .97, `O` .972, `W` .973, `m` .977, `A` `M` `%` `@` .98, `w` .982 |

In 1.51a most letters are 0.8, digits 0.697 and the space 0.683.

### Labels with numbers

These objects do not store their text. The program makes it from the size of the object.

A number is written with the decimals set, right-aligned in 6 characters with spaces, then a space and the unit: `MM`, `M`, `KM`, `IN`, `FT`, `YD` or `MI`. Unit 9 has two spaces instead. Feet and inches look like `5'-6"` or `5'-6-3/8"`. They have no spaces before them, the decimals are ignored, and fractions are rounded to 1/32 inch.

**Dimension.** The low 4 bits of the byte for line width are the decimals. In 2.x the two bytes for line width and arrow type are one u16, with more in it:

| Bits | Meaning |
|---|---|
| 0–3 | decimals |
| 4–5 | 0 along the line, 1 ordinate, 2 level, 3 bearing |
| 6 up | arrow type, as above |

In 1.51a, `20` (hex) means level and `40` slashes for arrows. H is the text height, and arrows are H ÷ 2 long with a half width of H ÷ 8.

- **Along the line:** a line, an arrow at each end, and the text centred along the line, starting on it.
- **Level:** the text is level, centred on the middle of the line. There is a gap in the line, on each side of the middle: the smaller of half the text's length ÷ |cos| and H ÷ |sin| of the line's angle.
- **Ordinate:** no line. There is an arrow at the end, and the text is turned 90° clockwise from the line and ends there.
- **Bearing:** a line without arrows. The text is the length, two spaces and the direction, such as `N63°26'E`.

2.15 adds the two thin lines beside a dimension or angle as objects of their own, of type 17.

**Coordinate label:** the text is `(`, x, `,`, y, `)`. The unit and decimals are those of the whole drawing, in record 14 or 4.

**Angle label:** an arc with a notch arrow at both ends, along it. The text is the angle in degrees, with the decimals of the whole drawing and no spaces. The text size is also that of the whole drawing, in record 13 or 4, but with **width and height swapped**: letters are as wide as the text height set, W, and as high as the text width set, H.

- Arrows are W ÷ 2 long, with a half width of ¼ of that. They and the text ignore the aspect.
- In 2.15 the text starts 1.05 × (radius + W) from the centre, in the direction of the middle of the arc. If that direction is from 90° up to 270°, the text is moved left by H × (1.29 + the sum of the letters' numbers).
- In 1.51a it starts at 1.05 × radius, and is not moved.

**Radius or diameter:** the text is `R` or `Ø`, then the length of the step without spaces before it. H is the text height, and the delta arrows are H long with a half width of H ÷ 5. The byte for line width has the decimals in bits 0–3, and these, in hex:

| Bits | Meaning |
|---|---|
| none | the text is centred along the line |
| `10` | outside: the line goes on for H, then H level, left if dx is below 0. The text starts H after that; on the left it ends 2H before it |
| `20` | inside: the same, but with only a level line of H, at x, y and away from the line |
| `40` | diameter: an arrow at both ends, not only at the far one. With `20` they are outside the line and point in |

The text's y is H ÷ 2 below the level line.

### Lines and fills

**Line width:** 0 thin, 1 thick, 2 thicker, 255 no line. An object with a line width from 15 to 254 is not shown.

**Line styles** are made of dashes and gaps, times the line spacing of the object:

| 2.x | 1.51a | Name | Pattern |
|---|---|---|---|
| 0, 14 up | 0, 7 up | solid | |
| 1 | | dashed | 0.5, gap 0.25 |
| | 1 | dash | 1, gap 1 |
| 2 | | hidden | 0.25, gap 0.125 |
| 3 | | centre | 1.25, gap 0.25, 0.25, gap 0.25 |
| | 2 | centre | 1, gap 0.45, 0.1, gap 0.45 |
| 4 | | phantom | 1.25, gap 0.25, 0.25, gap 0.25, 0.25, gap 0.25 |
| | 3 | phantom | 2, gap 1.15, 0.1, gap 0.75 |
| 5 | | dot | dot, gap 0.25 |
| 6 | | dash dot | 0.5, gap 0.25, dot, gap 0.25 |
| 7 | | border | 0.5, gap 0.25, 0.5, gap 0.25, dot, gap 0.25 |
| 8 | | divide | 0.5, gap 0.25, dot, gap 0.25, dot, gap 0.25 |
| 9 | 4 | cross | solid, with a × every 0.5 (1.51a: 4) |
| 10 | 5 | double slash | solid, with two slashes, 0.125 apart, every 0.625 (1.51a: 0.3 apart, every 4.3) |
| 11 | | slash | solid, with a slash every 1 |
| 12 | | fence | solid, with an upright mark every 1 |
| 13 | | fence 2 | 1, gap 0.25, 0.25, upright mark, 0.25, gap 0.25 |
| | 6 | hidden | nothing is drawn |

In 2.x these come from the text file `DC.LIN` beside the program, which people could change.

**Fills** apply to the types 18, 19, 21, 22, 23, 24, 30, 33 and 40. An open shape is closed with a straight line for its fill, and where a shape crosses itself the fill is even-odd. A polyline with only two steps is not filled; with a hatch, 2.15 does not show it at all. In the other types the fill has no effect.

| Fill | Meaning |
|---|---|
| 0, 128 | none |
| 1 to 63 | a pattern of 8×8 pixels, below. Its empty pixels are painted black |
| 65 to 127 | a hatch, below, which is see-through |
| 128 more | see-through. In 1.51a this works only for hatches; patterns from 128 on come out as garbage |

| Number | 1.51a | 2.x |
|---|---|---|
| 1, 2, 3, 4, 5, 6, 7 | blank, solid, horizontal, vertical, cross, right, slash | the same |
| 8, 9, 10 | dot, fine, check | stitch, waffle, check |
| 11 to 20 | 3, 6, 13, 25, 38, 50, 63, 75, 88 and 93% grey | the same |
| 21 to 46 | garbage | dash, brick, diamond, plus, box, grid 1, grid 2, honeycomb, wave 1, wave 2, weave, cross 2, dolomite, horizontal 1, horizontal 2, honeycomb 2, web, dolomite 2, double slash 2, slash, check 1, square, weave, cross weave, waves, dots |
| 47 to 63 | garbage | 47 to 50 blank, then garbage |

| Hatch | 1.51a | 2.x |
|---|---|---|
| 66, 67 | solid, horizontal | the same |
| 68 | nothing is drawn | vertical |
| 69, 70, 71 | cross, right, slash | cross, slash, backslash |
| 72 to 79 | nothing is drawn | parquet, Flemish, plus, diamond, box, brick, double slash, grid |
| 65, 80 up | nothing is drawn, not even the outline | the same |

In 2.x the patterns come from the text file `DC.PAT` beside the program, which people could change too. The names are the file's own, some made longer.

### Symbols

Record 6 defines a symbol: u16 number of records that belong to it, then its name as text. Those records follow it directly. Symbols are numbered from 1 in file order, and can use other symbols.

Record 25 shows one: scale its points, turn them counter-clockwise by the angle, then move them to x, y. For a symbol in a symbol, multiply the scales and add the angles. Everything in it takes the layer of the use, but keeps its own style, width and fill.

Points of lines, polylines, splines and Bézier curves follow this exactly. The others follow it only in part. The angle is that of the use:

| Object | What a use changes, besides its point |
|---|---|
| circle, arc, polygon | radius × scale x, aspect × scale x ÷ scale y, angles minus the angle. 1.51a does not turn ellipses |
| arrow | length × scale x, half width × scale y, plus the angle |
| box | width × scale x, height × scale y, minus the angle |
| text | sizes × the scales without their signs, plus the angle. Text is never mirrored; 1.51a leaves it out if a scale is negative |
| tape | its points, but not its width |
| leader, radius | the step. All sizes stay, and the value is the new length |
| balloon, coordinate and angle label | nothing. The coordinates are those on the page |
| dimension | the step, and the value with it. The text size goes wrong, below |

### Example

This whole file, of 102 bytes, is one line from (1, 1) to (4, 0.5). It was written from this page's layout. Both 1.51a and 2.15 load it and show the line in the right place.

    00 00 99 00
    02 00 30 00  00 00 00 00 00 00  00 00 00 00 00 00
                 88 00 00 00 00 19  87 00 00 00 00 48
                 81 00 00 00 00 00  81 00 00 00 00 00
                 80 00 00 00 00 00  80 00 00 00 00 00
    11 00 26 00  00 00 00 00 00 00 01 00  7C A4 DF BE 0E 1C
                 81 00 00 00 00 00  81 00 00 00 00 00
                 82 00 00 00 00 40  80 00 00 00 00 80
    01 00 00 00

| Bytes | Meaning |
|---|---|
| `99 00` | version 153 |
| `02 00 30 00` | record 2, 48 bytes |
| two reals of 0 | the window starts at 0, 0 |
| `88 .. 19`, `87 .. 48` | 153, the version again; 100 pixels to the metre |
| two of `81 ..`, two of `80 ..` | grid 1 and 1, snap 0.5 and 0.5 |
| `11 00 26 00` | record 17, a line, 38 bytes |
| `00 00 00 00 00 00 01 00` | solid, thin, no fill, layer 1 |
| `7C .. 1C` | line spacing 0.0381 |
| four reals | x 1, y 1, step 3 and −0.5 |
| `01 00 00 00` | the end |

### Writing

- The layout of version 153, as in the example, is read by both 1.51a and 2.15. Use only the types up to 38 and not 29. To look the same in both, use line style 0, the fills 0 to 7, 10 to 20, 66, 67 and 69, and arrows of type 0.
- Give each record its exact length. 2.15 checks this, and stops loading at the first one that is wrong. 1.51a ignores the length of objects.
- Put the same version in record 2 and at the start of the file. In the versions 131 and 141 the start has 0.

### Reading damaged files

Nothing in the file is a checksum. Records before the damage can be used. Limit how deep symbols go into each other, and how much they draw in total: a small file can ask for a huge number of objects.

### Faults of the program

- **Dimensions in symbols:** in 1.51a and 2.15 each use of the symbol also scales the text size kept in the symbol, so the next use starts from the changed one. How large the text gets in 2.15 when the symbol is also turned was not worked out. A reader can scale the text by the use alone.
- A fraction that rounds up to 32/32 of an inch is written `1/1`.
- A bearing to the south-west comes out as `S-63°-26'`, without its `W`.
- Scan-line pictures in a symbol come out as garbage in 2.15, and only those with fill 2 are plotted.
- 2.15 does not plot a circle in a symbol with a negative scale x, though it shows it.

### What was tested

| Test | Result |
|---|---|
| 50 drawings by other people, versions 131 to 2150, 1,280,145 bytes | read, and written again to the same bytes. No byte is outside the layout. 24,508 bytes are in fields that are not known, and most of those are always 0 |
| 2 symbol libraries | the same |
| the same drawings, plotted by 2.15 and compared line by line | 47 could be plotted. All lines and text are within 1/1000 of the page, but for 9 things that 2.15 leaves out, such as text in a missing font, and 13 lines beyond the edge of the plotter's range. The other three load and look right, but the program fails when it plots them |
| 76 drawings written from this layout, one for each subject | loaded and plotted by 2.15 or 1.51a. 73 agree in the same way, one of them to 2/1000, but for the exceptions named on this page. The others are the pictures, compared on the screen, and the two with dimensions in symbols |
| drawings written for 1.3A, 1.4h, 1.51a, 1.51g and 2.00 | each loads in its program and looks right |

A second reader was then made from this page alone. It read all 50 drawings and both libraries with no byte left over. In 39 of the drawings its lines, polylines, Bézier curves, arcs and circles were compared with the plots by 2.15: 16,307 of 16,323 are within 1/1000 of the page. Of the other 16, 11 lie beyond the plotter's range, 1 is a dashed line that ends in a gap, and 4 are things 2.15 leaves out. It did not check text, splines, dimensions, leaders or polygons, nor circles and arcs inside symbols.

Colours, visible layers, fills and line widths were compared by eye on the screen. Fills were tested in 1.51a and 2.15, and the shapes of 1.3A and 1.4h only by eye.

## Open questions and notes

- The fields marked "not known" are all settings. They are 0 or have one usual value in most files.
- Which program wrote the `.dcw` files is not known. They have 128 layers and a Windows font, so it was probably an early Draft Choice for Windows. No copy was found.
- No program was found that writes the versions 155, 200, 204 and 2150.
- Dashes have the lengths above, but where the pattern starts on a line was not worked out.
- On the screen of 2.15, a line under a filled shape can still be seen in a mixed colour. The reason is not known.
- 1.3A draws bars at the ends of dimensions, not arrows.
- The first version of the program was not found. The notice in 1.3A says 1988-89, so there may have been one in 1988.

## Sources

- Date: [disk set of April 1989 with version 1.3A](https://archive.org/details/fotmc-4-1989), whose program file is dated 1 April 1989. Read 2026-12-23
- Layout: seven versions of the program, listed under Original software, run in DOSBox-X 2026-12-23
- Settings and names: the manuals `draftc.doc` (1.51a) and `DC215.MAN` (2.15), and the files `DC.LIN` and `DC.PAT` of 2.15, read 2026-12-23
- Licence: `LICENSE.DOC` in 1.51a, 1.51g and 2.15, read 2026-12-23
- Windows font: [Microsoft: LOGFONT](https://learn.microsoft.com/en-us/windows/win32/api/wingdi/ns-wingdi-logfonta), read 2026-12-23. It shows the later form, with 32-bit integers
- [dexvert: `bin/vibe2svg/draftChoice/draftChoice.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2svg/draftChoice/draftChoice.txt), read 2026-12-23
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Draft Choice drawing)
