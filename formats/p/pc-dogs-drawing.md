---
id: pc-dogs-drawing
name: "PC-DOGS drawing"
also_known_as: ["DOGS drawing", "PC DOGS compressed drawing"]
kinds: ["vector"]
extensions: ["cps"]
mime_types: []
platforms: ["DOS"]
developers: ["PAFEC Ltd."]
first_released: "<=1988"
date_basis: "sourced limit: the date that version 3.1B shows"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "versions"]
---

# PC-DOGS drawing

Drawings of PC-DOGS, a program for flat technical drawing under MS-DOS. PAFEC in Nottingham made it as the small version of DOGS, its drawing program for larger computers.

A drawing comes in two forms with the same numbers in them:

| File | What it is |
|---|---|
| `NAME`, normally with no extension | the program's own drawing, binary |
| `NAME.CPS` | the same as text, for sending to other computers. The program calls it compressed |

## How to recognise it

There is no signature.

- The binary drawing is a multiple of 2000 bytes long. All its numbers are i32, low byte first. In version 3.1 the 1st is 310, the 3rd is 61 and the 12th is 500, so it begins with the bytes `36 01 00 00`
- A `.CPS` has only printable ASCII and lines of at most 80 characters, which end in CR LF. A line shorter than that ends in `~`

`.cps` is used for other things too, such as [Westwood's pictures](../w/westwood-cps.md).

## Versions and variants

Only version 3.1B was looked at. The program gives its date as 29 January 1988. The larger DOGS probably wrote the same kind of text. A batch file for converting its `.CPS` files comes with the program, and only changes the version from 3206 to 320. It also says that the letters can come out wrong if a file is from a VAX or Prime, and that a setting puts that right. None of those files was seen.

## What opens it

No open reader was found. PC-DOGS (closed) reads and writes both forms. The free edition also reads DXF and writes plot files, but no DXF.

## Documentation

No description of the files was found. The manual comes with the program and is about using it.

## Samples

Two drawings of the maker come with the program, as `.CPS`. The layout was worked out from 46 known drawings in both forms. A second reader, written from the description below, takes all of them and the two of the maker to the last number, and lines, arcs and dimensions agree with the program's plot files.

## Original software

- PC-DOGS 3.1B, free edition, on [DiscMaster](https://discmaster.textfiles.com/browse/10594), as `graphics/cad_draw/h129a.zip` and `h129b.zip` on the CD-ROM Libris Britannia. It has only one view to draw in, besides view 0 and one for construction lines

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md), which the program can read

## Technical specification

### Numbers

Everything is i32, low byte first, and there are no fractions. A length is in 1/100,000 mm **on the paper**, from the lower left corner, with y up. The scale is already in it: 100 mm at 1:2 is stored as 50 mm. So real size = stored size × scale, except for text.

Angles go anticlockwise, in millionths of a degree for the sweep of an arc and in ten-thousandths for a text. A sweep can be a little off, such as 90,000,008.

Text has four letters to a number, the first in the lowest byte, filled up with spaces. B0 is the degree sign, F9 the diameter sign, and `*` stands for ±.

The file is made of blocks of 500 numbers. Below, blocks and numbers are counted from 1.

### Block 1, the header

| Number | Meaning |
|---|---|
| 1 | version, 310 |
| 4 | 1 if it was closed properly, 2 while it is open or after a crash |
| 6 | unit: 0 cm, 1 m, 2 mm, 3 inch, 4 foot. It is only for typing and for the numbers in dimensions |
| 7, 8 | width and height of the paper |
| 13 | next free data block |
| 19 | last data block of view 0 |
| 43 to 50 | the drawing's own line type 7: dash and gap in turn, repeated until all eight are used |
| 51 | their sum |
| 52 to 60 | line type 8 in the same way |
| 61 to 100 | first data block of views 1 to 40, or 0. View 40 is the one for construction lines |
| 101, 500 | go up by 1 each time the drawing is opened. 500 starts at 1 |

So a drawing that was only looked at isn't the same file any more. Number 9 is an eighth of the height of the paper plus 1, and 17 is 5 for 4 tiles and 17 for 16, but 1 for a single one. The other numbers are the same in all drawings seen, and aren't understood. Neither is block 2.

### Blocks 3 to 6, the views

40 records of 50 numbers.

| Number | Meaning |
|---|---|
| 5, 6 | width and height |
| 7, 8 | scale, such as 1 and 2 for 1:2 |
| 9, 11 | number of tiles across and up |
| 10, 12 | width and height of a tile |
| 15 to 30 | last data block of each tile |
| 50 | number of the view |

View 0 has no record here. Its objects begin in data block 2.

**Tiles.** A view can be cut into up to 4 by 4 tiles, so that the program has less to read when it zooms in. Each tile has a chain of data blocks of its own, and the first blocks of the tiles follow one another, from left to right and then up. An object is in one tile only, also when it runs into others. So all tiles together are the drawing, and the ones in sight aren't enough. A line is in the tile of one of its two ends. That holds for all 155 loose lines in the maker's two drawings, but no rule was found for which end.

### Data blocks

Data block n is block n + 5 of the file.

| Number | Meaning |
|---|---|
| 1 | its own number |
| 2 | first free place, 7 when it is empty |
| 3 | next data block of the chain, 0 for the last |
| 4 to 6 | 0 |
| 7 on | records, each a multiple of 6 numbers and never running over into the next block |

The first number of a record, without its sign:

| Bits | Meaning |
|---|---|
| 0 to 2 | pen, 1 to 7. 0 is construction, which isn't plotted |
| 3 to 5 | line type of a line or arc. For texts and dimensions, how many numbers of the last six are in use. For symbols, the kind |
| 6 | underlined text |
| 7 to 11 | length of the record in sixes, minus 1 |
| 12 on | 1 line, 2 arc, 3 text, 4 dimension, 5 group |

**If the first number is negative, the object was deleted.** Everything else in it stays, until somebody compacts the drawing. A changed object is mostly deleted and written again at the end. **A deleted group takes its members with it, even if they aren't marked themselves.** When a symbol is made into another one, only the old header gets the minus sign. The header says how many records after it are its members, and a reader has to skip those too. The program drops them when it compacts the drawing.

Line types:

| Type | Look |
|---|---|
| 0 | solid |
| 1 | short dashes, repeated every 4 mm |
| 2 | chain, every 14 mm |
| 3 | long dashes, every 8 mm |
| 4 | a zigzag 4 mm long and 1.3 mm up and down after every 20 mm |
| 5, 6 | the drawing's own types 7 and 8 |
| 7 | wavy, as arcs of 45.8 degrees that are 1.92 mm across |

These lengths come from the plotter output. On the screen the dashes look like 2 and 2 mm, 8, 2, 2 and 2 mm, and 6 and 2 mm. That is measured on dots 0.7 mm apart, so take it as a good guess.

### Line, arc and text

**Line:** 2 is 0. 3 to 6 are x and y of both ends. A line with pen 0 that is 1 long in both x and y is a construction point.

**Arc:** 2 is the sweep, 360,000,000 for a circle and negative for clockwise. 3 and 4 lead from the start to the centre. 5 and 6 are the start. There are no other curves: the program makes a smooth curve from arcs, and nothing says that they belong together.

**Text:**

| Number | Meaning |
|---|---|
| 2 | -(16,777,216 + angle × 10,000), with 4,194,304 added for slanted letters and 8,388,608 for a property of a symbol |
| 3, 4 | lower left corner, also when the text is centred or right-aligned |
| 6 | height |
| 7 | 0 left, 1 centred, 2 right |
| 9 on | the letters |

A letter takes 6/7 of the height. There is only one font, and it's in the program.

### Dimension

It has finished places, and its number only as text. Nothing says which object it measures, or whether somebody typed the text. A tolerance is part of the same text, such as `80*0.1` for 80±0.1.

| Number | Meaning |
|---|---|
| 2 | as for a text, but 4,194,304 is for a radius or diameter and 8,388,608 for an angle |
| 4 | height of the text |
| 7 to 20 | seven points |
| 21 on | the text |

| Point | Length | Radius, diameter | Angle |
|---|---|---|---|
| 1 | start of the first arrow line, mostly the middle | the same | two sweeps, one for each arrow |
| 2 | tip of the first arrow | tip of the first arrow | tip of the first arrow |
| 3 | start of the second arrow line | tip of the second arrow | from point 2 to the centre |
| 4 | tip of the second arrow | start of the line to the text | tip of the second arrow |
| 5 | lower left corner of the text | the same | the same |
| 6 | start of the first projection line | bend of the line to the text | point 2 again |
| 7 | start of the second one | end of the line to the text | point 4 again |

An arrow head is 4 mm long and 1 mm wide. Projection lines run 3 mm past the arrow. A text at -1,000,000,000 is nowhere, which is how a single arrow is stored.

### Group

A header, and then its members as ordinary records. Number 2 says how many records follow. They can run on into the next block of the chain. Number 4 is the end of the last one: 100 × data block + number of the last six in it.

- **Hatching** has 0 in bits 0 to 2. It is only finished lines, already cut at the holes. The outline, angle and distance aren't stored
- **Symbol** has 2 there, or 3 for a linked one. Numbers 7 to 12 are the points that the user gave, and 16 to 18 the name in 12 letters. The members are already moved, turned, scaled or mirrored, so no symbol file is needed

A property is a text in a symbol with its mark in number 2, such as `PART=BOLT`.

### `.CPS`

The same numbers in the same order, with the number of blocks in front. They are written in base 95, and a digit is the character's code minus 32. The first digit d says what follows:

| d | Meaning |
|---|---|
| 0 to 26 | five characters, positive, the first digit is d |
| 27 to 40 | three characters, positive, the first digit is d - 27 |
| 41 to 67 | five characters, negative, the first digit is d - 41 |
| 68 to 81 | three characters, negative, the first digit is d - 68 |
| 82 to 89 | two characters, that many zeros, the first digit is d - 82 |
| 90 to 93 | 1 to 4 zeros |

A number never runs over the end of a line. A `~` at the end of a line that is shorter than 80 characters is left out. In column 80 it can be the last digit of a number.

## Open questions and notes

- Number 5 of a dimension, 192 in all 31 known ones and 0 in all 38 of the maker's
- Block 2, and the numbers of the header that aren't in the table
- Which of its two ends decides the tile of a line
- The files of symbols, which hold the same kind of records, and the archives
- Drawings of the larger DOGS and of other versions
- The marks for symbols of different kinds (flexible, defined, fixed, skew) come from the program's menus, and a reader doesn't need them

## Sources

- <https://discmaster.textfiles.com/browse/10594>
- Experiments with version 3.1B, and its plot files and plotter output
