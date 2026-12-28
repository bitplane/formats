---
id: alien-trilogy-bnd
name: "Alien Trilogy graphics"
also_known_as: ["BND", "B16"]
kinds: ["texture", "game graphics, sprite or bitmap font"]
extensions: ["bnd", "b16", "16", "bin"]
mime_types: []
platforms: ["DOS", "PlayStation", "Sega Saturn"]
developers: ["Probe Entertainment"]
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
needs: ["date", "documentation"]
---

# Alien Trilogy graphics

Textures, sprites and screens in the game Alien Trilogy. The files are built of blocks, like Amiga's IFF files.

## How to recognise it

The file starts with `FORM`. In the texture files `PSXT` and `INFO` follow at offset 8. The level files of the game also start with `FORM`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ALTEngine and ALTViewer](https://github.com/Thor110/AlienTrilogyResurrection) | new engine and viewer for the game's files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`BndParser.cpp`](https://github.com/Thor110/AlienTrilogyResurrection/blob/5d735736baebeefec7f04acb91d1be70b35a0e2d/ALTEngine/src/Formats/BndParser.cpp), [`BndTextureLoader.cpp`](https://github.com/Thor110/AlienTrilogyResurrection/blob/5d735736baebeefec7f04acb91d1be70b35a0e2d/ALTEngine/src/Formats/BndTextureLoader.cpp) and [`BxParser.cpp`](https://github.com/Thor110/AlienTrilogyResurrection/blob/5d735736baebeefec7f04acb91d1be70b35a0e2d/ALTEngine/src/Formats/BxParser.cpp): the blocks and the textures
- [`RawImageRenderer.cpp`](https://github.com/Thor110/AlienTrilogyResurrection/blob/5d735736baebeefec7f04acb91d1be70b35a0e2d/ALTEngine/src/Formats/RawImageRenderer.cpp): the colours
- [`SpriteFrameLoader.cpp`](https://github.com/Thor110/AlienTrilogyResurrection/blob/5d735736baebeefec7f04acb91d1be70b35a0e2d/ALTEngine/src/Formats/SpriteFrameLoader.cpp) and [`SpriteFrameDecompressor.cpp`](https://github.com/Thor110/AlienTrilogyResurrection/blob/5d735736baebeefec7f04acb91d1be70b35a0e2d/ALTEngine/src/Formats/SpriteFrameDecompressor.cpp): the sprites
- [Split-frame textures](https://github.com/Thor110/AlienTrilogyResurrection/blob/5d735736baebeefec7f04acb91d1be70b35a0e2d/ALTEngine/data/SplitFrameTextures.md): the full screens
- [TrID's list](https://mark0.net/soft-trid-deflist-b.html)

## Samples

- The [installed game](https://archive.org/details/at_20251025): in `Alien Trilogy/GAME/CD/GFX` of `Alien Trilogy.zip` files such as `BONESHIP.BND` (September 1996), `FLAME.B16` (August 1996) and `OPTGFX.B16`, and in `GAME/CD/LANGUAGE` such as `PNL0GFXE.16` (November 1996). None was opened

## Original software

- [Alien Trilogy](https://archive.org/details/at_20251025), the installed game of 1996, for DOS
- [Alien Trilogy, disc image](https://archive.org/details/msdos_Alien_Trilogy_1996), 1996, for DOS
- [Alien Trilogy](https://archive.org/details/psx_alientri), for the PlayStation, USA

None of them was opened for this page.

## Related formats

None known.

## Technical specification

From the source code of ALTEngine. The file starts with `FORM`, a length (4 bytes, big-endian) and four letters. Then come blocks, each with four letters, its length (4 bytes, big-endian) and its data. If the length is odd, a byte is added. The last two characters of a name are a number.

| Block | Contents |
|---|---|
| `TP00`, `TP01` … | a texture of 256×256 pixels, one byte each, rows from the top |
| `CL00`, `CL01` … | its palette: the bytes `01 00 00 00`, then 256 colours |
| `BX00`, `BX01` … | parts of the texture: their number (2 bytes, little-endian), then 6 bytes each: x, y, width − 1, height − 1, number of the texture (2 bytes, little-endian) |
| `F000`, `F001` … | pictures of a sprite, packed |
| `C000` | the palette of the sprites: 256 colours |

A colour has 2 bytes, little-endian: from the lowest bit 5 red, 5 green, 5 blue. The colours 0000 and 7C1F (hex, magenta) are clear in level textures. In sprites, number 0 of the palette is clear.

**Full screens.** The five pictures LEGAL, LOGOSGFX, COLONY, PRISHOLD and BONESHIP are 320×240 pixels and lie side by side in `TP00` and `TP01`. In LEGAL the first has 240 columns and the second 80. The palette is a `.PAL` file with red, green and blue in one byte each, from 0 to 63. In COLONY, PRISHOLD and BONESHIP the first 32 colours are left out of it.

**Packing of the sprites.** A byte holds eight bits that are used from the lowest up. For a 0, the next byte is a pixel. For a 1, earlier pixels are copied:

| Next byte | Meaning |
|---|---|
| 60 (hex) or more | go back 256 − byte pixels, copy 2 |
| less | the low 4 bits and the next byte are the distance (12 bits), the high 4 bits are n. If the distance is 0 the picture ends. If n is 5, a further byte + 8 pixels are copied, otherwise n + 3 |

After eight bits comes a new byte of bits. The next picture starts after any zero bytes. The files read here do not give the width and height of a sprite; ALTEngine has a list of them.

## Open questions and notes

ALTEngine has a second way of unpacking, taken from the game's program. Its author did not find which files use it.

## Sources

- Date: [Wikipedia](https://en.wikipedia.org/wiki/Alien_Trilogy)
- [`BndParser.cpp`](https://github.com/Thor110/AlienTrilogyResurrection/blob/5d735736baebeefec7f04acb91d1be70b35a0e2d/ALTEngine/src/Formats/BndParser.cpp)
- [`BndTextureLoader.cpp`](https://github.com/Thor110/AlienTrilogyResurrection/blob/5d735736baebeefec7f04acb91d1be70b35a0e2d/ALTEngine/src/Formats/BndTextureLoader.cpp)
- [`BxParser.cpp`](https://github.com/Thor110/AlienTrilogyResurrection/blob/5d735736baebeefec7f04acb91d1be70b35a0e2d/ALTEngine/src/Formats/BxParser.cpp)
- [`RawImageRenderer.cpp`](https://github.com/Thor110/AlienTrilogyResurrection/blob/5d735736baebeefec7f04acb91d1be70b35a0e2d/ALTEngine/src/Formats/RawImageRenderer.cpp)
- [`SpriteFrameLoader.cpp`](https://github.com/Thor110/AlienTrilogyResurrection/blob/5d735736baebeefec7f04acb91d1be70b35a0e2d/ALTEngine/src/Formats/SpriteFrameLoader.cpp)
- [`SpriteFrameDecompressor.cpp`](https://github.com/Thor110/AlienTrilogyResurrection/blob/5d735736baebeefec7f04acb91d1be70b35a0e2d/ALTEngine/src/Formats/SpriteFrameDecompressor.cpp)
- [Split-frame textures](https://github.com/Thor110/AlienTrilogyResurrection/blob/5d735736baebeefec7f04acb91d1be70b35a0e2d/ALTEngine/data/SplitFrameTextures.md)
- [TrID's list](https://mark0.net/soft-trid-deflist-b.html)
