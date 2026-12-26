---
id: lost-vikings-graphics
name: "The Lost Vikings and Blackthorne graphics"
also_known_as: ["DATA.DAT (The Lost Vikings)", "Blackthorne graphics"]
kinds: ["raster", "game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["dat"]
mime_types: []
platforms: ["DOS"]
developers: ["Silicon & Synapse", "Blizzard Entertainment"]
first_released: "<=1993"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# The Lost Vikings and Blackthorne graphics

The pictures of two DOS games by the company that is now Blizzard Entertainment: The Lost Vikings (1993) and Blackthorne (1994). Everything is in one file, `DATA.DAT`, as numbered pieces without names or kinds. A program must know what each number is: a palette, tiles, a map of tiles, or sprites.

## How to recognise it

No signature. The file starts with a list of 32-bit offsets. The first offset divided by 4 is the number of pieces, and each offset is larger than the one before. In Blackthorne the two highest bits of an offset are flags.

## Versions and variants

| Game | Number of pieces | Size field of a packed piece |
|---|---|---|
| The Lost Vikings | the first offset divided by 4 | 2 bytes |
| Blackthorne | the same; the first 32-bit number is the first offset | 4 bytes |

The ModdingWiki says that WarCraft: Orcs & Humans uses the same kind of archive.

## What opens it

| Program | What it does |
|---|---|
| [The Lost Vikings/Blackthorne Tools](https://github.com/RyanMallon/TheLostVikingsTools) (open source) | show the sprites and tiles of both games, unpack and repack the file |
| [mrcrowbar](https://github.com/moralrecordings/mrcrowbar) (Python library) | reads tiles and maps |
| [OpenVikings](https://github.com/yuriks/OpenVikings) (open source) | an unfinished rebuild of the first game |

Camoto takes the pieces out of the archive, but doesn't show them.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ModdingWiki: [the archive](https://moddingwiki.shikadi.net/wiki/DAT_Format_%28The_Lost_Vikings%29) and [the game](https://moddingwiki.shikadi.net/wiki/The_Lost_Vikings), with the tiles, maps and palettes of a level
- The Lost Vikings/Blackthorne Tools: [`vikings_data.txt`](https://github.com/RyanMallon/TheLostVikingsTools/blob/206fc9b910b9e66863046dc53b7f30d6744a3dd6/docs/vikings_data.txt) (what each piece of the first game is), [`lv_sprite.c`](https://github.com/RyanMallon/TheLostVikingsTools/blob/206fc9b910b9e66863046dc53b7f30d6744a3dd6/liblv/lv_sprite.c), [`lv_pack.c`](https://github.com/RyanMallon/TheLostVikingsTools/blob/206fc9b910b9e66863046dc53b7f30d6744a3dd6/liblv/lv_pack.c) and [`lv_compress.c`](https://github.com/RyanMallon/TheLostVikingsTools/blob/206fc9b910b9e66863046dc53b7f30d6744a3dd6/liblv/lv_compress.c)
- mrcrowbar: [`lostvikings.py`](https://github.com/moralrecordings/mrcrowbar/blob/e09f767b137d385ac00928f07214b0f11eac72f0/mrcrowbar/lib/games/lostvikings.py)

## Samples

None recorded yet.

## Original software

The Lost Vikings and Blackthorne. The tools' author says that Blizzard gives both away on its site.

## Related formats

None known.

## Technical specification

All numbers are little-endian.

**Archive.** A list of 32-bit offsets, counted from the start of the file. A piece ends where the next one starts. In The Lost Vikings the first offset is for piece 0 and the last one is the end of the file, so the number of pieces is the first offset ÷ 4 − 1. In Blackthorne the first 32-bit number is the number of pieces, in the place of piece 0. The tools clear the bit 0x40000000 of its offsets.

**Packing.** Nearly all pieces are packed. In The Lost Vikings, the pieces 0, 1, 380, 384, 529, 530, 531 and 534 aren't, and nothing in the file says so. A packed piece starts with the size after unpacking, 2 bytes in The Lost Vikings and 4 in Blackthorne. Then:

1. Read a flag byte. Its bits are used from the lowest to the highest.
2. For a set bit, copy one byte.
3. For a clear bit, read a 16-bit number. The lower 12 bits are a position in a window of 4,096 bytes, the upper 4 bits plus 3 the number of bytes to copy from there.

Every byte that comes out is also written to the window, which starts at position 0 filled with zeros.

**Palettes.** Three bytes for a colour, red, green and blue, each from 0 to 63. A piece has 16 colours (48 bytes), 128 (384 bytes) or another number, and the level says from which colour on they are placed.

**Order of pixels.** One byte for a pixel, stored in the four planes of the VGA card: first the pixels at x = 0, 4, 8 and so on of all rows, then those at x = 1, 5, 9, then 2, 6, 10, then 3, 7, 11.

**Tiles.** 8 × 8 pixels, 64 bytes, in that order.

**Large tiles.** Four 16-bit numbers for the tiles at the upper left, upper right, lower left and lower right. In each, the bits from 6 up are the tile's number, bit 5 turns it upside down and bit 4 mirrors it.

**Tile maps.** One 16-bit number for each place. The lower 9 bits are the number of the large tile.

**Sprites.** Three ways are used, and the piece doesn't say which:

| Kind | Content |
|---|---|
| raw | the pixels in the order above, nothing clear |
| masked | for each 8 pixels of a plane, one byte that tells which are drawn, highest bit first, then all 8 pixel bytes |
| packed, always 32 × 32 | for each row of a plane, one byte that tells which of the 8 pixels are drawn, then 4 bits for each drawn pixel, high half first, filled up to a whole byte |

A base colour is added to the pixels, so one sprite can use any part of the palette. Large sprites are made of parts of 16 × 16 and 32 × 32, stored one after another in this order (x, y of the upper left corner):

| Size | Parts |
|---|---|
| 16 × 48 | three of 16 × 16, from top to bottom |
| 32 × 48 | 16 × 16 at 0, 0 and 16, 0; 32 × 32 at 0, 16 |
| 48 × 48 | 16 × 16 at 0, 0; 16, 0 and 32, 0; 32 × 32 at 0, 16; 16 × 16 at 32, 16 and 32, 32 |
| 48 × 64 | 32 × 32 at 0, 0; 16 × 16 at 32, 0 and 32, 16; 32 × 32 at 0, 32; 16 × 16 at 32, 32 and 32, 48 |
| 64 × 64 | four of 32 × 32, by rows |

## Open questions and notes

- The tools' source adds 1 to the 2-byte size of The Lost Vikings. The ModdingWiki doesn't.
- `vikings_data.txt` was made from a list by Albert Thalheim, who counts pieces from 0.

## Sources

- Date: [Wikipedia: The Lost Vikings](https://en.wikipedia.org/wiki/The_Lost_Vikings) (DOS version in 1993)
- [the archive](https://moddingwiki.shikadi.net/wiki/DAT_Format_%28The_Lost_Vikings%29)
- [the game](https://moddingwiki.shikadi.net/wiki/The_Lost_Vikings)
- [`vikings_data.txt`](https://github.com/RyanMallon/TheLostVikingsTools/blob/206fc9b910b9e66863046dc53b7f30d6744a3dd6/docs/vikings_data.txt)
- [`lv_sprite.c`](https://github.com/RyanMallon/TheLostVikingsTools/blob/206fc9b910b9e66863046dc53b7f30d6744a3dd6/liblv/lv_sprite.c)
- [`lv_pack.c`](https://github.com/RyanMallon/TheLostVikingsTools/blob/206fc9b910b9e66863046dc53b7f30d6744a3dd6/liblv/lv_pack.c)
- [`lv_compress.c`](https://github.com/RyanMallon/TheLostVikingsTools/blob/206fc9b910b9e66863046dc53b7f30d6744a3dd6/liblv/lv_compress.c)
- [`lostvikings.py`](https://github.com/moralrecordings/mrcrowbar/blob/e09f767b137d385ac00928f07214b0f11eac72f0/mrcrowbar/lib/games/lostvikings.py)
