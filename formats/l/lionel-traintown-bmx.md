---
id: lionel-traintown-bmx
name: "Lionel Traintown BMX sprites"
also_known_as: ["BMX"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["bmx"]
mime_types: []
platforms: ["Windows"]
developers: ["Dynamix"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# Lionel Traintown BMX sprites

Sets of sprites from the PC game 3D Ultra Lionel Traintown. A sprite is plain, run-packed, LZO-packed or both.

## How to recognise it

There is no signature. The number at offset 4 is 4, the one at 8 is 1 or 2, and the number of sprites is at 64.

## Versions and variants

| Packing number | Data |
|---|---|
| 0 | plain pixels |
| 1 | runs |
| 3 | LZO1X |
| 4 | runs, then LZO1X on top |
| 5 | an empty sprite |

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows all kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_TBV_TBVOL_BMX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TBV_TBVOL_BMX.java): header, sprite list and all packings

## Samples

None recorded yet.

## Original software

- [Lionel Traintown, demo](https://archive.org/details/LionelTrainTown_zip), Windows, 1999
- [3-D Ultra Lionel Traintown](https://archive.org/details/3d-trains), Windows, 1999
- [3-D Ultra Lionel Traintown](https://archive.org/details/Sierra_Lionel_Trains_Traintown_3D_Ultra_Win95_1999_Eng), Windows, 1999, English
- [3-D Ultra Lionel Traintown Deluxe](https://archive.org/details/TRAINTOWNDL), Windows, 2000; the pictures lie inside its archives `AutoRun.tbv` and `Train/DataGame.tbv` (183,910,400 bytes)
- [3-D Ultra Lionel Traintown Deluxe](https://archive.org/details/S7099910), Windows

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers are stored with the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | not known |
| 4 | 4 | 4 |
| 8 | 4 | type of the file, 1 or 2 |
| 12 | 4 | length of the data |
| 16 | 48 | not known |
| 64 | 4 | number of sprites |
| 68 | 16 each | sprite list |

An entry of the list:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | place of the sprite, counted from the start of this entry |
| 4 | 2 + 2 | probably the x and y position |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 2 | 32; the meaning isn't known |
| 14 | 2 | packing number |

**Pixels.** A pixel has 16 bits: blue in bits 0 to 4, green in 5 to 9, red in 10 to 14. Bit 15 counts only for black: a black pixel is transparent when bit 15 is 0. All other colours are opaque.

Sprites with packing 0 have one byte per pixel instead if the type of the file is 1, or if the space up to the next sprite is exactly width × height. That byte is a grey value and also the opacity.

**LZO1X.** The sprite starts with the packed length and the unpacked length, 4 bytes each. One LZO1X stream follows.

**Runs.** Each row starts with a length in bytes (2 bytes), which doesn't count itself. Then come control bytes:

- 0: end of the row; no pixels follow
- 1 to 127: this many plain pixels follow
- 129 to 255: one pixel follows, which is repeated (control byte less 128) times

The top row comes first.

## Open questions and notes

- With a control byte of 128 the reader takes a pixel and repeats it zero times. Whether that occurs isn't known.
- A search of public code found no other reader.

## Sources

- Date, maker: [3-D Ultra Lionel Traintown at archive.org](https://archive.org/details/3d-trains)
- [Game Extractor, `Viewer_TBV_TBVOL_BMX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TBV_TBVOL_BMX.java)
