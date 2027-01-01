---
id: ocad-map
name: "OCAD map"
also_known_as: ["OCD"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["ocd"]
mime_types: []
platforms: ["Windows"]
developers: ["Hans Steinegger Software", "OCAD AG"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# OCAD map

Maps drawn with OCAD, a program for orienteering, city and hiking maps. An object in a map has only a place and the number of a symbol. The symbols are in the same file, and say how each point, line, area and text looks.

## How to recognise it

The first two bytes are `ad 0c`. The version is the u16 at 4.

`.ocd` is used by other programs too, such as MetaEdit and Falcon 4.0.

## Versions and variants

The layout below is of version 6. By the maker's description, version 7 is almost the same and uses some spare fields. Version 8 moves many settings to a list of texts and counts the size of an object in another way. Mapper's source has 9 and later with other tables. Files with symbols and no objects serve as symbol sets.

The version in the head isn't the whole story. The two sets `SUN10` and `SUN15` say 6.05, but their settings name a file in a folder of OCAD 8, and they use fields that only later versions have. So don't expect the spare fields to be 0.

## What opens it

| Program | What it does |
|---|---|
| [OpenOrienteering Mapper](https://www.openorienteering.org/apps/mapper/) (open) | reads versions 6 to 2018 and writes 8 to 12, by its own page |
| [ocad2geojson](https://github.com/perliedman/ocad2geojson) (open) | reads versions 10 and later |
| OCAD (closed) | the original program |

OCAD 6 also writes DXF and EPS. The EPS has everything as it is drawn. The DXF has only points, polylines and texts, on layers named after the number of the symbol. Holes, frames and texts in boxes are missing from it, a text keeps only its first line, and real-world coordinates come out without their angle.

## Documentation

- [File format OCAD 6/7/8](https://web.archive.org/web/20031218022016id_/http://www.ocad.com:80/docs/format8.txt), the maker's own description, 25 September 2003, with every field
- The structures in the source of Mapper, [`ocd_types.h`](https://github.com/OpenOrienteering/mapper/blob/master/src/fileformats/ocd_types.h) and [`ocd_types_v8.h`](https://github.com/OpenOrienteering/mapper/blob/master/src/fileformats/ocd_types_v8.h)

## Samples

- 9 files of version 6, with symbol sets for orienteering, city, hiking and geological maps, and two small maps, in [`ocad6fi.exe`](https://discmaster.textfiles.com/browse/33285/Mikrobitti%20Huvi%20%26%20Hy%C3%B6ty%202005%20Hy%C3%B6ty.iso/paketit/ocad61.zip/ocad6fi.exe). Their extension is `.oc_`, and they are packed

## Original software

- OCAD 6 in Finnish, in the same file
- OCAD 6 in English, [`ocad6en.exe`](https://web.archive.org/web/20031204070506/http://www.ocad.com:80/bin/ocad6en.exe)

## Related formats

None recorded yet.

## Technical specification

First worked out from the structures in Mapper and the nine samples. Then compared with the maker's description, and with 31 maps that were drawn for this purpose in OCAD 6.10, with their EPS and DXF. "By the maker" marks what is only in the description.

Numbers are little-endian. Text is a byte with the length and then a fixed number of bytes. Lengths are in 1/100 mm on paper, angles in tenths of a degree. y goes up.

### Head

| Offset | Type | Meaning |
|---|---|---|
| 0 | u16 | 0x0CAD |
| 2 | u16 | kind of file: 0 in version 6 |
| 4 | u16, u16 | version and subversion |
| 8 | u32 | first block of the index of symbols |
| 12 | u32 | first block of the index of objects, 0 for none |
| 16 | u32, u32 | place and size of the settings |
| 24 | u32, u32 | place and size of a text about the map, which ends with a 0 byte. The rest of its space can hold leftovers |
| 48 | u16 | number of colours |
| 50 | u16 | number of printing inks |
| 52 | 8 u16 | screens for printing in cyan, magenta, yellow and black: lines per inch times 10, and angle |
| 72 | 256 × 72 bytes | colours |
| 18504 | 32 × 24 bytes | printing inks: 16 bytes of name, then the parts of four colours (from version 7), frequency and angle of the screen |

A colour is its number as u16, 2 bytes, the parts of cyan, magenta, yellow and black as bytes from 0 to 200, a name in 32 bytes, and 32 bytes for how much of each ink it takes. There too 200 is all of it, and 255 means that the colour isn't in that ink at all.

### The order of colours is the order of drawing

This is what a reader must know first. Objects are not drawn in the order of the file. The whole map is drawn colour by colour, from the last **row** of the table of colours to the first, and the first is on top. A street of two black lines and a yellow filling uses two colours, so at a crossing the fillings of both streets cover the black lines.

The number of a colour says nothing about the order. When a colour is moved in the program, it changes its row and keeps its number, and the symbols go on using the number. In one map the filling is one row above the edges, and the streets join. In a copy with these two rows exchanged and the same objects, the edges run across the crossing.

Within one colour the program draws in the order of the objects in the index. That can only be seen in the order of the shapes in its EPS, because a colour covers itself.

Maps have several colours that look the same and differ in place. In the city set the main street and the main street that crosses above others are the same symbol, except for the numbers of their colours.

### Index blocks

A block begins with the place of the next one as u32, 0 for the last, and has 256 entries. For symbols an entry is the place as u32, 0 if empty. For objects it is 24 bytes: the box as 4 i32, the place as u32, the size in bytes as u16 and the symbol as i16.

- The coordinates of the box are shifted by 8 bits, like points.
- The box is the box of the points, made larger by the extent of the symbol, the i16 at 8. For a plain line that is half its width. A text on a point or in a box isn't made larger. An object without a symbol gets 0.5 mm.
- **Skip an entry whose symbol is 0.** The object was deleted. Its record is still in the file and still has its old symbol number.

### Points

Two i32, x and y. The lower 8 bits of each are marks, and the rest is the number.

| Mark | In x | In y |
|---|---|---|
| 1 | first handle of a Bézier curve | corner |
| 2 | second handle | first point of a hole |
| 4 | no left edge from here | no right edge from here |
| 8 | | dash point, by the maker only from version 7 |

The mark 4 is for double lines, and the program sets it when one edge is cut away. It holds for the piece up to the next point, so every point in the gap has it and the point where the edge begins again doesn't. Left and right are seen in the direction of the line. The filling isn't cut.

### Objects

| Offset | Type | Meaning |
|---|---|---|
| 0 | i16 | number of the symbol, -1 for none |
| 2 | u8 | kind |
| 4 | u16 | number of points |
| 6 | u16 | length of the text, in units of 8 bytes |
| 8 | i16 | angle |
| 10 | i16, i32 | spare. It holds different numbers by program version, such as 10 and 13107200 or -1 and -1. Ignore it |
| 16 | 16 bytes | the name of the layer, for objects read from a DXF. Spare by the maker |
| 32 | | points, then text with a 0 byte at the end |

| Kind | Points |
|---|---|
| 1 point | one |
| 2 line, and text along a line | the line |
| 3 area | the edge, which closes by itself. Holes follow, each beginning with its mark |
| 4 text on a point | five: a point on the baseline of the first line, then the corners of the box, from the lower left and against the clock |
| 5 text in a box, and rectangle | the four corners in the same order |

In a text a new line is CR LF, and a tab is a byte 9. The angle of an area turns its pattern: it's added to the angles in the symbol.

Objects without a symbol come from reading a DXF. OCAD shows them as thin grey lines and doesn't print them.

### Symbols

348 bytes come first:

| Offset | Type | Meaning |
|---|---|---|
| 0 | u16 | size of the symbol |
| 2 | u16 | number, times 10: 5011 is 501.1 |
| 4 | u16 | 1 point, 2 line, 3 area, 4 text, 5 rectangle |
| 6 | u8 | 1 for texts, also for a text along a line, which has kind 2 |
| 7 | u8 | 0 in versions 6 and 7. In 8, by the maker, 1 is for a symbol that isn't kept upright to north, and 2 for a packed picture |
| 8 | i16 | extent: how far the symbol can reach beyond the points of an object |
| 10 | u8 | 1 if it's picked in the program, by the maker |
| 11 | u8 | 0 normal, 1 protected, 2 hidden. Objects of a hidden symbol aren't shown or printed |
| 20 | 32 bytes | the colours it uses, a bit for each number, the lowest bit first. A colour can be there that nothing uses |
| 52 | 32 bytes | name |
| 84 | 264 bytes | small picture, 22 by 22 with 4 bits for each point, the bottom row first |

In `SUN10` and `SUN15` the byte at 7 is 1 for symbols such as the direction of a slope, a cave and a tunnel, which fits the meaning in version 8.

**Parts** are used by points, lines and areas: u16 kind (1 line, 2 area, 3 circle, 4 dot), u16 marks (1 for round ends), u16 colour, i16 width of the line, i16 diameter, u16 number of points, u32 0, and the points. The diameter of a circle is measured to the outside of its line.

**Points** have a u16 at 348 with the length of the parts, in units of 8 bytes, and the parts from 352.

**Lines** have three things that can be drawn together: a line in the middle, a double line and, from version 7, a frame.

| Offset | Type | Meaning |
|---|---|---|
| 348 | u16, u16, u16 | colour, width and ends of the middle line: 0 flat, 1 round, 2 pointed. No line if the width is 0 |
| 354 | i16, i16 | distance from the start and the end. For pointed ends, the length of the points |
| 358 | 5 i16 | length of a dash, of the first and last dash, gap, second gap, gap in the first and last dash |
| 368 | i16 | least number of gaps or symbols, less one: 0 for at least one, 1 for at least two. -1 for none is in `SUN10` and `SUN15` |
| 370 | i16, i16 | number of main symbols at a place, and the distance between them |
| 374 | u16 | double line: 0 none, 1 whole, 2 left side with dashes, 3 both sides. 4, the filling too, isn't in version 6 |
| 376 | u16 | 1 if it has a filling |
| 378 | u16, u16, u16 | colour of the filling, left and right |
| 384 | i16, i16, i16 | width of the filling, left and right |
| 390 | i16, i16 | dash and gap of the double line |
| 400 | u16, i16 | symbols that shrink: 0 no, 1 towards the end, 2 towards both ends. Then the size of the last, in percent |
| 406 | u16, i16, u16 | from version 7: colour, width and ends of the frame |
| 412 | 5 u16 | length in units of 8 bytes of the parts for the main symbol, second symbol, corner, start and end |
| 424 | | the parts |

**Areas**:

| Offset | Type | Meaning |
|---|---|---|
| 350 | u16 | 1 if it has a filling |
| 352 | u16 | colour of the filling |
| 354 | u16 | hatching: 0 none, 1 single, 2 crossed |
| 356 | u16, u16, u16 | colour and width of the lines, and the clear space between them |
| 362 | i16, i16 | their angles |
| 368 | u8 | small symbols: 0 none, 1 in rows, 2 with every other row shifted |
| 370 | u16, u16, i16 | width and height of a place, angle |
| 378 | u16 | length of the parts in units of 8 bytes |
| 380 | | the parts |

**Text**, 588 bytes, and **text along a line**, 440 bytes:

| Offset | Type | Meaning |
|---|---|---|
| 348 | 32 bytes | name of the font |
| 380 | i16, i16, i16 | colour, size in tenths of a point, weight: 400 or 700 |
| 386 | u8, u8 | 1 for italic, then the character set, 0 in version 6 |
| 388 | i16, i16 | space between letters and between words |
| 392 | i16 | 0 left, 1 middle, 2 right, 3 justified. Along a line, 3 spreads the letters over the whole line |

A text along a line goes on at 394 with its second font. Any other text has these first, and its second font at 542:

| Offset | Type | Meaning |
|---|---|---|
| 394 | i16 | distance of the lines, in percent |
| 396 | i16, i16, i16 | space after a paragraph, indent of its first line and of the others |
| 402 | i16, 32 i32 | number of tabs, and their places |
| 532 | u16, i16, i16, i16 | line below the text: 1 for on, colour, width, distance |

The second font is the same text once more, moved a little. With a colour lower in the table it looks like a shadow. It takes 46 bytes: u16 1 for on, 32 bytes of name, then i16 colour, size, weight, u16 italic, and i16 distance in x and y.

**Rectangles**, 416 bytes:

| Offset | Type | Meaning |
|---|---|---|
| 348 | i16, i16, i16 | colour, width of the line, radius of the corners |
| 354 | u16 | grid: 0 none, 3 with cells numbered from the top, 7 from the bottom |
| 356 | i16, i16 | width and height of a cell |
| 364 | i16 | number of cells at the end that get no number |
| 366 | 4 bytes | the text in those |

The maker gives 1 for the grid and 2 for numbers from the bottom. In files of version 6.10 the bit for "from the bottom" is 4, and 2 is there in every grid. What 2 does isn't known. Cells are counted from the left, row by row.

### Settings

1080 bytes in version 6, and more in later ones.

| Offset | Type | Meaning |
|---|---|---|
| 0 | 2 i32 | middle of the screen, shifted like a point |
| 8 | f64 | grid on paper, mm |
| 16 | 4 i16 | tool, drawing tool, editing tool and symbol in use |
| 24 | f64 | scale of the map, 5000 for 1:5000 |
| 32 | f64, f64 | real-world coordinates of the point 0,0, in m |
| 48 | f64 | their angle, degrees |
| 56 | f64 | real-world grid, m |
| 64 | f64, 12 × 40 bytes, i32 | GPS angle, points and their number, by the maker |
| 556 | f64, f64 | scale of a draft in x and y |
| 572 | 2 i32 | place of the template, a picture to draw over |
| 580 | 256 bytes | its whole path |
| 836 | u16, i16, f64 | 1 if there is a template, its dots per inch, its angle |
| 864 | 4 i32 | print window |
| 888 | f64 | print scale |
| 924 | f64 | zoom of the screen, 4 for 4X. At 0 it opens at 4X |

A scale below 1 doesn't last: OCAD opens a map of 1:0.5 as 1:10000. It took 1, 1.5, 25.4 and everything up to 10,000,000.

A point x, y in mm on paper is in the real world at

    X = offset X + scale / 1000 * ( x * cos a + y * sin a)
    Y = offset Y + scale / 1000 * (-x * sin a + y * cos a)

### How lines and areas are drawn

Read from the EPS files, for a reader that wants the same picture:

- A length along a line isn't measured exactly. For each straight piece the program takes the longer of its width and height and half the shorter. A piece of 6 by 4 counts as 8, and is 7.21 long. So dashes on slanted lines come out up to a tenth shorter than on level ones. This was found from the numbers and isn't in the maker's text. A curve is measured as four chords in this way, and between their ends it's even.
- A corner mark begins the pattern of dashes anew. A line with a pattern has a whole number of gaps between two corners. The gaps keep their length and the dashes are stretched or shrunk, all by the same factor.
- With L for the length so measured, the number of gaps is round((L - 2 * end length + main length) / (main length + main gap)). The edges of a double line have at least one dash, and round(L / (dash + gap)) of them. They are worked out on the middle line and then moved out at right angles, with a mitre at each corner between. An edge that the scissors removed is left out from point to point.
- The second gap lies in the middle of each dash, and the gap at 366 in the middle of the first and last one. In the one example where the least number of gaps had to be forced on a short piece, both were left out.
- Main symbols stand in the middle of the gaps. If there are no gaps, the dash lengths are the distances between the symbols. Second symbols stand between them.
- Symbols that shrink do so in even steps, and their distances shrink with them. On a line with corners this happens only in the first and last piece. Their number is that of a plain line whose L is divided by the mean of the largest and smallest size, and each distance is in proportion to the mean size of the two symbols at its ends.
- A corner symbol is stretched across the bend, like the point of a mitre.
- A pointed end is two thirds as wide in the middle of the point as at its foot. The plain part of such a line has round ends.
- The edges of a double line lie outside its filling.
- Hatching and small symbols are placed from the point 0,0 of the map, turned by their angle. So they run on from one area to the next. The small symbols themselves stay upright. In shifted rows, every odd row from 0,0 is moved by half a width.
- The grid of a rectangle has round(size / cell) cells each way. Its lines are two thirds as wide as the frame. The numbers are bold Arial, two thirds as large as the cell is high, 0.13 of their size from its left side, with the baseline 0.863 of their size below its top.
- On the screen, a colour is 255 * max(0, 1 - ink - black) for red, green and blue, with cyan, magenta and yellow for the ink.
- The EPS cuts the filling of a long road in pieces, and a closed line has one piece that lies over the first.

Texts, for Arial, with em for the size of the font:

- The point of a text is on its first baseline. The top of a box is 1.023 em above the first baseline of its text, and the bottom is 0.212 em below the last.
- The space between letters is in percent of the width of a space. It follows each letter, the last one too.
- The distance of the lines is in percent of an em. A line below the text moves the next line down by its distance and its width.
- A justified line that isn't the last of its paragraph gets the rest of the width in its spaces.
- The second font has its letters where those of the first are.
- Along a line, each letter stands on the line where it begins, and is turned like the line is at the middle of the letter. Spread letters have (L - width of the text) / (letters - 1) more between them, and here L is the real length.

### Checks

- Order: in all 27 EPS files with shapes the colours follow the rows of the table from the last to the first. In 157 places where one object follows another in the same colour, it's the later one in the index, 13 times with a lower symbol number.
- Shapes: 692 lines, dots, fillings and points of points, lines and symbols on lines were worked out from the maps. 690 agree with the EPS, straight ones to 0.03 mm and curved ones to 0.11. The other two are one dash round a corner of a curve, 0.12 mm off, in two maps. The plain fillings of areas agree in size, with their holes, and the hatching lies on the grid through 0,0 to 0.02 mm.
- The box in the index is right by the extent for all 280 objects of the samples and the drawn maps, with texts and objects without a symbol as said above.
- Every point, line and area symbol has exactly the length that its head gives.
- Six real-world points agree with what the program showed, or with its DXF.
- 186 symbols of two sets were drawn from their numbers and put beside the small pictures. They agree in form and colour, apart from the settings that weren't drawn.

## Open questions and notes

- Bit 2 in the grid of rectangles
- Versions 7 and 8 weren't seen as such. No map of a whole area in version 6 was found
- Where the program breaks a text into lines depends on the widths of its font, so another font gives other lines
- Where the scissors left a very short curve at the end of a road, its edges begin up to 0.2 mm from where the curve says
- The most points in an object. Lines of 2000 points opened and were saved again. More weren't tried

## Sources

- The maker's description, linked above
- [OpenOrienteering Mapper](https://github.com/OpenOrienteering/mapper), names and order of the fields, read December 2026
- Samples on DiscMaster, and maps drawn in OCAD 6.10, looked at December 2026
