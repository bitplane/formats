---
id: baron-baldric-graphics
name: "Baron Baldric graphics"
also_known_as: ["SPR", "CHR", "INT", "OPR", "KEY", "ICO"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["spr", "chr", "int", "opr", "key", "ico", "fnt"]
mime_types: []
platforms: ["DOS"]
developers: ["Manaccom"]
first_released: "<=1992"
date_basis: "sourced limit: the first files of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "documentation"]
---

# Baron Baldric graphics

The pictures of Baron Baldric: A Grave Adventure, a DOS game from 1992 and 1993. All use 256 colours and are inside the game's `.BNK` archives. The `.ICO` files have nothing to do with [Windows icons](../i/ico.md).

## How to recognise it

None of the files has a signature. In the archives, `-ID-` stands in front of each file's name.

## Versions and variants

| Ending | Content |
|---|---|
| `.SPR` | the figures: 115 pictures of 50 × 50 and 50 of 40 × 40 |
| `.CHR` | 140 pieces of 16 × 16 for the levels |
| `.INT`, `.OPR`, `.KEY` | full screens of 320 × 200 |
| `.ICO` | pictures of several sizes |
| `.FNT` | letters of 8 × 8 pixels |

## What opens it

| Program | What it does |
|---|---|
| [pc-baronbaldric-doc](https://github.com/vs-sr-dev/pc-baronbaldric-doc) (scripts and notes, made with the help of AI: its commits name Claude as co-author) | its scripts read the files, and print a figure as text |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- pc-baronbaldric-doc: [sprites](https://github.com/vs-sr-dev/pc-baronbaldric-doc/blob/35710ac2ec3c5c370a3bba4027d56501fa13acf7/docs/09-sprites-and-the-run-list-codec.md), [screens, palettes and fonts](https://github.com/vs-sr-dev/pc-baronbaldric-doc/blob/35710ac2ec3c5c370a3bba4027d56501fa13acf7/docs/10-screens-palettes-fonts.md), [level pieces](https://github.com/vs-sr-dev/pc-baronbaldric-doc/blob/35710ac2ec3c5c370a3bba4027d56501fa13acf7/docs/08-levels-tiles-and-code-blobs.md) and the [archive](https://github.com/vs-sr-dev/pc-baronbaldric-doc/blob/35710ac2ec3c5c370a3bba4027d56501fa13acf7/docs/06-the-bnk-container.md)

## Samples

- Inside the `.BNK` archives of the game and of its demonstration, below. They aren't there as single files

## Original software

- [Baron Baldric: A Grave Adventure](https://archive.org/details/msdos_Baron_Baldric_-_A_Grave_Adventure_1993) (1993), with three `.BNK` files
- [Baron Baldric: A Grave Overture, demonstration](https://archive.org/details/BaronBaldricAGraveOvertureDemo), with two

None of them was opened for this page.

## Related formats

- [Mystic Towers sprites](../m/mystic-towers-sprites.md): the game that followed

## Technical specification

Numbers are little-endian, and a pixel is one byte. The palettes are files of their own (`.PAL`), with 256 colours of 3 bytes: red, green and blue, 0 to 63.

**`.SPR`.** Pictures follow each other to the end of the file:

| Size | Meaning |
|---|---|
| 2 | size of the rest of this picture |
| 2 | width |
| 2 | height |
| | runs |

A run is the number of pixels to pass over (2 bytes), the number of pixels that follow (2 bytes) and those pixels. The runs are counted as if each row were 256 pixels wide, whatever the width says. So a picture of 50 × 50 covers 12,800 places, and only the first 50 of each row belong to it. What is passed over is clear.

**`.CHR`.** 256 bytes for each piece, row by row, without a header.

**Full screens.** Pairs of a colour and a count, until there are 64,000 pixels. The last run can be too long.

**`.ICO`.** One picture after another: width (2 bytes), height (2 bytes) and the pixels, not packed.

**`.FNT`.** 91 letters from the space on, 64 bytes each. `BALDRIC.FNT` is laid out like the `.ICO` files instead, and `DIGIT.FNT` has only the ten digits.

## Open questions and notes

- One search found no other description of these files.

## Sources

- [pc-baronbaldric-doc](https://github.com/vs-sr-dev/pc-baronbaldric-doc) (dates in the game and its files: November 1992 to February 1993)
- [sprites](https://github.com/vs-sr-dev/pc-baronbaldric-doc/blob/35710ac2ec3c5c370a3bba4027d56501fa13acf7/docs/09-sprites-and-the-run-list-codec.md)
- [screens, palettes and fonts](https://github.com/vs-sr-dev/pc-baronbaldric-doc/blob/35710ac2ec3c5c370a3bba4027d56501fa13acf7/docs/10-screens-palettes-fonts.md)
- [level pieces](https://github.com/vs-sr-dev/pc-baronbaldric-doc/blob/35710ac2ec3c5c370a3bba4027d56501fa13acf7/docs/08-levels-tiles-and-code-blobs.md)
- [archive](https://github.com/vs-sr-dev/pc-baronbaldric-doc/blob/35710ac2ec3c5c370a3bba4027d56501fa13acf7/docs/06-the-bnk-container.md)
