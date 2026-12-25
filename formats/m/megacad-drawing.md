---
id: megacad-drawing
name: "MegaCAD drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["prt", "pr", "mac"]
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
needs: ["date"]
---

# MegaCAD drawing

Drawings from MegaCAD, a CAD program by Megatech Software, a company founded in Berlin in 1985. It is mostly used for mechanical engineering and building.

## How to recognise it

The file starts with the text `MegaCad` and two digits, then a 0: from `MegaCad08` to `MegaCad12`. Older files start with `Struktur1`, `struktur2`, `struktur3`, `Vers 2.10` or `Vers 3.10`. The extension is usually `.prt`, which many other CAD programs use too. A symbol has the same layout and the extension `.mac`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `Struktur`, `Vers` | before 09 | no names of layers and groups, the records begin at 444 | the files |
| 08 | one file | layout as 09 | the files |
| 09 | in files from December 1992 on | | the files |
| 10 | in files from 1994 on | layout as 09 | the files |
| 11 | in files from 1995 on | texts and dimensions name their font, and the numbers of a text have another order. MegaCAD 1.5 Lt writes it | the files |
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
- 62 drawings and 12 symbols that come with MegaCAD 1.5 Lt in its Polish edition, of versions from `Struktur1` to 11

## Original software

- [megacad.de](https://www.megacad.de/): the current program
- Trial and full versions are on some of the magazine discs that hold the samples

## Related formats

None recorded yet.

## Technical specification

No description of the bytes was found. This was worked out from three sets: 56 files from DiscMaster, the 74 drawings and symbols that come with MegaCAD 1.5 Lt (24 of the 56 are among them), and 35 drawings and symbols that were made in that program for this page, with known contents. In versions 08 to 11 the records fill the file to its last byte in all of them except one, `WAERME.PR`, which looks damaged in its middle. For the drawings made for this page the program also wrote a DXF. All of their lines, circles, arcs and points, and the 238 lines of their hatches, agree with it. The program was not taken apart.

Numbers have the low byte first. x points right and y up. A number with a point is a 4-byte float, or an 8-byte float in version 12. **Coordinates are always in millimetres**, whatever the unit and the scale. Angles are in radians, anticlockwise, except in a hatch. Letters are in code page 850, in Polish files in 852 or the Mazovia code page.

### Start of the file

| Offset | Type | Meaning |
|---|---|---|
| 0 | | `MegaCad` and the version |
| 10 | u16 | 432, the length of the settings |
| 12 | 33 × 4 bytes | style for new objects of each type |
| 144 | 4 f64 | box around all objects |
| 274 | u8 | unit: 0 inch, 1 mm, 2 foot, 3 cm, 4 yard, 5 m, 6 a scale of the user's own |
| 276 | u8 | decimals shown |
| 278 | f64 | the user's own scale, in millimetres for each 1 that is typed. Only used when the unit is 6 |
| 380 | 32 bytes | which of the 256 layers are shown, a bit for each, the lowest first |
| 412 | 32 bytes | the same for the 256 groups |
| 444 | | u16 length, then the names of the layers |
| next | | u16 length, then the names of the groups |
| next, only in version 12 | | u16 length, probably four views, then 4 bytes |

A list of names has a byte with the number of the layer, then its name and a 0. Layers without a name are not in it.

The unit and the scale only change what is typed and shown, such as the number of a dimension. In a drawing with cm, a line of 100 mm has a dimension of 10.

**With unit 6 the millimetres are those on the paper**, and the size that was typed is the stored size divided by the scale. A house with the scale 20 was typed in metres, so it is stored at 1:50. A machine typed in millimetres at 1:10 has 0.1. The file doesn't say which unit the user had in mind. This rule fits all 1,190 dimensions in five drawings. A sixth has only one dimension, typed over, and its value doesn't fit. With another unit the scale stays in the file and does nothing: five drawings in mm or cm have 0.01 or 2 there, and 608 of their 617 dimensions fit the unit alone. The other 9 are in a symbol placed at 5.

### Records

The rest of the file is one record after another.

| Offset | Meaning |
|---|---|
| 0 | u16 type. 32 is added to the shapes of a placed symbol, and to its first record |
| 2 | u8 line style from 1 in the low four bits, and the pen less 1 in the high four, so 1 to 16 |
| 3 | u8 colour in the low four bits, and the line width, 1 to 8, in the high four |
| 4 | u8 layer |
| 5 | u8 group number |

An object is in one layer and one group. That byte is all there is of a group.

In versions 8 to 11 the data starts at 6. In version 12 there are 2 more bytes first, except in types 13 and 21.

| Type | Object | Data |
|---|---|---|
| 0 | first record of a symbol file | handle point x, y; u16 length; texts for lists of parts |
| 1 | text | below |
| 2 | point | x, y |
| 3 | line | x, y, x, y |
| 4 | circle | x, y, radius |
| 5 | arc | x, y, radius, start and end angle |
| 6, 7, 8 | dimension along x, along y, along the line | below |
| 9 | dimension of an angle | the same size as 6 |
| 10 | diameter with extension lines | the same |
| 11 | radius, diameter or chamfer, often with a pointer | the same |
| 12 | text with a pointer, in a frame | the same |
| 13 | curve | u16 number of points; x, y of each |
| 14 | hatching, finished lines | distance, angle, u16, u16 number of rows. Each row: u16, u16 number of lines, x, y, x, y of each |
| 15 | text of several lines | as 1, with a 0 between the lines |
| 16 | placed symbol | below |
| 18 | hatching, its outline | below. A record of type 21 with the lines follows |
| 19 | ellipse | x, y, two radii, angle |
| 20 | part of an ellipse | as 19, then start and end angle |
| 21 | finished lines | u16 number; x, y, x, y of each |
| 22 | outline or line of several pieces | u16 number of points; then as in 18 |
| 23 | placed picture | 4 f64 with its box, then the path of the picture in 128 bytes. Seen in one drawing |

A curve keeps only its finished points, and not the points that the user clicked.

### Text

A text has 12 numbers. Their order depends on the version:

| 8 to 10 | 11 and 12 | Meaning |
|---|---|---|
| 7th, 8th | 1st, 2nd | lean of the letters, π/2 when they are upright, and direction of the text |
| 9th to 11th | 3rd to 5th | width and height of a letter, and the space between |
| 12th, always 0 | 6th | line spacing divided by 1.6; 1 as a rule |
| 1st, 2nd | 7th, 8th | x, y |
| 3rd, 4th | 9th, 10th | a vector along the text |
| 5th, 6th | 11th, 12th | a vector in the direction of the letters. In version 11 it is 1.6 times the height |

In versions 8 to 10 they start at 6, and u16 font, u16 length with the 0, and the text follow. In version 11 they start at 42. Before them are the name of the font file in 32 bytes and two u16; after them are u16 letters in the longest line, u16 number of lines, u16 length, and the text at 96. The second u16 before the numbers has a bit for each style: 100 italic, 200 struck through, 400 underlined, 800 bold, 1000 letters below each other, in hexadecimal. In version 12 the font's name comes after the numbers, the length is at 144 and the text at 146.

In version 11 the letters stand 0.3 of their height above the stored place, at a right angle to the text. The DXF gives that point for all 18 texts made for this page. A text with its letters below each other becomes one text for each letter in the DXF, 1.6 times the height apart.

### Dimension

| Part | Version 11 | Versions 8 to 10 |
|---|---|---|
| four points | at 6 | at 6 |
| sizes, the last of them the measured value | 6 floats | 4 floats |
| text, as in type 1 up to its 12 numbers | font and numbers | numbers |
| switches | 6 bytes | 4 bytes |
| texts | u16 length; the number, the upper tolerance, the lower tolerance and more, each with a 0 | the same |

| Type | The four points |
|---|---|
| 6, 7, 8 | the two measured points, the two ends of the dimension line |
| 9 | end of one side, end of the other, start of the arc, centre |
| 10 | two ends of the diameter, two ends of the dimension line |
| 11 | centre or far point, point on the circle, then the pointer |
| 12 | the place it points to, then the pointer |

The texts are such as `105`, `H7` or `112`, `±0.1`. The sign for a diameter is the letter ED.

**Show the stored text, and take the size from the points.** The number is stored as text and as a value, and neither has a link to the shape. After a drawing was made twice as large, a dimension of 80 mm still said 40. The same happens to a part that is placed as a symbol with a scale. The scale is in the symbol's record, so the real size of such a part can be worked out. One drawing in mm has 634 dimensions in symbols placed at 0.4, and 625 of them are 0.4 of their number. The other nine are at 0.8, probably details drawn twice as large. 56 loose ones in the same drawing are at 0.4 too, with nothing that tells why. In the found files a number can also be typed over, such as `ca. 1600` for 1585.5. The fourth of the switches has a bit for that, 40 in version 11 and 02 in 8 to 10, in hexadecimal. Without the bit the text fits the value in 4,933 of 5,165 dimensions. Of the other 232, 202 are in one drawing in metres, which writes sizes below 1 m in centimetres: 0.875 is `87` and a raised 5.

By the notes from the program, the third switch has the kinds of the two arrow heads, three bits each: 1 filled, 2 hollow, 3 slash, 4 open, 5 circle, 6 bar.

Type 12 is used for labels with a pointer, such as the names and numbers of parts, for tolerances of form and place, such as `0.011` and `A`, and for the letter that marks a reference edge. The frame is made of letters FF.

**A DWG from the program has the number of a dimension only in its drawn block.** This was read in three drawings of a bush, written for AutoCAD 12 by MegaCAD 1.5 Lt. The records of all 16 dimensions have no text of their own. The sign for a diameter and the tolerances are only letters in the block as well, and the style of the dimension has its tolerances off and at 0. So a program that draws the block shows the same as MegaCAD, and one that measures again doesn't. MegaCAD's own converter measures again: the 40 over 80 mm comes back as `80.00`, and the tolerances are gone. A diameter of 16 with a pointer is written as a radius, with its two points 16 apart, and comes back as `R16.00`. The DXF has no dimensions at all, only blocks of lines and texts, and there the 40 stays.

### Placed symbol

A record of type 48, which is 16 and 32: scale, angle, x, y of the handle point, more values that are mostly 0, then u16 length at 102 (192 in version 12) and texts. The first text is the symbol's file, mostly with its whole path. The others are a name and a value with a `:` between, for lists of parts: name, type, catalogue number, material, price, maker, weight, remarks. The scale can be negative, probably for a mirrored symbol.

**The shapes of the symbol follow, finished, turned and scaled**, each with the 32 in its type. So the drawing is whole without the symbol file. Take the shapes from there and not from the place in the record: when part of a drawing was stretched, the shapes of a symbol moved by 30 mm and its record kept the old place.

The path can hold names of folders from the user's computer. A converter shouldn't copy it without asking.

### Outline and hatch

The record of type 18 has 8 floats first: a box, the base point of the pattern, the scale of the pattern, and its angle **in degrees**. Then 8 bytes of text such as `TYP12` for the pattern, and u16 number of points at 46.

Each point has a float, then x, y. `FF FF FF FF` in place of the float starts a new outline, such as a hole. 0 is a straight line from the point before. Any other value is an arc, and the value is its height above the straight line, **negative when it runs anticlockwise** and positive when it runs clockwise. That was checked in the found files too: where a straight piece follows an arc smoothly, 1,487 of 1,554 cases fit.

The hatch has an outline of its own, with no link to the lines around it.

### Older files

In files with `Vers`, the records begin at 444 and are as in version 9. In `struktur2` and `struktur3` the type is one byte, and it is followed by one more byte at the end of the 6. Type 0 has 14 bytes and only the handle point, and type 16 has 6 and nothing else. The type can have C0 added, which wasn't worked out. 16 of 19 such files were read to the end. The others are a `Struktur1` drawing, a `struktur3` with dimensions, and a `Struktur2` with a text.

## Open questions and notes

- Not known: most of the values in a placed symbol, the other switches of a dimension, some settings and the views in version 12
- The program can also keep many symbols in one library, `.mtl`, which starts with `MEGALIB`. It wasn't looked at
- In some files the number of many loose dimensions doesn't fit the distance of their points, for example 1.5 times the number in 100 of 114. The parts were probably scaled after they were drawn
- Versions after 12 were not seen
- `.prt` files of the 3D program were not seen. The 3D pictures in the samples are flat lines

## Sources

- <https://en.megacad.de/en/company/megatech-software-gmbh.html>
- Date and versions: the dates of the files on DiscMaster
- Drawings made in MegaCAD 1.5 Lt for this page, December 2026
