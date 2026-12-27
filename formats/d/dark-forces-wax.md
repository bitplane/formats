---
id: dark-forces-wax
name: "Dark Forces WAX sprite"
also_known_as: ["WAX", "FME"]
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["wax", "fme"]
mime_types: []
platforms: ["DOS", "Classic Mac OS"]
developers: ["LucasArts"]
first_released: "<=1995"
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

# Dark Forces WAX sprite

The moving figures and things in the 3D world of Star Wars: Dark Forces. A WAX file holds a figure in several actions, each seen from 32 sides, each with up to 32 frames. A single frame can also stand alone as an FME file.

## How to recognise it

A WAX file starts with the bytes 00 01 10 00. An FME file has no signature.

## Versions and variants

| Ending | Holds |
|---|---|
| `.wax` | actions, views and frames |
| `.fme` | one frame, seen the same from all sides |

## What opens it

| Program | What it does |
|---|---|
| [The Force Engine](https://github.com/luciusDXL/TheForceEngine/blob/38d3d78566ef6655a99e10bc3a98fb396a842f6b/TheForceEngine/TFE_Asset/spriteAsset_Jedi.cpp) | a free version of the game that reads both. Its editor shows them too |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [DF Specs, WAX](https://bitcores.neocities.org/df_specs/s_wax.htm) and [FME](https://bitcores.neocities.org/df_specs/s_fme.htm): the formats, by players of the game
- The Force Engine: [`spriteAsset_Jedi.h`](https://github.com/luciusDXL/TheForceEngine/blob/38d3d78566ef6655a99e10bc3a98fb396a842f6b/TheForceEngine/TFE_Asset/spriteAsset_Jedi.h) and [`spriteAsset_Jedi.cpp`](https://github.com/luciusDXL/TheForceEngine/blob/38d3d78566ef6655a99e10bc3a98fb396a842f6b/TheForceEngine/TFE_Asset/spriteAsset_Jedi.cpp) for the structure, [`rcommon.cpp`](https://github.com/luciusDXL/TheForceEngine/blob/38d3d78566ef6655a99e10bc3a98fb396a842f6b/TheForceEngine/TFE_Jedi/Renderer/rcommon.cpp) for the packing

## Samples

None recorded yet.

## Original software

- [Star Wars: Dark Forces](https://archive.org/details/Star_Wars_-_Dark_Forces_1995_LucasArts_K-4984) (LucasArts, 1995) for DOS, the CD
- [Star Wars: Dark Forces, a German demo](https://archive.org/details/dfdemo_g) (January 1995)

None of them was opened for this page.

## Related formats

[Dark Forces BM](../d/dark-forces-bm.md) is the texture format of the same game.

## Technical specification

All numbers have 4 bytes, the low byte first. Offsets count from the start of the file, and 0 means that there is nothing.

**Header, 160 bytes**

| Offset | Meaning |
|---|---|
| 0 | version, 0x00100100 |
| 4 | number of views |
| 8 | number of frames |
| 12 | number of pictures |
| 16 | 16 unused bytes |
| 32 | offsets of 32 actions |

**Action, 156 bytes**

| Offset | Meaning |
|---|---|
| 0 | width in the game world, a number with 16 bits after the point: 65536 is 1 |
| 4 | height in the game world, the same way |
| 8 | frames in a second |
| 12 | 16 unused bytes |
| 28 | offsets of 32 views |

The views go around the figure in steps of 11.25 degrees. The first one is from the front.

**View, 144 bytes:** 16 unused bytes, then the offsets of 32 frames. The first 0 ends the list.

**Frame, 32 bytes**

| Offset | Meaning |
|---|---|
| 0 | x of the picture against the place of the figure. Negative is left |
| 4 | y. Negative is up |
| 8 | 1 for a mirrored picture |
| 12 | offset of the picture |
| 16 | 16 unused bytes |

**Picture, 24 bytes**

| Offset | Meaning |
|---|---|
| 0 | width |
| 4 | height |
| 8 | 1 when the pixels are packed |
| 12 | length of the packed picture, 0 when it isn't packed |
| 16 | 0 |
| 20 | not used |

Pixels are palette numbers, stored **column by column from left to right, and from the bottom up** in each column. The colour 0 is transparent. Without packing they follow at once.

**Packed pixels.** After the 24 bytes there is an offset for each column, counted from the start of the picture's 24 bytes. A column is made of runs. With a byte below 128, that many pixels follow. A larger byte minus 128 is a number of transparent pixels.

**FME file.** It is a frame of 32 bytes, with the picture at the offset it gives.

Several frames may use one picture, so a mirrored view needs no pixels of its own.

## Open questions and notes

- The description says that a byte of 128 is still a number of pixels. The Force Engine takes 128 as a transparent run of length 0.
- The usual meaning of the actions is listed in the description: 0 walking, 1 attack, 2 and 3 dying, 4 lying dead, 5 standing, and so on.

## Sources

- Date: [Wikipedia, Star Wars: Dark Forces](https://en.wikipedia.org/wiki/Star_Wars:_Dark_Forces): the game came out in 1995. The format is at least as old
- [DF Specs, WAX](https://bitcores.neocities.org/df_specs/s_wax.htm)
- [FME](https://bitcores.neocities.org/df_specs/s_fme.htm)
- [`spriteAsset_Jedi.h`](https://github.com/luciusDXL/TheForceEngine/blob/38d3d78566ef6655a99e10bc3a98fb396a842f6b/TheForceEngine/TFE_Asset/spriteAsset_Jedi.h)
- [`spriteAsset_Jedi.cpp`](https://github.com/luciusDXL/TheForceEngine/blob/38d3d78566ef6655a99e10bc3a98fb396a842f6b/TheForceEngine/TFE_Asset/spriteAsset_Jedi.cpp)
- [`rcommon.cpp`](https://github.com/luciusDXL/TheForceEngine/blob/38d3d78566ef6655a99e10bc3a98fb396a842f6b/TheForceEngine/TFE_Jedi/Renderer/rcommon.cpp)
