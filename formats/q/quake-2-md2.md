---
id: quake-2-md2
name: "MD2 model (Quake II)"
also_known_as: ["IDP2", "Quake II alias model"]
kinds: ["3D model or scene", "animation"]
extensions: ["md2"]
mime_types: []
platforms: ["DOS", "Windows", "Linux", "Classic Mac OS"]
developers: ["id Software"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# MD2 model (Quake II)

The models of players, monsters and weapons in Quake II (1997) by id Software. One mesh of triangles is stored once, and the places of its points again for every frame of the animation. A place takes one byte for each axis. The game Hrot uses the format too, says Game Extractor.

## How to recognise it

The file starts with the letters `IDP2` and the version 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Quake II](https://github.com/id-Software/Quake-2) | the source of the game, published by its maker |
| [assimp](https://github.com/assimp/assimp) | reads one frame of the model for other programs |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the first frame |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Quake II, `qfiles.h`](https://github.com/id-Software/Quake-2/blob/372afde46e7defc9dd2d719a1732b8ace1fa096e/qcommon/qfiles.h): the layout, by the maker
- [assimp, `MD2Loader.cpp`](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/MD2/MD2Loader.cpp) and the table of directions, [`MD2NormalTable.h`](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/MD2/MD2NormalTable.h)
- [Game Extractor, `Viewer_MD2_IDP2.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_MD2_IDP2.java)

## Samples

- [dexvert samples: quake2Model](https://sembiance.com/fileFormatSamples/poly/quake2Model/)

## Original software

- [Quake II Demo](https://archive.org/details/QuakeII_1020) (Windows, 1997)
- [Quake II](https://store.steampowered.com/app/2320/) at Steam (1997)

## Related formats

- [Quake PAK](../q/quake-pak.md): the archive that holds the models

## Technical specification

Numbers have 4 bytes, low byte first, if nothing else is said. The header has 68 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `IDP2` |
| 4 | 4 | version, 8 |
| 8 | 4 | width of the skin in pixels |
| 12 | 4 | height of the skin |
| 16 | 4 | size of a frame in bytes |
| 20 | 4 | number of skins |
| 24 | 4 | number of points |
| 28 | 4 | number of places on the skin |
| 32 | 4 | number of triangles |
| 36 | 4 | length of the drawing commands, counted in numbers of 4 bytes |
| 40 | 4 | number of frames |
| 44 | 4 | offset of the skins |
| 48 | 4 | offset of the places on the skin |
| 52 | 4 | offset of the triangles |
| 56 | 4 | offset of the frames |
| 60 | 4 | offset of the drawing commands |
| 64 | 4 | offset of the end of the file |

All offsets count from the start of the file.

- **Skin:** a file name of 64 bytes.
- **Place on the skin:** two numbers of 2 bytes, across and down, in pixels. Divided by the width and the height of the skin they give 0 to 1. The top row of the skin is 0.
- **Triangle:** three point numbers, then three numbers of places on the skin, 2 bytes each. Both count from 0.
- **Frame:** a scale for x, y and z and a shift for x, y and z (floating point, 4 bytes each), a name of 16 bytes, then 4 bytes for each point: x, y, z and the number of a direction. A coordinate is byte × scale + shift. The direction is an index into a fixed table of 162 normals, which is part of the readers' source.
- **Drawing commands:** the same triangles as strips and fans. A number above 0 starts a strip with that many corners, a number below 0 a fan, and 0 is the end. A corner is a place on the skin as two floating point numbers, and a point number.

The most the game takes: 4096 triangles, 2048 points, 512 frames, 32 skins.

The z axis points up: assimp turns the model so that y does. It also changes the first and the last corner of each triangle to get its own order of corners.

## Open questions and notes

- Game Extractor divides both numbers of a place on the skin by the width, and takes the wrong entries from the list of places. Both look like slips. The text above follows the maker's file and assimp.

## Sources

- Date: <https://en.wikipedia.org/wiki/Quake_II>
- [Quake II, `qfiles.h`](https://github.com/id-Software/Quake-2/blob/372afde46e7defc9dd2d719a1732b8ace1fa096e/qcommon/qfiles.h)
- [assimp, `MD2Loader.cpp`](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/MD2/MD2Loader.cpp)
- [`MD2NormalTable.h`](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/MD2/MD2NormalTable.h)
- [Game Extractor, `Viewer_MD2_IDP2.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_MD2_IDP2.java)
