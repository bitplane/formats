---
id: guild-wars-2-model
name: "Guild Wars 2 model (MODL)"
also_known_as: ["ArenaNet pack file, kind MODL", "PF model"]
kinds: ["3D model or scene"]
extensions: ["modl"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["ArenaNet"]
first_released: "<=2012"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Guild Wars 2 model (MODL)

Models of the online game Guild Wars 2. They are "pack files", a container the game uses for most of its data. The models lie in one large archive without names.

## How to recognise it

The file begins with `PF`; the four letters at byte 8 are `MODL`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Gw2Browser | looks into the game's archive, shows models and saves them (open source) |
| gw2formats | library with the structures of the game's files (open source, C++) |
| Noesis | shows and converts models with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Gw2Browser, reader for models: [`ModelReader.cpp`](https://github.com/rhoot/Gw2Browser/blob/8dcdb9bc466b8ac6391954672bcab689a89db837/src/Readers/ModelReader.cpp), [`ANetStructs.h`](https://github.com/rhoot/Gw2Browser/blob/8dcdb9bc466b8ac6391954672bcab689a89db837/src/ANetStructs.h), [`PackFile.cpp`](https://github.com/rhoot/Gw2Browser/blob/8dcdb9bc466b8ac6391954672bcab689a89db837/src/PackFile.cpp)
- gw2formats, the mesh block: [`ModelFileGeometry.h`](https://github.com/rhoot/gw2formats/blob/d3b3428c7eed2fbc4cc3aee7304f2afbacd2d706/include/gw2formats/pf/chunks/MODL/ModelFileGeometry.h), and the container: [`PackFile.h`](https://github.com/rhoot/gw2formats/blob/d3b3428c7eed2fbc4cc3aee7304f2afbacd2d706/include/gw2formats/pf/PackFile.h)
- Plug-in for Noesis: [`fmt_GW2_pf.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/demonsangel/Guild%20Wars%202/fmt_GW2_pf.py)

## Samples

None recorded yet.

## Original software

- [Guild Wars 2, English and French](https://archive.org/details/NCSoft_ArenaNet_Guild_Wars_2_WinXP_SP2_2012_Eng_Fre): 2012, for Windows, images of the two DVDs
- [Guild Wars 2, German](https://archive.org/details/guild-wars-2-germany): 28 August 2012
- [Guild Wars 2 for macOS](https://archive.org/details/gw-2_20230210_final): 2017
- [Guild Wars 2 on Steam](https://store.steampowered.com/app/1284210/): free to begin with

The files are not visible in the file lists.

## Related formats

None known.

## Technical specification

Low byte first; numbers have 4 bytes unless noted. **A place in the file is counted from the field in which it stands**, not from the start of the file.

File head:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `PF` |
| 2 | 2 | not certain |
| 4 | 2 | 0 |
| 6 | 2 | size of the head, 12 |
| 8 | 4 | kind of the file, `MODL` |

Block head:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | name of the block |
| 4 | 4 | size of what follows this field |
| 8 | 2 | version |
| 10 | 2 | size of the block head, 16 |
| 12 | 4 | place of the table of places |

**Block `GEOM`** begins with the number of meshes and the place of a list of places, one per mesh. A mesh:

| Size | Meaning |
|---|---|
| 8 | bits for visibility |
| 8 | morph targets: number, place |
| 4 | flags |
| 8 | corner numbers along the seams: number, place |
| 8 | name of the mesh, as a number |
| 24 | box, 6 floats |
| 8 | bounds: number, place; 28 bytes each: centre and extent (3 floats each), radius |
| 4 | number of the material |
| 4 | place of the material's name |
| 8 | bones: number, place; 8 bytes each |
| 4 | place of the description of the corners |

Description of the corners:

| Size | Meaning |
|---|---|
| 4 | number of corners |
| 4 | bits that say what a corner holds |
| 8 | corners: size in bytes, place |
| 8 | corner numbers: number, place; 2 bytes each, three to a triangle |
| 8 | further levels of detail: number, place |
| 8 | transforms: number, place |

The parts of a corner stand in the order of the bits:

| Bits (hex) | Part | Size |
|---|---|---|
| 1 | position, 3 floats | 12 |
| 2 | weights | 4 |
| 4 | bones | 4 |
| 8 | normal, 3 floats | 12 |
| 10 | colour | 4 |
| 20 | tangent | 12 |
| 40 | second tangent | 12 |
| 80 | tangents, packed | 12 |
| 100 to 8000 | texture coordinates, 2 floats for each bit | 8 |
| 10000 to 800000 | texture coordinates, 2 floats of 16 bits for each bit | 4 |
| 1000000 | not known | 48 |
| 2000000 | not known | 4 |
| 4000000 | not known | 4 |
| 8000000 | not known | 16 |
| 10000000 | position, 3 floats of 16 bits | 6 |
| 20000000 | not known | 12 |

**Block `MODL`** holds the materials: each has its file, flags and lists of textures and other values. A texture is named by a file reference of three numbers of 2 bytes. From the first two, a and b, comes the number of the file in the archive: FF00 (hex) × (b - 100 hex) + (a - 100 hex) + 1. A further number of 4 bytes says what the texture is for.

## Open questions and notes

- In the box and the name of a mesh the sources use other words: the plug-in reads eight floats where gw2formats has a name of 8 bytes and a box of 6 floats.
- Gw2Browser looks at only seven of the eight bits for texture coordinates of 16 bits.
- The versions of the blocks change with updates of the game. The sources describe the state at the time of the game's release and shortly after; later files were not checked.
- The ending is the one given to unpacked files; inside the game's archive the files have no names.

## Sources

- Date: <https://en.wikipedia.org/wiki/Guild_Wars_2>
- [`ModelReader.cpp`](https://github.com/rhoot/Gw2Browser/blob/8dcdb9bc466b8ac6391954672bcab689a89db837/src/Readers/ModelReader.cpp)
- [`ANetStructs.h`](https://github.com/rhoot/Gw2Browser/blob/8dcdb9bc466b8ac6391954672bcab689a89db837/src/ANetStructs.h)
- [`PackFile.cpp`](https://github.com/rhoot/Gw2Browser/blob/8dcdb9bc466b8ac6391954672bcab689a89db837/src/PackFile.cpp)
- [`ModelFileGeometry.h`](https://github.com/rhoot/gw2formats/blob/d3b3428c7eed2fbc4cc3aee7304f2afbacd2d706/include/gw2formats/pf/chunks/MODL/ModelFileGeometry.h)
- [`PackFile.h`](https://github.com/rhoot/gw2formats/blob/d3b3428c7eed2fbc4cc3aee7304f2afbacd2d706/include/gw2formats/pf/PackFile.h)
- [`fmt_GW2_pf.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/demonsangel/Guild%20Wars%202/fmt_GW2_pf.py)
