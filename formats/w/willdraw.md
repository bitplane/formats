---
id: willdraw
name: "WillDraw drawing"
also_known_as: ["DRW", "WIL"]
kinds: ["vector"]
extensions: ["drw", "dr"]
mime_types: []
platforms: ["DOS"]
developers: ["Will C. Hatcher"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["second reader"]
---

# WillDraw drawing

Drawings of WillDraw, a shareware drawing program for DOS with animated icons. A drawing is kept as a list of steps in the order in which they were drawn, so the file is easy to read.

## How to recognise it

The letters `WD` at the start and `W2` at offset 15. The size is a multiple of 15 bytes.

## Versions and variants

- Version 1.0 of 1993 is the only one found
- `OPENING.WIL`, the title picture of the program, isn't a drawing but a picture in the form of [BGI images](../b/bgi-image.md). See below

## What opens it

| Program | What it does |
|---|---|
| WillDraw (DOS, closed) | makes and opens the drawings |

## Documentation

No description by the maker was found.

- [`MANUAL.DOC`](http://cd.textfiles.com/graphics16000/MSDOS/EDITORS/WILLDRAW/MANUAL.DOC): how the program works. It says that each step is saved as it is drawn

## Samples

- [`EXAMPLE.DRW`](http://cd.textfiles.com/graphics16000/MSDOS/EDITORS/WILLDRAW/EXAMPLE.DRW), [`EXAMPLE2.DR`](http://cd.textfiles.com/graphics16000/MSDOS/EDITORS/WILLDRAW/EXAMPLE2.DR), [`OPENING.DRW`](http://cd.textfiles.com/graphics16000/MSDOS/EDITORS/WILLDRAW/OPENING.DRW) and [`NONAME.DRW`](http://cd.textfiles.com/graphics16000/MSDOS/EDITORS/WILLDRAW/NONAME.DRW), from the folder of the program on the disc Graphics 16000

## Original software

- [WillDraw 1.0](http://cd.textfiles.com/graphics16000/MSDOS/EDITORS/WILLDRAW/) (1993), unpacked and as a ZIP file, in the copy of the disc Graphics 16000 at textfiles.com
- [Graphics 16000](https://archive.org/details/graphics-16000), the whole disc at the Internet Archive

The program was not run for this page.

## Related formats

- [BGI image](../b/bgi-image.md): title picture and icons
- [BGI stroked font](../b/bgi-stroked-font.md): the letters

## Technical specification

No description was found. This was worked out from four drawings and a temporary file of the program. All of their records can be read, and the drawings look right.

The file is a row of records of 15 bytes: two letters, 12 bytes of data and one byte that isn't used. Whole numbers are 16 bits with the low byte first. Coordinates are `Real` numbers of Turbo Pascal, two in a record:

| Byte | Meaning |
|---|---|
| 0 | exponent plus 129; 0 means that the number is 0 |
| 1 to 5 | fraction, low byte first, with a hidden 1 in front. The top bit of byte 5 is the sign |

The y axis points up.

| Letters | Data |
|---|---|
| `WD` | smallest x and y of the page |
| `W2` | largest x and y, for example 639 and 464 |
| `SC` | whole number: colour from now on, 0 to 15 |
| `FP` | whole number: fill pattern from now on |
| `LS` | three whole numbers: line style, pattern and thickness (1 or 3) |
| `LI` | line: first point here, second point in the next record |
| `RE` | rectangle: two corners in the same way |
| `CI` | circle: centre here, a point on the edge in the next record |
| `PO` | whole number n: a line through many points. n + 1 records with one point each follow |
| `TX` | text, see below |
| `FI` | a point that belongs to the step before, where the shape is filled |
| two spaces | a point or text that belongs to the step before, not filled |

The files begin with `WD`, `W2`, `SC`, `FP` and `LS`.

A filled shape with n corners has its first point twice. `TX` has the font first, then the direction and the size, and the length of the text as its last whole number. The next record has the place. Then come records with up to 12 letters each, as Pascal strings.

**Title picture and icons.** `OPENING.WIL` has 180,000 bytes: three records of 60,000. Each begins with a [BGI image](../b/bgi-image.md) of 591 pixels across and 142, 142 and 141 down, and the rest of the record is unused. One below the other they make the title picture. An icon file `.BLK` (3,224 bytes) has four such images of 40 × 40 pixels, one after the other. They are the steps of the movement. Two icon files and the title picture were unpacked for this page.

## Open questions and notes

- The other numbers in `TX`, and which numbers stand for which font. The program uses the `.CHR` fonts of Borland's graphics library

## Sources

- Date: [`MANUAL.DOC`](http://cd.textfiles.com/graphics16000/MSDOS/EDITORS/WILLDRAW/MANUAL.DOC)
