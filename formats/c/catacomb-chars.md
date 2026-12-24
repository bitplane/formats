---
id: catacomb-chars
name: "Catacomb tiles (CGACHARS, EGACHARS)"
also_known_as: ["xGACHARS"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["cat", "ca2"]
mime_types: []
platforms: ["DOS"]
developers: ["John Carmack"]
first_released: "<=1990"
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

# Catacomb tiles (CGACHARS, EGACHARS)

The 8x8 tiles that make up everything on the map in the DOS games Catacomb and Catacomb II: floors, walls, monsters and shots. There is one file for CGA cards and one for EGA.

## How to recognise it

Only by name: `CGACHARS` and `EGACHARS`, with the ending `.CAT` for the first game and `.CA2` for the second. There is no header. Other files of the games have the same endings.

## Versions and variants

| File | Colours | Bytes for each tile |
|---|---|---|
| `CGACHARS` | 4 | 16 |
| `EGACHARS` | 16 | 32 |

In the first game the tiles are inside the program.

## What opens it

| Program | What it does |
|---|---|
| [libgamegraphics](https://github.com/Malvineous/libgamegraphics) (open source; used by Camoto) | reads and writes both |

The source code of both games is public under the GNU GPL.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: Catacomb Tileset Format](https://moddingwiki.shikadi.net/wiki/Catacomb_Tileset_Format)
- [Catacomb II: `CATACOMB.C`](https://github.com/CatacombGames/TheCatacomb/blob/88947aa28b92be001ca093c613fb4b9c893c4cc5/CATACOMB.C) loads the files, and `EGAmove` in [`CATASM.ASM`](https://github.com/CatacombGames/TheCatacomb/blob/88947aa28b92be001ca093c613fb4b9c893c4cc5/CATASM.ASM) puts the EGA tiles in the card. This is the game's own source code
- [libgamegraphics: `tls-catacomb.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-catacomb.cpp)

## Samples

None recorded yet.

## Original software

[RGB Classic Games: Catacomb](https://www.classicdosgames.com/game/Catacomb.html), which lists it as freeware.

## Related formats

None known.

## Technical specification

The file is a plain row of tiles, each 8x8 pixels. The number of tiles is the file size divided by 16 (CGA) or 32 (EGA). Catacomb II always copies 2,048 EGA tiles, which is 65,536 bytes.

- **CGA:** 8 rows of 2 bytes. Each byte has 4 pixels of 2 bits, the leftmost in the highest bits.
- **EGA:** four planes of 8 bytes, one after another: blue, green, red, intensity. Each byte is one row, left pixel in the high bit.

There is no palette; the usual CGA and EGA colours are meant.

## Open questions and notes

- Pictures of any size, and the letters for the menus, are in other files, `CGAPICS` and `EGAPICS`. See [EGAPICS and CGAPICS graphics](../d/dangerous-dave-egapics.md).

## Sources

- [RGB Classic Games: Catacomb](https://www.classicdosgames.com/game/Catacomb.html) (year and author)
- [ModdingWiki: Catacomb Tileset Format](https://moddingwiki.shikadi.net/wiki/Catacomb_Tileset_Format)
- [Catacomb II: `CATACOMB.C`](https://github.com/CatacombGames/TheCatacomb/blob/88947aa28b92be001ca093c613fb4b9c893c4cc5/CATACOMB.C)
- [`CATASM.ASM`](https://github.com/CatacombGames/TheCatacomb/blob/88947aa28b92be001ca093c613fb4b9c893c4cc5/CATASM.ASM)
- [libgamegraphics: `tls-catacomb.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-catacomb.cpp)
