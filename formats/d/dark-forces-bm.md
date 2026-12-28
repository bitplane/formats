---
id: dark-forces-bm
name: "Dark Forces BM"
also_known_as: []
kinds: ["texture", "game graphics, sprite or bitmap font"]
extensions: ["bm"]
mime_types: []
platforms: ["DOS"]
developers: ["LucasArts"]
first_released: "1995"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Dark Forces BM

Pictures from the game Star Wars: Dark Forces, for walls, floors, weapons and the display at the edge of the screen. One file can hold several pictures, for moving textures and for switches.

## How to recognise it

Begins with `42 4D 20 1E` (`BM`, a space and the byte 30). A Windows bitmap also begins with `BM`, but has its file size there.

## Versions and variants

| Kind | How to tell |
|---|---|
| one picture | width at offset 4 is more than 1, or both sizes are 1 |
| several pictures | width is 1 and height is not |
| packed, two methods | the field at offset 14 is 1 or 2; only the demo of the game has such files |

## What opens it

| Program | What it does |
|---|---|
| [The Force Engine](https://github.com/TheForceEngine/TheForceEngine/blob/33f39c0e39aee090064e9b5b98c210ec08c9d6f6/TheForceEngine/TFE_Asset/textureAsset.cpp) (open source) | a new engine for the game; reads all kinds |
| [BMPDF](https://github.com/anov/BMPDF/tree/d680dd0219f7267bdf69489a9d8771b481d12b33) (Turbo Pascal, with source) | turns the files into BMP and back |

This comes from the source of the tools. They were not run.

## Documentation

- [DF Specs: BM files](https://bitcores.neocities.org/df_specs/s_bm.htm), written by fans of the game

## Samples

- [`HudStatusLeftAddon.bm`](https://github.com/TheForceEngine/TheForceEngine/raw/33f39c0e39aee090064e9b5b98c210ec08c9d6f6/TheForceEngine/Mods/TFE/AdjustableHud/HudStatusLeftAddon.bm) (512 bytes): 12 x 40 pixels
- [`HudStatusRightAddon.bm`](https://github.com/TheForceEngine/TheForceEngine/raw/33f39c0e39aee090064e9b5b98c210ec08c9d6f6/TheForceEngine/Mods/TFE/AdjustableHud/HudStatusRightAddon.bm) (752 bytes): 18 x 40 pixels

Both were made for The Force Engine and are not from the game itself.

## Original software

- [Star Wars: Dark Forces](https://archive.org/details/Star_Wars_-_Dark_Forces_1995_LucasArts_K-4984) (LucasArts, 1995) for DOS, the CD
- [Star Wars: Dark Forces, a German demo](https://archive.org/details/dfdemo_g) (January 1995)

## Related formats

- [Sith engine BM](../s/sith-engine-bm.md): the format in the next games of the series
- [BMP](../b/bmp.md): not related

## Technical specification

The header has 32 bytes, with the low byte first:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `42 4D 20 1E` |
| 4 | 2 and 2 | width and height |
| 8 | 2 and 2 | not used; with several pictures, −2 and the number of pictures |
| 12 | 1 | `36` solid, `3E` colour 0 is see-through, `08` weapon |
| 13 | 1 | the height as a power of 2; 0 for weapons |
| 14 | 2 | 0 not packed, 1 or 2 packed |
| 16 | 4 | size of the packed data |
| 20 | 12 | zeros |

Pixels are 8-bit palette numbers, column by column, from the bottom up. The palette is in another file. The height must be a power of 2, except for weapons.

With several pictures, the header is followed by the speed in frames per second (0 means a switch), the byte 2 and a table of positions. Each picture then has a header of its own with 28 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 and 2 | width and height |
| 4 | 2 and 2 | width and height of the part in use |
| 8 | 4 | size of the data |
| 12 | 1 | the height as a power of 2 |
| 13 | 11 | not known |
| 24 | 1 | the same marks as at offset 12 of the file header |
| 25 | 2 | packing |
| 27 | 1 | filler |

### Packing

Each column is packed by itself. After the packed data comes a table with the position of each column, 4 bytes each. A column is a row of parts, each with a count byte first:

| Count | Method 1 | Method 2 |
|---|---|---|
| up to 128 | that many pixels follow as they are | the same |
| above 128 | the next byte is repeated, count − 128 times | count − 128 see-through pixels (colour 0); no byte follows |

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Star_Wars:_Dark_Forces> (the game came out in 1995)
- <https://bitcores.neocities.org/df_specs/s_bm.htm> (the offsets were added up from the structure printed there)
- [textureAsset.cpp of The Force Engine](https://github.com/TheForceEngine/TheForceEngine/blob/33f39c0e39aee090064e9b5b98c210ec08c9d6f6/TheForceEngine/TFE_Asset/textureAsset.cpp): the packing and the header of each picture
