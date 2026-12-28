---
id: gex-enter-the-gecko-vfx
name: "Gex: Enter the Gecko VFX textures"
also_known_as: []
kinds: ["texture"]
extensions: ["vfx"]
mime_types: []
platforms: ["Windows"]
developers: ["Crystal Dynamics"]
first_released: "<=1998"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# Gex: Enter the Gecko VFX textures

Textures of the Windows version of the game Gex: Enter the Gecko. The header of each picture has the same numbers and tables as Glide, the library for the 3dfx Voodoo graphics cards. One kind packs a colour into 8 bits, with brightness and colour in separate small tables.

## How to recognise it

There is no signature. The first number is the number of textures. In each texture the numbers at 0 and 4 are the same, and so are those at 132 and 136.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files and shows the textures; it shows kind 1 as grey |
| [gex2-tools](https://github.com/SK83RJOSH/gex2-tools) | unpacks the textures of all three kinds, with the right colours for kind 1 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_VFX_VFXTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VFX_VFXTEX.java) and [`Plugin_VFX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_VFX.java)
- gex2-tools: [`vfx.rs`](https://github.com/SK83RJOSH/gex2-tools/blob/18a42a0077ea0b55c3ac56167216f4addc1e5430/src/gex/vfx.rs)
- Glide: [`glide.h`](https://github.com/sezero/glide/blob/2f226f0f9225ce8ee83e6a4a7042981e719d19ee/glide2x/cvg/glide/src/glide.h): the numbers for size, shape and kind of pixels, and the structure with the tables (`GuNccTable`)

## Samples

None recorded yet.

## Original software

- [Gex 3D: Enter the Gecko](https://archive.org/details/gex-3-d-enter-the-gecko-windows-german), Windows, 1998, German disc
- [Gex 3D: Enter the Gecko](https://archive.org/details/gex-3d-enter-the-gecko-pc-pointsoft), Windows, edition by Pointsoft, 2000
- [Gex 3D: Enter the Gecko](https://archive.org/details/g-3-x-3-d-et-g-full), Windows

None of them was opened for this page.

## Related formats

- [Glide 3DFX texture](../g/glide-3dfx-texture.md): files with the same kinds of pixels

## Technical specification

Numbers have 4 bytes, the low byte first, unless said otherwise. The number of textures comes first. Each texture has a header of 140 bytes and then its pixels:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size: the longer side is 256 pixels for 0, 128 for 1, and so on to 1 for 8 |
| 4 | 4 | the same number again |
| 8 | 4 | shape |
| 12 | 4 | kind of pixels: 1, 11 or 12 |
| 16 | 4 | not known; in Glide the place of the data in memory |
| 20 | 16 | table for kind 1: brightness, one byte each |
| 36 | 24 | table for kind 1: 4 times red, green, blue, 2 bytes each |
| 60 | 24 | second table of this sort |
| 84 | 48 | not used by the readers; in Glide the same tables packed for the card |
| 132 | 4 | length of the pixels |
| 136 | 4 | the same number again |
| 140 | | the pixels |

| Shape | Width : height | Shape | Width : height |
|---|---|---|---|
| 0 | 8 : 1 | 4 | 1 : 2 |
| 1 | 4 : 1 | 5 | 1 : 4 |
| 2 | 2 : 1 | 6 | 1 : 8 |
| 3 | 1 : 1 | | |

| Kind | Pixels |
|---|---|
| 1 | 8 bits: the upper 4 choose the brightness, the next 2 an entry of the first colour table, the lowest 2 one of the second |
| 11 | 16 bits: blue in bits 0 to 4, green in 5 to 9, red in 10 to 14, opacity in 15 |
| 12 | 16 bits: from the highest, 4 bits each for opacity, red, green, blue |

In kind 1, red, green and blue are each the sum of the brightness and the two table values, limited to 0 to 255. The table values have 9 bits with a sign. A pixel is clear when all three come out as 0. In kind 11 a pixel is also clear when its colour is 0.

## Open questions and notes

- Game Extractor takes size 0 as 64 pixels instead of 256, and works out the width from the length of the pixels.
- gex2-tools puts the first pixel also in the place of the second and third in kind 1, and thinks that this corrects a mistake of the program that made the files.
- Game Extractor has seen only 1, 2 and 3 as the number at 4.

## Sources

- Date: <https://en.wikipedia.org/wiki/Gex:_Enter_the_Gecko>
- [`Viewer_VFX_VFXTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VFX_VFXTEX.java)
- [`Plugin_VFX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_VFX.java)
- [`vfx.rs`](https://github.com/SK83RJOSH/gex2-tools/blob/18a42a0077ea0b55c3ac56167216f4addc1e5430/src/gex/vfx.rs)
- [`glide.h`](https://github.com/sezero/glide/blob/2f226f0f9225ce8ee83e6a4a7042981e719d19ee/glide2x/cvg/glide/src/glide.h)
