---
id: episode-1-racer-textures
name: "Star Wars Episode I: Racer textures and sprites"
also_known_as: []
kinds: ["raster", "texture", "game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["bin"]
mime_types: []
platforms: ["Windows", "Nintendo 64"]
developers: ["LucasArts"]
first_released: "<=1999"
date_basis: "sourced limit: the [CD-ROM of the game](https://archive.org/details/star-wars-episode-i-racer-v1.0.0-4-27-1999-lucasarts-cd) is of April 1999"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Star Wars Episode I: Racer textures and sprites

The pictures of the game Star Wars Episode I: Racer. They are in two large files, `out_textureblock.bin` with the textures of the 3D models and `out_spriteblock.bin` with the pictures for the screen. Both use the same kinds of pixels.

## How to recognise it

Neither file has a signature. Each starts with the number of its pictures (high byte first), followed by a list of places.

## Versions and variants

- Texture block: the pictures have no header. Their size and kind are in the file with the models.
- Sprite block: each picture has a header and is cut into tiles.

## What opens it

| Program | What it does |
|---|---|
| [swe1r-tools](https://github.com/OpenSWE1R/swe1r-tools) | `out_spriteblock.py` and `out_textureblock.py` write the pictures as PNG |
| [swe1r-assets](https://github.com/akopetsch/swe1r-assets) | a library that reads and writes both blocks |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows some of the textures as 32 × 32 pixels with 32 bits, which it guesses from their length |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [swe1r-tools, `out_spriteblock.py`](https://github.com/OpenSWE1R/swe1r-tools/blob/239911513834e19d1530fc908b6dc40eabea25fc/out_spriteblock.py): the sprites
- [swe1r-tools, `out_textureblock.py`](https://github.com/OpenSWE1R/swe1r-tools/blob/239911513834e19d1530fc908b6dc40eabea25fc/out_textureblock.py): the textures
- [swe1r-assets, `Sprite.cs`](https://github.com/akopetsch/swe1r-assets/blob/922ef535f6598a1330ff93d6b07258956f990b34/src/SWE1R.Assets.Blocks/SpriteBlock/Sprite.cs), [`SpriteTile.cs`](https://github.com/akopetsch/swe1r-assets/blob/922ef535f6598a1330ff93d6b07258956f990b34/src/SWE1R.Assets.Blocks/SpriteBlock/SpriteTile.cs) and [`TextureFormat.cs`](https://github.com/akopetsch/swe1r-assets/blob/922ef535f6598a1330ff93d6b07258956f990b34/src/SWE1R.Assets.Blocks/Textures/TextureFormat.cs): the fields, with the values that occur in the game's files
- [Game Extractor, `Viewer_BIN_22_4096.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_22_4096.java): only the size 32 × 32

## Samples

None recorded yet.

## Original software

- [Star Wars Episode I: Racer, French demo](https://archive.org/details/star-wars-episode-i-racer-france-demo), LucasArts, 1999, for Windows
- [Star Wars Episode I: Racer 1.0](https://archive.org/details/star-wars-episode-i-racer-v1.0.0-4-27-1999-lucasarts-cd), April 1999, the CD-ROM for Windows
- [Star Wars Episode I: Racer at Steam](https://store.steampowered.com/app/808910/STAR_WARS_Episode_I_Racer/), for Windows, for sale

## Related formats

None known.

## Technical specification

All numbers have the high byte first.

**Kinds of pixels:**

| Kind | Pixels |
|---|---|
| 3 | red, green, blue, opacity, one byte each |
| 512 | 4 bits: number of a colour, palette of 16 |
| 513 | 8 bits: number of a colour, palette of 256 |
| 1024 | 4 bits of grey |
| 1025 | 8 bits of grey |

With 4 bits, the high half of a byte is the left pixel. A colour of a palette has 2 bytes: opacity in bit 0, blue in bits 1–5, green in bits 6–10, red in bits 11–15.

**Sprite block:** the number of sprites (4 bytes), then the place of each sprite and the end of the last one (4 bytes each). A sprite starts with:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2 | kind of pixels |
| 6 | 2 | 0 |
| 8 | 4 | place of the palette, counted from the start of the sprite, or 0 |
| 12 | 2 | number of tiles |
| 14 | 2 | 32, probably the greatest height of a tile |
| 16 | 4 | place of the list of tiles; the tools find it at 20 |

Each entry of the list of tiles has the width (2 bytes), the height (2 bytes) and the place of the pixels from the start of the sprite (4 bytes). Tiles are at most 64 pixels wide and 32 high. They fill the picture from left to right, then the next row of tiles. In a tile the bottom row comes first. The rows of a tile are filled up to 8 bytes: to a multiple of 16 pixels with 4 bits, and of 8 pixels with 8 bits.

**Texture block:** the number of textures (4 bytes), then for each texture the place of its pixels and the place of its palette (4 bytes each, 0 for no palette), and at the end the length of the file. A texture has the bottom row first and no filling between the rows. Its width, height and kind come from the model that uses it.

## Open questions and notes

- The two tools treat 4 bits of grey differently: for textures the grey value is also the opacity, for sprites the picture is solid. swe1r-assets says that the value is meant for all four channels.
- The list of kinds in swe1r-assets says that sprites have only the kinds that start with 0, 2 or 4 in the high byte.

## Sources

- Date: the [CD-ROM of the game](https://archive.org/details/star-wars-episode-i-racer-v1.0.0-4-27-1999-lucasarts-cd) is of April 1999
- [swe1r-tools, `out_spriteblock.py`](https://github.com/OpenSWE1R/swe1r-tools/blob/239911513834e19d1530fc908b6dc40eabea25fc/out_spriteblock.py)
- [swe1r-tools, `out_textureblock.py`](https://github.com/OpenSWE1R/swe1r-tools/blob/239911513834e19d1530fc908b6dc40eabea25fc/out_textureblock.py)
- [swe1r-assets, `Sprite.cs`](https://github.com/akopetsch/swe1r-assets/blob/922ef535f6598a1330ff93d6b07258956f990b34/src/SWE1R.Assets.Blocks/SpriteBlock/Sprite.cs)
- [`SpriteTile.cs`](https://github.com/akopetsch/swe1r-assets/blob/922ef535f6598a1330ff93d6b07258956f990b34/src/SWE1R.Assets.Blocks/SpriteBlock/SpriteTile.cs)
- [`TextureFormat.cs`](https://github.com/akopetsch/swe1r-assets/blob/922ef535f6598a1330ff93d6b07258956f990b34/src/SWE1R.Assets.Blocks/Textures/TextureFormat.cs)
- [Game Extractor, `Viewer_BIN_22_4096.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_22_4096.java)
