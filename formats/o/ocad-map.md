---
id: ocad-map
name: "OCAD map"
also_known_as: ["OCD"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["ocd"]
mime_types: []
platforms: ["Windows"]
developers: ["OCAD AG"]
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

The layout below is of version 6. Mapper's source has versions 7 and 8 much the same, and 9 and later with other tables. Files with symbols and no objects serve as symbol sets.

## What opens it

| Program | What it does |
|---|---|
| [OpenOrienteering Mapper](https://www.openorienteering.org/apps/mapper/) (open) | reads versions 6 to 2018 and writes 8 to 12, by its own page |
| [ocad2geojson](https://github.com/perliedman/ocad2geojson) (open) | reads versions 10 and later |
| OCAD (closed) | the original program |

## Documentation

- The structures in the source of Mapper, [`ocd_types.h`](https://github.com/OpenOrienteering/mapper/blob/master/src/fileformats/ocd_types.h) and [`ocd_types_v8.h`](https://github.com/OpenOrienteering/mapper/blob/master/src/fileformats/ocd_types_v8.h)

## Samples

- 9 files of version 6, with symbol sets for orienteering, city, hiking and geological maps, and two small maps, in [`ocad6fi.exe`](https://discmaster.textfiles.com/browse/33285/Mikrobitti%20Huvi%20%26%20Hy%C3%B6ty%202005%20Hy%C3%B6ty.iso/paketit/ocad61.zip/ocad6fi.exe). Their extension is `.oc_`, and they are packed

## Original software

- OCAD 6 in Finnish, in the same file

## Related formats

None recorded yet.

## Technical specification

From the structures in Mapper, checked on the samples of version 6. All nine were read, and the symbols were compared with the small pictures that the program keeps of them.

Numbers are little-endian. Text is a byte with the length and then a fixed number of bytes. Lengths are in 1/100 mm on paper, angles in tenths of a degree.

### Head

| Offset | Type | Meaning |
|---|---|---|
| 0 | u16 | 0x0CAD |
| 2 | u16 | kind of file |
| 4 | u16, u16 | version and subversion |
| 8 | u32 | first block of the index of symbols |
| 12 | u32 | first block of the index of objects, 0 for none |
| 16 | u32, u32 | place and size of the settings |
| 24 | u32, u32 | place and size of a text about the map |
| 48 | u16 | number of colours |
| 50 | u16 | number of printing inks |
| 72 | 256 × 72 bytes | colours |
| 18504 | 32 × 24 bytes | printing inks: 16 bytes of name, then the parts of four colours, frequency and angle of the screen |

A colour is its number as u16, 2 bytes, the parts of cyan, magenta, yellow and black as bytes from 0 to 200, a name in 32 bytes, and 32 bytes for how much of each ink it takes.

### The order of colours is the order of drawing

This is what a reader must know first. Objects are not drawn in the order of the file. The whole map is drawn colour by colour, from the last colour in the list to the first, and the first is on top. A street of two black lines and a white filling uses two colours, so at a crossing the fillings of both streets cover the black lines.

Maps have several colours that look the same and differ in place. In the city set the main street and the main street that crosses above others are the same symbol, except for the numbers of their colours.

It was checked on the small map with the logo of OCAD. Its black lines come first in the file and the green area later. Drawn in the order of the file the outlines of the letters vanish, and in the order of the colours they are there.

### Index blocks

A block begins with the place of the next one as u32, 0 for the last, and has 256 entries. For symbols an entry is the place as u32, 0 if empty. For objects it is 24 bytes: the box as 4 i32, the place as u32, the size as u16 and the symbol as i16.

### Points

Two i32, x and y. The lower 8 bits of each are marks, and the rest is the number.

| Mark | In x | In y |
|---|---|---|
| 1 | first handle of a Bézier curve | corner |
| 2 | second handle | first point of a hole |
| 4 | no line on the left from here | no line on the right from here |
| 8 | | dash point: the middle of a dash is here |

The handles, the corners and the holes are in the samples. The marks 4 and 8 are from Mapper.

### Objects

| Offset | Type | Meaning |
|---|---|---|
| 0 | i16 | number of the symbol |
| 2 | u8 | kind |
| 4 | u16 | number of points |
| 6 | u16 | length of the text, in units of 8 bytes |
| 8 | i16 | angle |
| 32 | | points, then text |

### Symbols

348 bytes come first:

| Offset | Type | Meaning |
|---|---|---|
| 0 | u16 | size of the symbol |
| 2 | u16 | number, times 10: 5011 is 501.1 |
| 4 | u16 | 1 point, 2 line, 3 area, 4 text, 5 rectangle |
| 6 | u8 | 1 for a text along a line, with kind 2 |
| 7 | u8 | 1 if it can be turned |
| 52 | 32 bytes | name |
| 84 | 264 bytes | small picture, 22 by 22 with 4 bits for each point, the bottom row first |

**Parts** are used by points, lines and areas: u16 kind (1 line, 2 area, 3 circle, 4 dot), u16 marks, u16 colour, i16 width of the line, i16 diameter, u16 number of points, u32 0, and the points.

**Points** have a u16 at 348 with the length of the parts, in units of 8 bytes, and the parts from 352.

**Lines** have three things that can be drawn together: a line in the middle, a double line and a frame.

| Offset | Type | Meaning |
|---|---|---|
| 348 | u16, u16, u16 | colour, width and ends of the middle line. No line if the width is 0 |
| 354 | i16, i16 | distance from the start and the end |
| 358 | 5 i16 | length of a dash, of the last dash, gap, second gap, gap at the end |
| 370 | i16, i16 | number of main symbols at a place, and the distance between them |
| 374 | u16 | double line: 0 none, 1 whole, 2 left side with dashes, 3 both sides, 4 the filling too |
| 376 | u16 | 1 if it has a filling |
| 378 | u16, u16, u16 | colour of the filling, left and right |
| 384 | i16, i16, i16 | width of the filling, left and right |
| 390 | i16, i16 | dash and gap of the double line |
| 406 | u16, i16, u16 | colour, width and ends of the frame |
| 412 | 5 u16 | length in units of 8 bytes of the parts for the main symbol, second symbol, corner, start and end |
| 424 | | the parts |

**Areas**:

| Offset | Type | Meaning |
|---|---|---|
| 350 | u16 | 1 if it has a filling |
| 352 | u16 | colour of the filling |
| 354 | u16 | hatching: 0 none, 1 single, 2 crossed |
| 356 | u16, u16, u16 | colour, width and distance of the lines |
| 362 | i16, i16 | their angles |
| 368 | u8 | small symbols: 0 none, 1 in rows, 2 with every other row shifted |
| 370 | u16, u16, i16 | width and height of a place, angle |
| 378 | u16 | length of the parts in units of 8 bytes |
| 380 | | the parts |

**Text** has the name of the font in 32 bytes at 348, then u16 colour, u16 size in tenths of a point, and u16 weight, 400 or 700. More follows, for lines, tabs and frames.

### Checks

- Every point, line and area symbol in the nine files has exactly the length that its head gives, except four texts along a line, which are longer.
- 186 symbols of two sets were drawn from their numbers and put beside the small pictures. They agree in form and colour, apart from the settings that weren't drawn, such as second symbols and the shorter dashes at the end.
- The box in the index of objects is the box of the points, made larger by half the width of the line, for all 30 objects of the two maps.

## Open questions and notes

- The samples have few objects. No map of a whole area in version 6 was found
- The rest of the settings and of the text symbols, and rectangles with numbered cells

## Sources

- [OpenOrienteering Mapper](https://github.com/OpenOrienteering/mapper), names and order of the fields, read December 2026
- Samples on DiscMaster, looked at December 2026
