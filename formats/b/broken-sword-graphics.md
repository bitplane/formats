---
id: broken-sword-graphics
name: "Broken Sword sprites and screens"
also_known_as: ["CLU"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["clu"]
mime_types: []
platforms: ["Windows", "PlayStation", "Classic Mac OS"]
developers: ["Revolution Software"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Broken Sword sprites and screens

The sprites and room screens of the first Broken Sword game (Revolution Software, 1996). They are entries of the game's cluster files, which end in `.CLU`. The PlayStation version has the same sprites in another packing and its screens in tiles.

## How to recognise it

The entries can only be found through the index of the cluster files. A PlayStation screen starts with a 32-bit word that ScummVM compares with `COMP`: if it matches, the tiles are packed.

## Versions and variants

- **PC and Macintosh:** sprites packed in one of three ways or not at all; screens as plain rows. The Macintosh version has its numbers in big-endian order.
- **PlayStation:** sprites with half the rows, always packed with a method that ScummVM calls HIF; screens in tiles of 16 × 16 pixels with half the rows, and some also with half the columns.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays all versions from their original files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [`screen.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sword1/screen.cpp) with all the packings and tiles, and [`sworddefs.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sword1/sworddefs.h) with the headers
- [Broken Sword Tools](https://github.com/FEARka/Broken_Sword_Tools) takes the texts out of the cluster files, not the pictures. One search found no other description.

## Samples

None recorded yet.

## Original software

Broken Sword: The Shadow of the Templars (also Circle of Blood), Windows, Macintosh and PlayStation.

## Related formats

None known.

## Technical specification

Numbers are little-endian on PC and PlayStation.

**Sprite frame:** a header of 16 bytes, then the pixels.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | letters that name the packing |
| 4 | 4 | packed size |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 2 | x distance, signed |
| 14 | 2 | y distance, signed |

One byte a pixel, 0 is clear. ScummVM looks only at single letters of the packing name:

| Test | Packing |
|---|---|
| fourth letter `7` | a byte from 1 to 127 is followed by a byte to repeat, one time more than the first says. A byte of 0 or above 127 is a pixel |
| fourth letter `0` | a byte of 0 is followed by the number of clear pixels. All others are pixels |
| second letter `I` | in turns: a count and one byte to repeat (no byte if the count is 0), then a count and that many plain pixels |
| none of these | plain pixels |

**PC and Macintosh background:** one byte a pixel, row by row from the top, with nothing in front. The width and height are not in the entry; ScummVM has them in a table for each room.

**PC and Macintosh parallax layer:** 16 bytes that ScummVM doesn't use, the width and the height (16 bits each), then a 32-bit offset for each row, counted from the start of the layer. A row is made of turns: a count of clear pixels, then a count of plain pixels and those pixels.

**Layers in front:** pieces of the room that can cover a figure. One entry has blocks of 16 × 8 pixels, a byte each, 0 is clear, after a 20-byte header. On PlayStation a block has only 4 rows, each drawn twice. A second entry has the grid that places them: from byte 28 on, a 16-bit number for each place, 0 for nothing, otherwise the number of the block, counted from 1. The grid is wider than the room by 8 blocks on the left and on the right, and it starts 16 blocks above it.

**Palette:** three bytes for each colour, 0 to 63. ScummVM makes colour 0 black.

**PlayStation sprite:** the same header with the full height, but the pixels have half the rows, and every row is drawn twice. They are packed with HIF, whatever the letters say. Some sprites also have only half or a third of the width, and each pixel is drawn 2 or 3 times across. The program knows which.

**HIF:** a control byte, highest bit first, followed by what its eight bits ask for. A bit of 0 is a plain byte. A bit of 1 is a 16-bit number, big-endian: 0xFFFF ends the data; otherwise the top 4 bits plus 3 are the count, and the low 12 bits plus 1 the distance to copy from.

**PlayStation screen:** the 32-bit word, then a 32-bit offset for each tile, counted from the start of the file. The tiles go from left to right and from top to bottom. A tile is 16 × 16 pixels, HIF-packed or plain, and each of its rows is drawn twice, so it covers 16 × 32 pixels.

Smaller screens draw each pixel twice across as well, so a tile covers 32 × 32. Only their last row of tiles is in full width, with 16 or 8 rows a tile.

**PlayStation parallax layer:** the number of tiles across and down is at offsets 10 and 12 (16 bits each), the number of tiles at 14. From 16 on there are two bytes for each tile, its column and row, then a 32-bit offset for each tile, counted from the end of these offsets, then the tiles, packed with HIF. A tile covers 16 × 32 pixels here too. ScummVM stops one tile before the number at 14.

## Open questions and notes

- HIF is the name used in ScummVM's code. Where it comes from isn't known.
- The page was checked only against ScummVM.

## Sources

- <https://en.wikipedia.org/wiki/Broken_Sword:_The_Shadow_of_the_Templars>
- [`screen.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sword1/screen.cpp)
- [`sworddefs.h`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sword1/sworddefs.h)
- [Broken Sword Tools](https://github.com/FEARka/Broken_Sword_Tools)
