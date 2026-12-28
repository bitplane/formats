---
id: quake-iii-md4
name: "Quake III MD4 skeletal model"
also_known_as: ["MD4"]
kinds: ["3D model or scene"]
extensions: ["md4"]
mime_types: []
platforms: ["Windows", "Linux", "Classic Mac OS"]
developers: ["id Software"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the game whose engine contains the reader"
registry_ids:
  just_solve: "MD4 (Quake)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Quake III MD4 skeletal model

MD4 is a model format with a skeleton that id Software put into the engine of Quake III Arena. The game itself does not use it: its figures are [MD3](../q/quake-3-md3.md) files. Companies that licensed the engine built their own formats on it.

## How to recognise it

The file begins with `IDP4`, followed by the version number 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Quake III Arena | the engine source has a reader and drawing code |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [qfiles.h](https://github.com/id-Software/Quake-III-Arena/blob/dbe4ddb10315479fc00086f08e25d968b4b43c49/code/qcommon/qfiles.h) of id Software: the structures
- [tr_animation.c](https://github.com/id-Software/Quake-III-Arena/blob/dbe4ddb10315479fc00086f08e25d968b4b43c49/code/renderer/tr_animation.c) of id Software: the code that draws the model
- [MD4 (Quake), at Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/MD4_(Quake))

## Samples

None recorded yet.

## Original software

The reader is in the engine of Quake III Arena, but the game itself has no such files:

- [Quake III Arena Demo](https://archive.org/details/Q3A-Demo) (Windows, 1999)
- [Quake III Arena](https://archive.org/details/Quake_III_Arena_Id_Software_1999) (CD, 1999)
- [Quake III Arena](https://store.steampowered.com/app/2200/) at Steam (1999)

## Related formats

- [Quake III MD3](../q/quake-3-md3.md) stores finished corners for each frame.
- [Return to Castle Wolfenstein MDC](../r/return-to-castle-wolfenstein-mdc.md) is a compressed MD3 of a game with the same engine.
- [MD5 mesh and animation](../m/md5-mesh-and-animation.md) is the skeleton format that id used after this one.

## Technical specification

All numbers are little-endian. Decimal numbers are 32-bit floats. The offsets of the header count from the start of the file, those of a detail level and of a surface from the start of that part.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `IDP4` |
| 4 | 4 | version, 1 |
| 8 | 64 | name |
| 72 | 4 | number of frames |
| 76 | 4 | number of bones, at most 128 |
| 80 | 4 | offset of the names of the bones, 64 bytes each |
| 84 | 4 | offset of the frames |
| 88 | 4 | number of detail levels |
| 92 | 4 | offset of the first detail level |
| 96 | 4 | length of the file |

A **frame** has the corners of its bounding box (6 decimals), its centre (3), its radius (1) and then for each bone a matrix of 3 rows with 4 decimals. The fourth number of a row is the shift.

A **detail level** has the number of surfaces, the offset of the first surface and the offset of its own end, which is where the next level begins.

A **surface**:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | identifier |
| 4 | 64 | name |
| 68 | 64 | name of the shader |
| 132 | 4 | number of the shader, filled in by the engine |
| 136 | 4 | distance back to the header, a negative number |
| 140 | 4 | number of corners |
| 144 | 4 | offset of the corners |
| 148 | 4 | number of triangles |
| 152 | 4 | offset of the triangles |
| 156 | 4 | number of entries in the list of bones |
| 160 | 4 | offset of the list of bones |
| 164 | 4 | offset of the end, where the next surface begins |

A **corner** has a normal (3 decimals), a texture coordinate (2) and the number of its weights. Then follow the weights of 20 bytes: number of the bone, weight, and a place of 3 decimals relative to that bone. The place in the model is the sum over all weights of the matrix applied to that place, times the weight.

A **triangle** is three numbers of corners.

## Open questions and notes

- The comment in the header file says that the number of the bone in a weight counts in the surface's own list of bones. The drawing code takes it directly as the number of a bone in the frame.
- No file with this layout from id Software is known to the sources read here.

## Sources

- Date: <https://en.wikipedia.org/wiki/Quake_III_Arena>
- [qfiles.h](https://github.com/id-Software/Quake-III-Arena/blob/dbe4ddb10315479fc00086f08e25d968b4b43c49/code/qcommon/qfiles.h)
- [tr_animation.c](https://github.com/id-Software/Quake-III-Arena/blob/dbe4ddb10315479fc00086f08e25d968b4b43c49/code/renderer/tr_animation.c)
- [MD4 (Quake), at Just Solve the File Format Problem](http://fileformats.archiveteam.org/wiki/MD4_(Quake))
