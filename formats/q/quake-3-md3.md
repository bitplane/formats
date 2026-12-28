---
id: quake-3-md3
name: "Quake III MD3"
also_known_as: ["IDP3", "MD3 model", "id Tech 3 model"]
kinds: ["3D model or scene", "animation"]
extensions: ["md3"]
mime_types: []
platforms: ["Windows", "Linux", "Classic Mac OS"]
developers: ["id Software"]
first_released: "<=1999"
date_basis: "sourced limit: the year of Quake III Arena"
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

# Quake III MD3

MD3 is the model format of Quake III Arena. A model has one or more surfaces, and each surface has the positions of its points for every frame. Named points called tags hold parts together: a head sits on a body, and a weapon in a hand.

## How to recognise it

The file starts with the letters `IDP3` and the 32-bit number 15.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Assimp | open library |
| Quake III Arena | the source code of the game is open |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Description of MD3 by PhaethonH, version of July 2011](https://icculus.org/homepages/phaethon/q3a/formats/md3format.html)
- [Quake III source: structures of the file, qfiles.h](https://github.com/id-Software/Quake-III-Arena/blob/dbe4ddb10315479fc00086f08e25d968b4b43c49/code/qcommon/qfiles.h)
- [Quake III source: how the game unpacks a normal, tr_surface.c](https://github.com/id-Software/Quake-III-Arena/blob/dbe4ddb10315479fc00086f08e25d968b4b43c49/code/renderer/tr_surface.c)
- [Assimp: structures, MD3FileData.h](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/MD3/MD3FileData.h)

## Samples

- [dexvert samples: quake3Model](https://sembiance.com/fileFormatSamples/poly/quake3Model/)

## Original software

- [Quake III Arena Demo](https://archive.org/details/Q3A-Demo) (Windows, 1999)
- [Quake III: Team Arena Demo](https://archive.org/details/QuakeIiiTeamArenaDemo) (2000)
- [Quake III Arena](https://archive.org/details/Quake_III_Arena_Id_Software_1999) (CD, 1999)
- [Quake III Arena](https://store.steampowered.com/app/2200/) at Steam (1999)

## Related formats

- [MD2 model (Quake II)](../q/quake-2-md2.md): the format of the game before
- [Return to Castle Wolfenstein MDC](../r/return-to-castle-wolfenstein-mdc.md): a smaller variant of MD3
- [MD5 mesh and animation](../m/md5-mesh-and-animation.md): the format that followed, with bones

## Technical specification

All numbers are little-endian. Integers and floats have 32 bits. Names have a fixed size of 64 bytes and end with a zero.

**Header (108 bytes):**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | letters `IDP3` |
| 4 | 4 | version, 15 |
| 8 | 64 | name of the model |
| 72 | 4 | flags |
| 76 | 4 | number of frames (at most 1024) |
| 80 | 4 | number of tags (at most 16) |
| 84 | 4 | number of surfaces (at most 32) |
| 88 | 4 | number of skins |
| 92 | 4 | place of the frames |
| 96 | 4 | place of the tags |
| 100 | 4 | place of the surfaces |
| 104 | 4 | place of the end of the file |

Places count from the start of the file.

**Frame (56 bytes):** lower corner and upper corner of a box, an origin, a radius and a name of 16 bytes.

**Tag (112 bytes):** a name, a position, and three directions of three floats each. All tags of the first frame come first, then those of the second.

**Surface.** They follow one another. Each has its own header, and its places count from the start of that surface:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | letters `IDP3` |
| 4 | 64 | name |
| 68 | 4 | flags |
| 72 | 4 | number of frames, the same as in the model |
| 76 | 4 | number of shaders (at most 256) |
| 80 | 4 | number of points (at most 4096) |
| 84 | 4 | number of triangles (at most 8192) |
| 88 | 4 | place of the triangles |
| 92 | 4 | place of the shaders |
| 96 | 4 | place of the texture coordinates |
| 100 | 4 | place of the points |
| 104 | 4 | end of the surface, where the next one starts |

- **Shader:** a name and a number that only the running game uses.
- **Triangle:** three point numbers, counted from 0 within the surface.
- **Texture coordinates:** two floats for each point. They are the same in all frames.
- **Points:** for each frame, all points: x, y and z as signed 16-bit numbers, to be divided by 64, and a packed normal of 16 bits.

**Normal.** The upper byte is an angle `lat` and the lower byte an angle `lng`. The game takes 256 as a full turn, the text by PhaethonH 255. x = cos(lat) × sin(lng), y = sin(lat) × sin(lng), z = cos(lng).

## Open questions and notes

- In the text by PhaethonH, the formulas for writing a normal give the two angles the opposite names from the formulas for reading. The formulas for reading are used above.
- The name of the texture isn't always in the file. The game can take it from a separate text file with the ending `.skin`.

## Sources

- Date: <https://en.wikipedia.org/wiki/Quake_III_Arena>
- [Description of MD3 by PhaethonH, version of July 2011](https://icculus.org/homepages/phaethon/q3a/formats/md3format.html)
- [Quake III source: structures of the file, qfiles.h](https://github.com/id-Software/Quake-III-Arena/blob/dbe4ddb10315479fc00086f08e25d968b4b43c49/code/qcommon/qfiles.h)
- [Quake III source: how the game unpacks a normal, tr_surface.c](https://github.com/id-Software/Quake-III-Arena/blob/dbe4ddb10315479fc00086f08e25d968b4b43c49/code/renderer/tr_surface.c)
- [Assimp: structures, MD3FileData.h](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/MD3/MD3FileData.h)
