---
id: soul-reaver-textures-big
name: "Soul Reaver texture file (textures.big, textures.vq)"
also_known_as: []
kinds: ["raster", "texture"]
extensions: ["big", "vq"]
mime_types: []
platforms: ["Windows", "Dreamcast"]
developers: ["Crystal Dynamics"]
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
needs: ["date", "samples", "documentation"]
---

# Soul Reaver texture file (textures.big, textures.vq)

One big file with all textures of the game Legacy of Kain: Soul Reaver. The version for Windows (1999) has plain 16-bit colours in `textures.big`, the version for Dreamcast (2000) packed ones in `textures.vq`. Every texture is 256 × 256 pixels.

## How to recognise it

There is no signature. The length of the Windows file is 4,096 bytes and a whole number of times 131,072 bytes. The length of the Dreamcast file is a whole number of times 18,432 bytes.

## Versions and variants

| Version | Header | Each texture |
|---|---|---|
| Windows | 4,096 bytes | 131,072 bytes: 16-bit colours |
| Dreamcast | 18,432 bytes | 18,432 bytes: a list of 256 blocks, then a number for each block |

The later remaster of the game has `TEXTURES.BIG`, `MOVIES.BIG` and `BONUS.BIG` with the layout of the Windows version.

## What opens it

| Program | What it does |
|---|---|
| [ModelEx](https://github.com/TheSerioliOfNosgoth/ModelEx) | uses the textures for the game's models and exports them as PNG |
| [Only Skin Deep](https://github.com/TheSerioliOfNosgoth/OnlySkinDeep-Official) | an older program by the same people that shows and exports only the textures |
| [Rewraithed](https://github.com/fmil95/rewraithed) | a rebuild of the game that reads both files; its README says that it is written with coding agents |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModelEx, `SoulReaverPCTextureFile.cs`](https://github.com/TheSerioliOfNosgoth/ModelEx/blob/6c37ce899d64bbbbcf97de0534674f73f877d3ab/CDC/Textures/SoulReaverPCTextureFile.cs): the Windows file
- [ModelEx, `SoulReaverDCTextureFile.cs`](https://github.com/TheSerioliOfNosgoth/ModelEx/blob/6c37ce899d64bbbbcf97de0534674f73f877d3ab/CDC/Textures/SoulReaverDCTextureFile.cs): the Dreamcast file
- [ModelEx, `SoulReaverMonolithicTextureFile.cs`](https://github.com/TheSerioliOfNosgoth/ModelEx/blob/6c37ce899d64bbbbcf97de0534674f73f877d3ab/CDC/Textures/SoulReaverMonolithicTextureFile.cs): how the number of textures follows from the length
- [Rewraithed, `dc_models.c`](https://github.com/fmil95/rewraithed/blob/d0b58deb77b09e93be68e8119c44ee3ea87797a5/port/src/dc_models.c): the Dreamcast file, and how the game's models name a texture
- [Rewraithed, `ll_area.py`](https://github.com/fmil95/rewraithed/blob/d0b58deb77b09e93be68e8119c44ee3ea87797a5/tools/lost_levels/ll_area.py): the files of the remaster and the number of textures in their header

## Samples

None recorded yet.

## Original software

- [Legacy of Kain: Soul Reaver](https://archive.org/details/legacy-of-kain-soul-reaver_202403), Windows, the versions sold by Steam and GOG
- [Trial build of 12 January 2000](https://archive.org/details/soul-reaver-jan-12-2000-dreamcast-prototype.-7z), Dreamcast
- [Legacy of Kain: Soul Reaver](https://archive.org/details/rd-se-dc), Dreamcast, versions for the USA and Europe, in a big collection

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Colours are 16-bit numbers: opacity in bit 15, red in bits 10 to 14, green in 5 to 9 and blue in 0 to 4.

**Windows:** in the remaster, and so probably in the first version too, the header has the number of textures as a 2-byte number at offset 2. The rest of it isn't known. The textures follow from offset 4,096: 256 rows of 256 colours, top row first.

**Dreamcast:** the first texture after the header is at offset 18,432. The game's models count the header as number 0, so texture number n starts at n × 18,432.

A texture starts with a list of 1,024 colours, 4 for each of 256 blocks. Then come 16,384 bytes, one for each block of 2 × 2 pixels. The byte is the number of the block in the list, counted from 0.

The four colours of a block are for the pixels at the top left, top right, bottom left and bottom right, in this order. The blocks aren't stored in rows: the place of a block follows from mixing the bits of its column and its row (each 0 to 127). The lowest bit is the lowest of the column, the next the lowest of the row, and so on.

## Open questions and notes

- The order above is the one that fits the game's models. ModelEx first reads the picture with rows and columns exchanged and turns it over when it passes it on to a model; the result is the same.
- ModelEx reads one byte too few from the Dreamcast pictures, so the last block always gets number 0 there. This looks like a slip in the program.

## Sources

- <https://en.wikipedia.org/wiki/Legacy_of_Kain:_Soul_Reaver>
- [ModelEx, `SoulReaverPCTextureFile.cs`](https://github.com/TheSerioliOfNosgoth/ModelEx/blob/6c37ce899d64bbbbcf97de0534674f73f877d3ab/CDC/Textures/SoulReaverPCTextureFile.cs)
- [ModelEx, `SoulReaverDCTextureFile.cs`](https://github.com/TheSerioliOfNosgoth/ModelEx/blob/6c37ce899d64bbbbcf97de0534674f73f877d3ab/CDC/Textures/SoulReaverDCTextureFile.cs)
- [ModelEx, `SoulReaverMonolithicTextureFile.cs`](https://github.com/TheSerioliOfNosgoth/ModelEx/blob/6c37ce899d64bbbbcf97de0534674f73f877d3ab/CDC/Textures/SoulReaverMonolithicTextureFile.cs)
- [Rewraithed, `dc_models.c`](https://github.com/fmil95/rewraithed/blob/d0b58deb77b09e93be68e8119c44ee3ea87797a5/port/src/dc_models.c)
- [Rewraithed, `ll_area.py`](https://github.com/fmil95/rewraithed/blob/d0b58deb77b09e93be68e8119c44ee3ea87797a5/tools/lost_levels/ll_area.py)
