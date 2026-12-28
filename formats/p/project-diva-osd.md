---
id: project-diva-osd
name: "Project Diva model (OSD)"
also_known_as: ["MOSD", "Project Diva object set"]
kinds: ["3D model or scene"]
extensions: ["osd", "bin"]
mime_types: []
platforms: ["PlayStation 3", "PlayStation Vita", "arcade"]
developers: ["Crypton Future Media", "Sega"]
first_released: "<=2014"
date_basis: "sourced limit: the year of Project Diva F 2nd, one of the games with .osd files"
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

# Project Diva model (OSD)

Models of the rhythm games of the series Hatsune Miku: Project Diva. A file holds a set of objects: meshes, materials, bones and the numbers of their textures. The textures themselves are in a second file.

## How to recognise it

Files with the ending `.osd` start with `MOSD`. The older ones, whose names end in `_obj.bin`, start with the number 0x5062500: `00 25 06 05` with the low byte first.

## Versions and variants

| Kind | Mark | Games |
|---|---|---|
| older | number 0x5062500 | name ends in `_obj.bin`; textures in `_tex.bin` |
| newer | `MOSD`, inside it the number 0x5062501 | F 2nd and X; textures in `.txd` |

MikuMikuLibrary calls the kinds DT, F and FT ("classic") and F2nd and X ("modern"). Files of F 2nd have the high byte first inside the blocks.

## What opens it

| Program | What it does |
|---|---|
| MikuMikuLibrary | reads and writes both kinds |
| Noesis | shows models of F 2nd with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Library MikuMikuLibrary: [`ObjectSet.cs`](https://github.com/blueskythlikesclouds/MikuMikuLibrary/blob/82380f1e40bbcf07d19c4ac8d0bdb95845be3628/MikuMikuLibrary/Objects/ObjectSet.cs), [`Object.cs`](https://github.com/blueskythlikesclouds/MikuMikuLibrary/blob/82380f1e40bbcf07d19c4ac8d0bdb95845be3628/MikuMikuLibrary/Objects/Object.cs), [`Mesh.cs`](https://github.com/blueskythlikesclouds/MikuMikuLibrary/blob/82380f1e40bbcf07d19c4ac8d0bdb95845be3628/MikuMikuLibrary/Objects/Mesh.cs) and [`SubMesh.cs`](https://github.com/blueskythlikesclouds/MikuMikuLibrary/blob/82380f1e40bbcf07d19c4ac8d0bdb95845be3628/MikuMikuLibrary/Objects/SubMesh.cs)
- Plug-in for Noesis: [`fmt_Project_Fiva_F_2nd_osd-txd.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/chrrox/import/beta/fmt_Project_Fiva_F_2nd_osd-txd.py)
- Forum topic by the author of the plug-in, from 2014: [Project Diva F 2nd Noesis .osd](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Project%20Diva%20F%202nd%20Noesis%20.osd_11412.md)

## Samples

None recorded yet.

## Original software

- [Hatsune Miku: Project Diva F 2nd](https://archive.org/details/hatsunemikupjdf2ndntscps3) (Sega, 18 November 2014, PlayStation 3): the American version
- [Hatsune Miku: Project Diva F 2nd, another copy](https://archive.org/details/hatsune-miku-project-diva-f-2nd.-play-station-3) (PlayStation 3)

## Related formats

- [TXP texture set (Hatsune Miku: Project Diva)](../p/project-diva-txd.md): the textures

## Technical specification

### Blocks of the newer kind

Each block has a head of 32 bytes with the low byte first:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | four letters |
| 4 | 4 | size of everything that belongs to the block |
| 8 | 4 | size of the head |
| 12 | 4 | not known |
| 16 | 4 | version |
| 20 | 4 | size of the data |
| 24 | 8 | not known |

| Letters | Content |
|---|---|
| `MOSD` | object set |
| `OMDL` | object |
| `OSKN` | bones |
| `OIDX` | corner numbers |
| `OVTX` | corners |
| `ENRS`, `POF0` | lists for changing the byte order and the places |
| `EOFC` | end |

### Object set

| Size | Meaning |
|---|---|
| 4 | 0x5062500 or 0x5062501 |
| 4 | number of objects |
| 4 | number of bones of all objects |
| 4 | place of the list of objects |
| 4 | place of the list of bones |
| 4 | place of the names |
| 4 | place of the numbers of the objects |
| 4 | place of the numbers of the textures |
| 4 | number of textures |

Files of X have places of 8 bytes. An object has a mark, 4 bytes, a sphere around it (16), the number and place of its meshes, and the number and place of its materials.

### Mesh

A mesh has 0xD8 bytes, in X 0x130:

| Size | Meaning |
|---|---|
| 4 | not used |
| 16 | sphere: middle and radius |
| 4 | number of parts |
| 4 | place of the parts |
| 4 | which fields a corner has, as bits |
| 4 | size of a corner |
| 4 | number of corners |
| 80 | 20 places, one for each kind of field |
| 4 | flags |
| 4 | number of the corner layout, newer kind only |
| 24 | zero |
| 64 | name |

| Bit | Field | Type in the older kind |
|---|---|---|
| 0 | position | 3 numbers |
| 1 | normal | 3 |
| 2 | tangent | 4 |
| 4 to 7 | texture coordinates 1 to 4 | 2 each |
| 8, 9 | colours 1 and 2 | 4 each |
| 10 | weights | 4 |
| 11 | bone numbers | 4 |
| 31 | newer kind | – |

In the older kind each field is a list of its own with floating-point numbers of 4 bytes. A bone number is stored three times too large; −1 stands for none.

In the newer kind the corners lie in the block `OVTX`, field after field for each corner:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | position, 4-byte floating-point numbers |
| 12 | 6 | normal, whole numbers of 2 bytes |
| 18 | 2 | not used |
| 20 | 8 | tangent, whole numbers of 2 bytes |
| 28 | 4 | texture coordinates 1, 2-byte floating-point numbers |
| 32 | 4 | texture coordinates 2 |
| 36 | 8 | colour, 2-byte floating-point numbers |
| 44 | 8 | weights, whole numbers of 2 bytes, if there are bones |
| 52 | 4 | bone numbers, 1 byte each and three times too large |

This is the layout for corners with two sets of texture coordinates. Each further set takes 4 bytes before the colour.

### Part of a mesh

A part has its sphere, the number of its material, 8 bytes that choose the texture coordinates, the list of its bones (2 bytes each), how the corners are joined, the size of the corner numbers (1, 2 or 4 bytes), and their number and place. In lists of joined triangles the highest value, 255 or 65535, starts a new strip.

## Open questions and notes

- The names of the kinds DT, F, FT, F2nd and X are those of the library.
- The date is that of Project Diva F 2nd. The older kind is older than that, but no source for its first game was opened.

## Sources

- Date: <https://en.wikipedia.org/wiki/Hatsune_Miku:_Project_DIVA_F_2nd>
- [`ObjectSet.cs`](https://github.com/blueskythlikesclouds/MikuMikuLibrary/blob/82380f1e40bbcf07d19c4ac8d0bdb95845be3628/MikuMikuLibrary/Objects/ObjectSet.cs)
- [`Object.cs`](https://github.com/blueskythlikesclouds/MikuMikuLibrary/blob/82380f1e40bbcf07d19c4ac8d0bdb95845be3628/MikuMikuLibrary/Objects/Object.cs)
- [`Mesh.cs`](https://github.com/blueskythlikesclouds/MikuMikuLibrary/blob/82380f1e40bbcf07d19c4ac8d0bdb95845be3628/MikuMikuLibrary/Objects/Mesh.cs)
- [`SubMesh.cs`](https://github.com/blueskythlikesclouds/MikuMikuLibrary/blob/82380f1e40bbcf07d19c4ac8d0bdb95845be3628/MikuMikuLibrary/Objects/SubMesh.cs)
- [`fmt_Project_Fiva_F_2nd_osd-txd.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/chrrox/import/beta/fmt_Project_Fiva_F_2nd_osd-txd.py)
- [Project Diva F 2nd Noesis .osd](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Project%20Diva%20F%202nd%20Noesis%20.osd_11412.md)
