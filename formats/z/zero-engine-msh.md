---
id: zero-engine-msh
name: "Zero Engine model (MSH)"
also_known_as: ["Star Wars Battlefront MSH"]
kinds: ["3D model or scene", "animation"]
extensions: ["msh"]
mime_types: []
platforms: ["Windows"]
developers: ["Pandemic Studios"]
first_released: "<=2002"
date_basis: "sourced limit: the year of the first game named for the format"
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

# Zero Engine model (MSH)

The form in which models for the games Star Wars: Battlefront and Star Wars: Battlefront II are written before they are packed for the game. People who make their own maps and figures for these games use it.

## How to recognise it

The file begins with `HEDR`. Further on stands `MSH2`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| SWBF-msh-Blender-IO | add-on for Blender, reads and writes the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Schlechtwetterfront: description of the format](https://schlechtwetterfront.github.io/ze_filetypes/msh.html)
- [SWBF-msh-Blender-IO: the reader](https://github.com/PrismaticFlower/SWBF-msh-Blender-IO/blob/309ee33e15e3edfbe7d2d82f011fd13d73d3ceaa/addons/io_scene_swbf_msh/msh_scene_read.py)

## Samples

None recorded yet.

## Original software

The tools for people who make their own maps, Star Wars: Battlefront II Mod Tools, came out free of charge as a beta in [February 2006](https://worthplaying.com/article/2006/2/21/news/31247-star-wars-battlefront-ii-mod-tools-beta-available-now). A [site with their documentation](https://sites.google.com/site/swbf2modtoolsdocumentation) names places to download them. Those were not checked.

- [XSI2MSHExporter](https://github.com/Acewell/XSI2MSHExporter/tree/d84f8272305b6a427581a21d4c01af19a0628952), the source of Pandemic's export program for Softimage XSI

## Related formats

- [MSH mesh (Dragon Nest)](../d/dragon-nest-msh.md), [MSH model (RF Online)](../r/rf-online-msh.md), [MSH model (Lego Island 2)](../l/lego-island-2-msh.md), [Gmsh mesh (MSH)](../g/gmsh-mesh.md): other formats with the same ending

## Technical specification

Numbers are little-endian. The file is a tree of chunks: four letters, a 32-bit size without these eight bytes, and the data or further chunks.

| Chunk | Inside | Contents |
|---|---|---|
| `HEDR` | – | everything else |
| `MSH2` | `HEDR` | the scene |
| `SINF` | `MSH2` | name of the scene, first and last frame, frames per second, bounds |
| `CAMR` | `MSH2` | camera |
| `MATL` | `MSH2` | number of materials, then a `MATD` for each |
| `MODL` | `MSH2` | one object; there can be many |
| `SKL2`, `BLN2` | `HEDR` | bones for the animation, and how they are blended |
| `ANM2` | `HEDR` | movements |
| `CL1L` | `HEDR` | end |

A **material** has a name (`NAME`), colours (`DATA`: diffuse, specular and ambient colour with four floats each, and gloss), a chunk `ATRB` with flags and the kind of drawing, and up to four texture names in `TX0D` to `TX3D`.

An **object** has these chunks:

| Chunk | Contents |
|---|---|
| `MTYP` | kind: 0 empty, 1 moving mesh, 2 cloth, 3 bone, 4 fixed mesh, 6 shadow, 7 part that can break off |
| `MNDX` | number of the object |
| `NAME`, `PRNT` | its name, and the name of its parent |
| `FLGS` | flags; 1 means hidden |
| `TRAN` | size (three floats), rotation (a quaternion x, y, z, w) and position (three floats), in relation to the parent |
| `GEOM` | the geometry, with one or more `SEGM`, or cloth in `CLTH` |
| `ENVL` | in `GEOM`: the numbers of the bones that move the mesh |
| `SWCI` | shape for collision: a number for the kind and three floats |

A piece of a mesh (`SEGM`):

| Chunk | Contents |
|---|---|
| `MATI` | number of the material |
| `POSL`, `NRML`, `UV0L` | number of points, then positions, normals and texture coordinates as floats |
| `CLRL`, `CLRB` | a colour for each point, or one for all |
| `WGHT` | for each point four pairs of a bone number (32 bits) and a weight (float). The number counts in the list `ENVL`. |
| `NDXL` | polygons with a number of corners each |
| `NDXT` | triangles, 16 bits per corner |
| `STRP` | strips of triangles, 16 bits per corner |
| `SHDW` | the shadow |

In a strip the first two numbers have their highest bit set. That marks the beginning of a new strip. The direction of the corners changes with every triangle.

In `ANM2` the chunk `CYCL` names the movements, and `KFR3` holds the keys. For each bone it has a check number of the name, a kind, the number of positions and the number of rotations. A position is a frame number and three floats, a rotation a frame number and a quaternion.

## Open questions and notes

- `STRP` sometimes has two more bytes after its end that its size doesn't count.
- The names of bones appear in the animation only as check numbers. A reader has to work out the same number from the names in the objects.

## Sources

- Date: <https://en.wikipedia.org/wiki/Star_Wars:_The_Clone_Wars_(2002_video_game)>
- [Schlechtwetterfront: description of the format](https://schlechtwetterfront.github.io/ze_filetypes/msh.html)
- [SWBF-msh-Blender-IO: the reader](https://github.com/PrismaticFlower/SWBF-msh-Blender-IO/blob/309ee33e15e3edfbe7d2d82f011fd13d73d3ceaa/addons/io_scene_swbf_msh/msh_scene_read.py)
