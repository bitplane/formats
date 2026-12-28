---
id: electric-quilt-project
name: "Electric Quilt project (DOS)"
also_known_as: ["EQ project"]
kinds: ["vector"]
extensions: ["prj"]
mime_types: []
platforms: ["DOS"]
developers: ["The Electric Quilt Company"]
first_released: "<=1993"
date_basis: "sourced limit: the date in the samples, 11 April 1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# Electric Quilt project (DOS)

The "Sketchbook" of The Electric Quilt, a program for designing patchwork quilts. One file holds the fabrics, the blocks with their colourings, and the quilts made from them.

## How to recognise it

The first bytes are `E6 30`, then `EQ-PRJ1` and a zero.

`.prj` is used by many other programs.

## Versions and variants

Only the DOS version is described here, from projects that all carry the date Apr 11, 1993. Later versions run on Windows, and their files were not looked at.

`EQNAMES.PRJ`, in the same folder, is no project. It is the list of their numbers and names.

## What opens it

No open reader was found. The Electric Quilt and its free viewer EQVIEW (both closed) open them.

## Documentation

None was found. The description below was worked out from the samples.

## Samples

- 21 projects by different users in [`dos/equilt`](https://discmaster.textfiles.com/browse/6512/needlecraftplusvolume1.iso/dos/equilt) on the CD Needlecraft Plus Volume 1

## Original software

- EQVIEW is in the same folder

## Related formats

- [ARQ quilt](../b/bernina-arq-quilt.md), for quilting machines. It is another format

## Technical specification

All numbers are single bytes, except where noted. Y goes down.

### Head and sections

The file begins with five texts. Each is `E6`, a letter (`0`, `a`, `b`, `c`, `d`), the text, and a zero: the signature, the name of the project, `EQ` or `The Electric Quilt` padded with spaces, the path of the file, and the date.

Then come eight sections, always in this order, each opened by `E4 E4` and its number. `E4 E4 09` ends the file.

| Section | Holds |
|---|---|
| 1 | 60 bytes, the same in all samples. Probably the colours on offer and their order |
| 2 | fabrics |
| 3 | blocks |
| 4 | names and notes of the blocks |
| 5 | blocks for borders and plain pieces, built like those of section 3 |
| 6 | names and notes for section 5 |
| 7 | quilts |
| 8 | names and notes of the quilts |

A name is `A5`, the number of the thing, and three texts that end with a zero: the name, one that is mostly empty, and a note.

### Fabrics

`E6`, number, `23`, kind, then:

| Kind | Data |
|---|---|
| 1 | one byte, the number of threads *n*, and *n* bytes from 0 to 7. Probably a woven stripe or check |
| 2 | width in bytes, height, and a bitmap with one bit for each dot |
| 3 | width in bytes, height, and four bitmaps, one for each bit of the colour |

The fabrics that come with the program are in `{EQFABS}.CON`, in the same form without a head.

### Blocks

| Bytes | Meaning |
|---|---|
| 2 | `EB EB` |
| 1 | number of the block |
| 1 | 1, or 0 in a block without colouring |
| 1 | number of colourings |
| 1 | unknown, 0 in most |
| 1 | size of the square, 48 to 120, mostly 96 |
| 4 | unknown, 0 in most. Probably settings of the drawing grid |
| 1 | number of lines |
| 1 | number of patches |
| 8 | `23` |
| 4 each | lines: x and y of both ends |
| 2 each | patches: x and y of a point inside the patch |

The outline of a patch is not stored. It is the area around the point, bounded by lines and by the edge of the square.

Each colouring follows as `E1`, its number, a byte, `23 23`, and two bytes for each patch: a colour and a number of a fabric. The colour is two colours of the EGA palette, four bits each; how they are mixed on the screen is not known. The number 0 is probably a plain fabric. `DE` ends the block.

### Quilts

| Bytes | Meaning |
|---|---|
| 2 | `F0 F0` |
| 2 | number of the quilt, and a byte that is often the same |
| 4 | `B3` |
| 1 | layout: 0 straight, 1 on point, which is with the blocks standing on a corner |
| 2 | blocks across and down |
| 7 | probably widths of borders and strips |

Four layers follow, each opened by `FE` and its number. The first is the blocks and the fourth is a border. A layer is one of these:

- `00 00`: empty
- `41`, a kind, a block, a colouring, a turn: the same in every place
- `44`, a kind, and three pairs for block, colouring and turn. The first byte of a pair is 1 if the second counts for every place, or 0 if each place has its own. The values for each place follow, only for the pairs that begin with 0

A turn is a number of quarter turns, clockwise. Kinds 1 and 11 are blocks, 8 and 18 are borders. The number of a block points to section 3 for the first two and, in 695 of 724 places, to section 5 for the borders.

The number of places for *w* by *h* blocks:

| Layer | Straight | On point |
|---|---|---|
| blocks | *w* × *h* | (*w* + 1)(*h* + 1) + *w* × *h* |
| border | 2(*w* + *h*) + 4 | 2(*w* + *h*) + 8 |

The blocks go from left to right and from the top down. On point, rows of *w* + 1 and of *w* places take turns; the first and last row and the ends of the longer rows are the half and quarter blocks at the edge.

## Open questions and notes

- All 21 samples were read to the last byte: 703 fabrics, 414 blocks and 159 quilts. Eleven straight quilts were drawn, and their patterns join up from block to block. No picture made by the program was there to compare
- The order on point was chosen because it makes all 12 such quilts more symmetrical than the other order that was tried
- 29 of 3,517 places name a block that is not in the file; 16 of them have the number 0, probably for an empty place
- The seven bytes in the head of a quilt, the order of the border's places, and layers 2 and 3 are not worked out

## Sources

- `README.DOC` of EQVIEW, in the folder named above
- Layout: worked out for this page from the samples on DiscMaster, December 2026
