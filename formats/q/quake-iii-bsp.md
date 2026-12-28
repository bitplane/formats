---
id: quake-iii-bsp
name: "Quake III Arena map (BSP 46 and 47)"
also_known_as: ["IBSP 46", "Quake 3 BSP"]
kinds: ["3D model or scene"]
extensions: ["bsp"]
mime_types: []
platforms: ["Windows", "Linux", "Classic Mac OS"]
developers: ["id Software"]
first_released: "<=1999"
date_basis: "sourced limit: the release of Quake III Arena"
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

# Quake III Arena map (BSP 46 and 47)

The compiled levels of Quake III Arena and of several games built on its engine. The tree of cells is still there, but surfaces are now lists of triangles and curved patches, and light lies in square pictures of 128 by 128 pixels. Textures are named, together with the rules for drawing them.

## How to recognise it

The bytes `IBSP`, then the version 46 as a 32-bit number, little-endian. Quake II uses the same letters with 38.

## Versions and variants

| Version | Used by |
|---|---|
| 46 | Quake III Arena |
| 47 | Return to Castle Wolfenstein; its header file has the same signature and the number 47 |

## What opens it

| Program | What it does |
|---|---|
| Quake III Arena | the source of the game is public |
| Assimp | open-source library; reads the surfaces, textures and light |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [qfiles.h of Quake III Arena](https://github.com/id-Software/Quake-III-Arena/blob/dbe4ddb10315479fc00086f08e25d968b4b43c49/code/qcommon/qfiles.h): the structures
- [tr_bsp.c](https://github.com/id-Software/Quake-III-Arena/blob/dbe4ddb10315479fc00086f08e25d968b4b43c49/code/renderer/tr_bsp.c) and [tr_light.c](https://github.com/id-Software/Quake-III-Arena/blob/dbe4ddb10315479fc00086f08e25d968b4b43c49/code/renderer/tr_light.c): how the game loads and uses them
- [qfiles.h of Return to Castle Wolfenstein](https://github.com/id-Software/RTCW-SP/blob/70951bc71b730efe6bcb07db7ae76ef0c4ae7c14/src/qcommon/qfiles.h)
- [Q3BSPFileParser.cpp of Assimp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/Q3BSP/Q3BSPFileParser.cpp)

## Samples

- [dexvert samples: quake3Map](https://sembiance.com/fileFormatSamples/poly/quake3Map/)

## Original software

- [Quake III Arena Demo](https://archive.org/details/Q3A-Demo) (Windows, 1999)
- [Quake III: Team Arena Demo](https://archive.org/details/QuakeIiiTeamArenaDemo) (2000)
- [Quake III Arena](https://archive.org/details/Quake_III_Arena_Id_Software_1999) (CD, 1999)
- [Quake III Arena](https://store.steampowered.com/app/2200/) at Steam (1999)

## Related formats

- [Quake II map (BSP 38)](../q/quake-ii-bsp.md): the layout before it
- [Quake III MD3](../q/quake-3-md3.md): the models of the same game
- [Return to Castle Wolfenstein MDC](../r/return-to-castle-wolfenstein-mdc.md)
- [Quake MAP](../q/quake-map.md): the text file that a level is compiled from

## Technical specification

All numbers are little-endian, all whole numbers have 32 bits. After signature and version come 17 entries of 8 bytes: offset from the start of the file, and length in bytes.

| Entry | Table | Record |
|---|---|---|
| 0 | entities | text, with pairs of key and value in quotes between braces |
| 1 | shaders | 72 bytes: name (64), flags of the surface (4), flags of the content (4) |
| 2 | planes | 16 bytes: normal (three floats), distance (float); planes come in pairs, one the opposite of the other |
| 3 | nodes | 36 bytes: plane, two children, lowest and highest corner of the box |
| 4 | leaves | 48 bytes: cluster (-1 is solid), area, box (6), first entry and number in table 5, first entry and number in table 6 |
| 5 | surfaces of the leaves | 4 bytes |
| 6 | brushes of the leaves | 4 bytes |
| 7 | models | 40 bytes: box (six floats), first surface, number of surfaces, first brush, number of brushes |
| 8 | brushes | 12 bytes: first side, number of sides, shader |
| 9 | sides of the brushes | 8 bytes: plane, shader |
| 10 | corners | 44 bytes, see below |
| 11 | corner numbers of the triangles | 4 bytes, counted from the first corner of the surface |
| 12 | fogs | 72 bytes: name of the shader (64), brush, visible side or -1 |
| 13 | surfaces | 104 bytes, see below |
| 14 | light pictures | 49,152 bytes: 128 by 128 pixels, red, green, blue |
| 15 | light in the room | 8 bytes, see below |
| 16 | visibility | count of clusters, bytes per cluster, then the bits, not packed |

A negative child of a node is a leaf: leaf number = -child - 1.

Corner

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | position, three floats |
| 12 | 8 | position in the texture, two floats |
| 20 | 8 | position in the light picture, two floats |
| 28 | 12 | normal, three floats |
| 40 | 4 | colour: red, green, blue, alpha |

Surface

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | shader |
| 4 | 4 | fog |
| 8 | 4 | kind: 1 flat, 2 patch, 3 loose triangles, 4 flare |
| 12 | 4 | first corner |
| 16 | 4 | number of corners |
| 20 | 4 | first entry in table 11 |
| 24 | 4 | number of entries |
| 28 | 4 | number of the light picture; negative if there is none |
| 32 | 8 | place in the light picture, x and y |
| 40 | 8 | width and height there |
| 48 | 12 | origin of the light picture in the room, three floats |
| 60 | 36 | three vectors; for a patch the first two are a box |
| 96 | 4 | width of the patch in corners |
| 100 | 4 | height of the patch in corners |

A patch is a net of control points with odd numbers of columns and rows; each 3 by 3 of them, overlapping by one, make a curved piece of the second degree.

Light in the room: samples on a grid of 64 by 64 by 128 units, unless the entity `worldspawn` gives another size under `gridsize`. The first sample lies at the first grid point inside the box of model 0; x runs fastest, then y, then z. A sample has three bytes of ambient colour, three bytes of colour from one direction, and two bytes for that direction. With a = byte 6 and b = byte 7, 256 being a full turn, the direction is x = cos b · sin a, y = sin b · sin a, z = cos a.

## Open questions and notes

The colours of light are shifted up by the game before use, depending on its settings, so the raw bytes look dark. Assimp was used for comparison of the list of tables and the corner only.

## Sources

- Date: <https://en.wikipedia.org/wiki/Quake_III_Arena>
- [qfiles.h of Quake III Arena](https://github.com/id-Software/Quake-III-Arena/blob/dbe4ddb10315479fc00086f08e25d968b4b43c49/code/qcommon/qfiles.h)
- [tr_bsp.c](https://github.com/id-Software/Quake-III-Arena/blob/dbe4ddb10315479fc00086f08e25d968b4b43c49/code/renderer/tr_bsp.c)
- [tr_light.c](https://github.com/id-Software/Quake-III-Arena/blob/dbe4ddb10315479fc00086f08e25d968b4b43c49/code/renderer/tr_light.c)
- [qfiles.h of Return to Castle Wolfenstein](https://github.com/id-Software/RTCW-SP/blob/70951bc71b730efe6bcb07db7ae76ef0c4ae7c14/src/qcommon/qfiles.h)
- [Q3BSPFileParser.cpp of Assimp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/Q3BSP/Q3BSPFileParser.cpp)
