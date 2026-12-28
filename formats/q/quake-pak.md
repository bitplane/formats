---
id: quake-pak
name: "Quake PAK"
also_known_as: ["Quake pack file", "id PAK"]
kinds: ["document, catalogue or container"]
extensions: ["pak"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["id Software"]
first_released: "<=1996"
date_basis: "sourced limit: Quake came out in 1996, [Quake](https://en.wikipedia.org/wiki/Quake_%28video_game%29)"
registry_ids:
  just_solve: "Quake_PAK"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Quake PAK

The archive in which Quake and Quake II keep their levels, models, textures, pictures and sounds. It is a folder tree put into one file, without compression.

## How to recognise it

The first four bytes are `PACK` (50 41 43 4B). The third number of the header, the size of the directory, is a multiple of 64.

Many unrelated archive formats also use the ending `.pak`.

## Versions and variants

Quake and Quake II use the same layout. They differ only in the number of files that the game accepts: up to 2048 in Quake and up to 4096 in Quake II.

## What opens it

| Program | What it does |
|---|---|
| TrenchBroom | map editor, open source; reads the files to get at the textures |
| Game Extractor | lists and unpacks the archives |
| Quake, Quake II | the source code of both games is public |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [common.c](https://github.com/id-Software/Quake/blob/bf4ac424ce754894ac8f1dae6a3981954bc9852d/WinQuake/common.c) of Quake, with the structures and the reader
- [qfiles.h](https://github.com/id-Software/Quake-2/blob/372afde46e7defc9dd2d719a1732b8ace1fa096e/qcommon/qfiles.h) and [files.c](https://github.com/id-Software/Quake-2/blob/372afde46e7defc9dd2d719a1732b8ace1fa096e/qcommon/files.c) of Quake II
- [IdPakFileSystem.cpp](https://github.com/TrenchBroom/TrenchBroom/blob/adf452f7af039e1bd8c7a5562b56eaef70bf6a7c/common/src/IO/IdPakFileSystem.cpp), the reader of TrenchBroom, which agrees with the games
- [Plugin_PAK_PACK.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_PAK_PACK.java) of Game Extractor, the same layout; it also lists other games that use it

## Samples

- [dexvert samples: quakePAK](https://sembiance.com/fileFormatSamples/archive/quakePAK/)

## Original software

- [Quake: Episode 1, shareware 1.01](https://archive.org/details/quake-episode-1-shareware) (CD, 1996)
- [Quake Shareware Disc](https://archive.org/details/quake-sw) (1996)
- [Quake](https://store.steampowered.com/app/2310/) at Steam (1996)

## Related formats

- [Quake and Half-Life map (BSP 29 and 30)](../q/quake-bsp.md), [Quake MDL](../q/quake-mdl.md), [Quake sprite (SPR / SP2)](../q/quake-sprite.md), [Quake 2D graphic (LMP)](../q/quake-2d-graphic.md): files found in Quake's archives
- [Quake II map (BSP 38)](../q/quake-ii-bsp.md), [MD2 model (Quake II)](../q/quake-2-md2.md), [Quake 2 Texture](../q/quake-2-texture.md): files found in the archives of Quake II
- [Half-Life / Quake WAD texture (MIP)](../h/half-life-quake-wad-texture.md): the other container of these games, for textures
- [Quake map source (MAP)](../q/quake-map.md): the source of the levels

## Technical specification

All numbers are little-endian.

**Header**, 12 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PACK` |
| 4 | 4 | place of the directory, from the start of the file, signed 32 bits |
| 8 | 4 | size of the directory in bytes, signed 32 bits |

**Directory**, one entry of 64 bytes for each file. The number of files is the size of the directory divided by 64.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 56 | name with path, such as `maps/start.bsp`, ends with a zero byte |
| 56 | 4 | place of the file's data, from the start of the archive, signed 32 bits |
| 60 | 4 | size of the file in bytes, signed 32 bits |

The data of each file is stored as it is.

**How the games use the archives.** Quake loads `pak0.pak`, `pak1.pak` and so on from its folder until a number is missing. Quake II tries the numbers 0 to 9 and passes over those that are missing. A later archive goes first when a file is looked for, so it can replace files of an earlier one. Quake also calculates a 16-bit checksum of the directory. It compares this and the number of files with fixed values, to find out whether the game has been changed.

## Open questions and notes

- The directory may stand anywhere in the file, as its place is in the header.
- Later games of id Software use ZIP files with the ending `.pk3` instead (according to Just Solve).

## Sources

- [common.c](https://github.com/id-Software/Quake/blob/bf4ac424ce754894ac8f1dae6a3981954bc9852d/WinQuake/common.c)
- [qfiles.h](https://github.com/id-Software/Quake-2/blob/372afde46e7defc9dd2d719a1732b8ace1fa096e/qcommon/qfiles.h)
- [files.c](https://github.com/id-Software/Quake-2/blob/372afde46e7defc9dd2d719a1732b8ace1fa096e/qcommon/files.c)
- [IdPakFileSystem.cpp](https://github.com/TrenchBroom/TrenchBroom/blob/adf452f7af039e1bd8c7a5562b56eaef70bf6a7c/common/src/IO/IdPakFileSystem.cpp)
- [Plugin_PAK_PACK.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_PAK_PACK.java)
