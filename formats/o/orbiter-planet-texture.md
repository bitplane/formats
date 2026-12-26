---
id: orbiter-planet-texture
name: "Orbiter planet texture"
also_known_as: ["TEX", "Orbiter tree archive"]
kinds: ["texture", "document, catalogue or container"]
extensions: ["tex", "tree", "bin"]
mime_types: []
platforms: ["Windows"]
developers: ["Martin Schweiger"]
first_released: "<=2016"
date_basis: "sourced limit: the manual says that the older files were used before Orbiter 2016"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "MIME type"]
---

# Orbiter planet texture

The surface maps of planets and moons in Orbiter, a free simulator of space flight. A map is cut into many square pictures, and one file holds them all.

## How to recognise it

A `.tex` file begins with `DDS` and a space, like a single [DDS](../d/directdraw-surface.md) picture, but further pictures follow after the first.

The files that come with it begin with `PLTA0100` (the name ends in `_lmask.bin`) or `PLTS0101` (the name ends in `_tile.bin`). The newer archives begin with `TX` and the bytes 1 and 0, and end in `.tree`.

## Versions and variants

| Files | What they hold |
|---|---|
| `<planet>.tex` | the whole surface in up to 8 sizes |
| `<planet>_lmask.tex`, `<planet>_lmask.bin` | water and city lights for the same squares, and a list of which squares have them |
| `<planet>_tile.tex`, `<planet>_tile_lmask.tex`, `<planet>_tile.bin` | finer squares for parts of the surface, and a table that says where each one is |
| `Surf.tree`, `Mask.tree`, `Cloud.tree`, `Elev.tree`, `Elev_mod.tree`, `Label.tree` | one layer each, since Orbiter 2016 |

The simulator still reads the older files.

## What opens it

| Program | What it does |
|---|---|
| [Orbiter](https://github.com/orbitersim/orbiter) | The simulator. Its tools `pltex` (old files) and `texpack` (tree archives) are in the same place, with source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Orbiter Developer Manual, chapter on planets](https://github.com/orbitersim/orbiter/blob/263bf5d3f753cb04d70f22b6e9e93c8256602d44/Doc/Orbiter%20Developer%20Manual/PLANETS.tex): the tree archive with all fields.
- [Pltex.cpp](https://github.com/orbitersim/orbiter/blob/263bf5d3f753cb04d70f22b6e9e93c8256602d44/Utils/Pltex/Pltex.cpp): the program that writes the older files, with a description of `_lmask.bin` at the top.
- [TileMgr.cpp](https://github.com/orbitersim/orbiter/blob/263bf5d3f753cb04d70f22b6e9e93c8256602d44/OVP/D3D9Client/TileMgr.cpp): a reader of the older files, with their earliest forms.
- [ZTreeMgr.cpp](https://github.com/orbitersim/orbiter/blob/263bf5d3f753cb04d70f22b6e9e93c8256602d44/Src/Orbiter/ZTreeMgr.cpp) and [ZTreeMgr.h](https://github.com/orbitersim/orbiter/blob/263bf5d3f753cb04d70f22b6e9e93c8256602d44/Src/Orbiter/ZTreeMgr.h): the simulator's reader of tree archives.

## Samples

None recorded yet.

## Original software

Orbiter, with the command-line programs `pltex`, `plsplit` and `texpack`.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md) is the format of the pictures inside.
- [Orbiter elevation tile](../o/orbiter-elevation-tile.md) holds the heights of a square.
- [Orbiter mesh](../o/orbiter-mesh.md) holds the simulator's models.

## Technical specification

Numbers are little endian.

**`.tex`**

The file is a row of complete DDS files without anything between them. They use DXT1, and clouds and other maps with soft transparency use DXT5. In the `_lmask` files the colours are the city lights, and the transparent pixels are water.

`<planet>.tex` holds the sizes one after the other, from the coarsest:

| Level | Pictures | Pixels of a picture | First picture |
|---|---|---|---|
| 1 | 1 | 64 x 64 | 0 |
| 2 | 1 | 128 x 128 | 1 |
| 3 | 1 | 256 x 256 | 2 |
| 4 | 2 | 256 x 256 | 3 |
| 5 | 8 | 256 x 256 | 5 |
| 6 | 24 | 256 x 256 | 13 |
| 7 | 100 | 256 x 256 | 37 |
| 8 | 364 | 256 x 256 | 137 |

From level 5 on, the northern half comes first, then the southern half. Each half begins with the ring around the pole and ends at the equator. A ring near the pole has fewer pictures than one at the equator. At level 8 the rings have 6, 12, 18, 24, 28, 30, 32 and 32.

**`_lmask.bin`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `PLTA0100` |
| 8 | 4 | size of this header, 22 |
| 12 | 4 | all flags together |
| 16 | 4 | number of pictures |
| 20 | 1 | lowest level |
| 21 | 1 | highest level |
| 22 | 2 each | flags of each picture: bit 0 land, bit 1 water, bit 2 city lights |

A picture is in `_lmask.tex` only if it has both land and water, or lights. The oldest files have no `PLTA0100`: they start with the two levels, and each picture has one byte.

**`_tile.bin`**

After `PLTS0101` comes the number of records (4 bytes), then records of 32 bytes. The first 364 stand for the pictures of level 8.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | place of the picture in `_tile.tex`, in bytes; all bits set if there is none |
| 4 | 4 | the same for `_tile_lmask.tex` |
| 8 | 4 | not used |
| 12 | 4 | flags as above |
| 16 | 4 x 4 | numbers of the records for the four quarters, 0 if there is none |

In the northern half the quarters are in the order north-west, north-east, south-west, south-east. In the southern half the order is reversed.

In the oldest files `PLTS0101` is missing, and the first two fields count pictures of 32,896 bytes each.

**`.tree`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `TX`, 1, 0 |
| 4 | 4 | size of this header, 48 |
| 8 | 4 | flags, not used |
| 12 | 4 | where the data begin |
| 16 | 8 | size of all data |
| 24 | 4 | number of records |
| 28 | 4 each | records of the pictures for levels 1, 2 and 3 |
| 40 | 4 x 2 | records of the two pictures of level 4: west, then east |

A record has the place of the data, counted from where the data begin (8 bytes), the size after unpacking (4 bytes) and the records of the four quarters (4 bytes each). A quarter that is missing has all bits set. The size when packed is the distance to the next record's data. The quarters are in the order north-west, north-east, south-west, south-east.

Each piece is packed on its own with zlib. Unpacked, it is a DDS file of 512 x 512 pixels: DXT1 for the surface and the mask, DXT5 for clouds. Levels 1 and 2 have 128 x 128 and 256 x 256 pixels.

## Open questions and notes

- The manual's list of a tree record adds up to 28 bytes. The programs store it straight from memory, where a 64-bit number is likely to make the compiler round it up to 32. No file was opened to check this.
- The manual for the older files was not found; that part comes from the source alone.

## Sources

- Date: the Developer Manual, under "Planetary textures".
- [Orbiter Developer Manual, chapter on planets](https://github.com/orbitersim/orbiter/blob/263bf5d3f753cb04d70f22b6e9e93c8256602d44/Doc/Orbiter%20Developer%20Manual/PLANETS.tex)
- [Pltex.cpp](https://github.com/orbitersim/orbiter/blob/263bf5d3f753cb04d70f22b6e9e93c8256602d44/Utils/Pltex/Pltex.cpp)
- [TileMgr.cpp](https://github.com/orbitersim/orbiter/blob/263bf5d3f753cb04d70f22b6e9e93c8256602d44/OVP/D3D9Client/TileMgr.cpp)
- [ZTreeMgr.cpp](https://github.com/orbitersim/orbiter/blob/263bf5d3f753cb04d70f22b6e9e93c8256602d44/Src/Orbiter/ZTreeMgr.cpp)
- [ZTreeMgr.h](https://github.com/orbitersim/orbiter/blob/263bf5d3f753cb04d70f22b6e9e93c8256602d44/Src/Orbiter/ZTreeMgr.h)
