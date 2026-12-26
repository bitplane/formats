---
id: age-of-mythology-brg
name: "Age of Mythology model (BRG)"
also_known_as: ["BANG model"]
kinds: ["3D model or scene", "animation"]
extensions: ["brg"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Ensemble Studios"]
first_released: "2002"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/Age_of_Mythology), release of the game on 31 October 2002"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "versions"]
---

# Age of Mythology model (BRG)

The models of the strategy game Age of Mythology and its Extended Edition: units, buildings and plants. A file holds a mesh, its materials and points where other things are attached. Movement is stored as further meshes, one per key frame.

## How to recognise it

The file begins with the letters `BANG`. The first mesh begins with `MESI`, right behind the head or behind a record `ASET`.

## Versions and variants

- **Version of the mesh:** the readers know 13 to 22. The game's released files use the later ones; the AoM Model Editor writes 22.
- **Extended Edition:** it can keep a material in a file of its own with the ending `mtrl`.

## What opens it

| Program | What it does |
|---|---|
| [AoM Model Editor](https://github.com/ptasev/Age-of-Mythology/blob/c438e60b978e6900cbe7f6f85f2d5a64c9078b2f/src/AoMEngineLibrary/Graphics/Brg/BrgFile.cs) (C#) | reads and writes it |
| [AoM Blender Addon](https://github.com/MrTheRich/AoM-Blender-Addon/blob/59f676c6bcafc5b4b64dd36e454dcc8358b9659e/io_scene_brg/brg_import.py) (Python, for Blender) | reads it; unfinished |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [BrgFile.cs](https://github.com/ptasev/Age-of-Mythology/blob/c438e60b978e6900cbe7f6f85f2d5a64c9078b2f/src/AoMEngineLibrary/Graphics/Brg/BrgFile.cs), [BrgMesh.cs](https://github.com/ptasev/Age-of-Mythology/blob/c438e60b978e6900cbe7f6f85f2d5a64c9078b2f/src/AoMEngineLibrary/Graphics/Brg/BrgMesh.cs), [BrgMaterial.cs](https://github.com/ptasev/Age-of-Mythology/blob/c438e60b978e6900cbe7f6f85f2d5a64c9078b2f/src/AoMEngineLibrary/Graphics/Brg/BrgMaterial.cs) and the files beside them
- [brg_import.py](https://github.com/MrTheRich/AoM-Blender-Addon/blob/59f676c6bcafc5b4b64dd36e454dcc8358b9659e/io_scene_brg/brg_import.py), a second reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Granny 3D model, version 1 (GRN)](../g/granny-grn.md), the other model form of the game
- [Age of Empires III DDT](../a/age-of-empires-iii-ddt.md), pictures of the next game of the studio

## Technical specification

Numbers have the low byte first.

### Head

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `BANG` |
| 4 | 4 | not used |
| 8 | 4 | number of materials |
| 12 | 4 | not used |
| 16 | 4 | number of meshes |
| 20 | 4 | not used |
| 24 | 1 | revision, 3 |
| 25 | 3 | filler |

With more than one mesh a record `ASET` follows: number of frames (32 bits), then five 32-bit floats: 1 / number of frames, length of the movement in seconds, 1 / length, seconds per frame, frames per second; and 4 unused bytes.

Then come the meshes, each behind the letters `MESI`, and the materials, each behind `MTRL`. The first mesh is complete. The next ones are the same points at a later moment and take their faces from the first.

### Mesh head

| Size | Meaning |
|---|---|
| 2 | version |
| 2 | bits of the form: 1 always turned to the viewer, 8 the length of the movement is stored, 0x20 no loop, and others |
| 2 | number of points |
| 2 | number of faces |
| 1 | placing: 0 plain, 1 follows the ground |
| 1 | movement: 0 even key frames, 1 uneven key frames, 2 bones |
| 2 | number of user entries |
| 12 | centre |
| 4 | radius |
| 12 | centre of mass |
| 12 | point of the mouse |
| 2 | size of the second head, 40 in new files |
| 2 | flags |
| 12 | smallest x, y, z |
| 12 | largest x, y, z |

| Flag | Meaning |
|---|---|
| 1 | colours of the points change with the movement |
| 2 | has a picture |
| 8 | has a movement |
| 0x20 | colours for the points |
| 0x40 | has materials |
| 0x100 | has attachment points |
| 0x400 | a later frame |
| 0x800 | places in the picture change with the movement |
| 0x1000, 0x2000 | particles |
| 0x4000 | opacity for the points |

### Mesh data

In this order, for a mesh without particle points:

1. Points, three numbers each. In version 22 a number has 16 bits: they are the upper half of a 32-bit float, not a usual half float. Before that it is a 32-bit float.
2. Directions, three numbers each in the same form. In versions 13–17 two bytes per point, whose packing isn't known.
3. Places in the picture, two numbers each. Only with flag 2, and in a later frame only with flag 0x800 or 0x1000.
4. In the first mesh with flag 0x40, or with flag 0x1000: a material number of 16 bits per face, then three point numbers of 16 bits per face, then a material number of 16 bits per point.
5. User entries. The game as sold can't read them.
6. The second head.
7. Version 13: a name, as long as the second head says.
8. Attachment points, with flag 0x100. In versions 13–18 also without the flag when the second head counts any.
9. Colours, 4 bytes per point in the order blue, green, red, opacity. With flag 1, or in the first mesh with flag 0x20 or 0x4000.
10. Versions 14–19: a direction of three 32-bit floats per face.
11. First mesh with uneven key frames: a 32-bit float per key, the moment as a part of the whole length.
12. First mesh before version 22: two names for the shadow, as long as the second head says.

A mesh with flag 0x2000 has instead: the second head, the points as 32-bit floats, a 32-bit radius per point, user entries, attachment points.

### Second head

It has grown with the versions. A reader takes as many fields as the size allows.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of name entries of the attachment points (before version 19) |
| 2 | 2 | number of attachment points (before version 19) |
| 4 | 2 | length of the name |
| 6 | 2 | material of the particles |
| 8 | 4 | radius of the particles |
| 12 | 1 | number of materials |
| 13 | 3 | lengths of names for the shadow |
| 16 | 4 | length of the movement in seconds |
| 20 | 4 | time stamp of the material library |
| 24 | 4 | not used |
| 28 | 4 | scale at the export |
| 32 | 4 | number of uneven keys |
| 36 | 4 | number of different materials |

### Attachment points

From version 19 a head of 6 bytes comes first: number of points (16 bits), number of kinds (16 bits), a version of 1 or 2, an unused byte. Then lists follow with three numbers per point: up, forward, right (only from version 19; before that up × forward), position, smallest corner, largest corner. The numbers have the short form when the mesh has version 22 and the points have version 1.

After them comes one entry of 8 bytes for each kind: number of points of the kind (1 byte), 3 bytes filler, 4 bytes without use. Last come the point numbers, one byte each, kind after kind.

The kind is the number of the entry. Some of them: 0 general, 1 smoke, 3 and 4 left and right hand, 5 top of the head, 11 neck, 18 pelvis, 27 life bar, 28 flag of a garrison, 29–38 smoke, 49 gathering point, 50 fire, 51 decal, 52 corpse, 53 start of a shot, 54 its target.

### Material

| Size | Meaning |
|---|---|
| 4 | number of the material |
| 4 | flags |
| 4 | not used |
| 1 + 3 | length of the picture's name; filler |
| 4 × 12 | ambient, diffuse, specular and own light, three 32-bit floats each |
| n | name of the picture |
| 4 + n | flag 0x8000: length and name of a bump map |
| 4 | flag 0x20000: strength of the shine |
| 4 | flag 0x800000: opacity |
| 4 + n + n | flag 0x4000000: mode, share, two lengths of names; then the names of a cube map and of a picture |

Other flags: 1 has a picture, 0x10 and 0x20 repeat it across and down, 0x400 two-sided, 0x800, 0x1000 and 0x40000 colour of the player, 0x200000 added to the background, 0x400000 taken from it.

## Open questions and notes

- The Blender add-on says of its own names for the attachment points that they aren't right yet. The names above come from the C# library.
- The bytes 0x64 0x34 0x77 that the editor writes as filler have no known meaning.
- Still to find: packing of the normals in versions 13–17

## Sources

- [AoMEngineLibrary: BrgFile.cs](https://github.com/ptasev/Age-of-Mythology/blob/c438e60b978e6900cbe7f6f85f2d5a64c9078b2f/src/AoMEngineLibrary/Graphics/Brg/BrgFile.cs), [BrgHeader.cs](https://github.com/ptasev/Age-of-Mythology/blob/c438e60b978e6900cbe7f6f85f2d5a64c9078b2f/src/AoMEngineLibrary/Graphics/Brg/BrgHeader.cs), [BrgAsetHeader.cs](https://github.com/ptasev/Age-of-Mythology/blob/c438e60b978e6900cbe7f6f85f2d5a64c9078b2f/src/AoMEngineLibrary/Graphics/Brg/BrgAsetHeader.cs), [BrgMesh.cs](https://github.com/ptasev/Age-of-Mythology/blob/c438e60b978e6900cbe7f6f85f2d5a64c9078b2f/src/AoMEngineLibrary/Graphics/Brg/BrgMesh.cs), [BrgMeshHeader.cs](https://github.com/ptasev/Age-of-Mythology/blob/c438e60b978e6900cbe7f6f85f2d5a64c9078b2f/src/AoMEngineLibrary/Graphics/Brg/BrgMeshHeader.cs), [BrgMeshExtendedHeader.cs](https://github.com/ptasev/Age-of-Mythology/blob/c438e60b978e6900cbe7f6f85f2d5a64c9078b2f/src/AoMEngineLibrary/Graphics/Brg/BrgMeshExtendedHeader.cs), [BrgMeshFlag.cs](https://github.com/ptasev/Age-of-Mythology/blob/c438e60b978e6900cbe7f6f85f2d5a64c9078b2f/src/AoMEngineLibrary/Graphics/Brg/BrgMeshFlag.cs), [BrgMeshFormat.cs](https://github.com/ptasev/Age-of-Mythology/blob/c438e60b978e6900cbe7f6f85f2d5a64c9078b2f/src/AoMEngineLibrary/Graphics/Brg/BrgMeshFormat.cs)
- [BrgDummyCollection.cs](https://github.com/ptasev/Age-of-Mythology/blob/c438e60b978e6900cbe7f6f85f2d5a64c9078b2f/src/AoMEngineLibrary/Graphics/Brg/BrgDummyCollection.cs), [BrgDummyType.cs](https://github.com/ptasev/Age-of-Mythology/blob/c438e60b978e6900cbe7f6f85f2d5a64c9078b2f/src/AoMEngineLibrary/Graphics/Brg/BrgDummyType.cs), [BrgMaterial.cs](https://github.com/ptasev/Age-of-Mythology/blob/c438e60b978e6900cbe7f6f85f2d5a64c9078b2f/src/AoMEngineLibrary/Graphics/Brg/BrgMaterial.cs), [BrgMatFlag.cs](https://github.com/ptasev/Age-of-Mythology/blob/c438e60b978e6900cbe7f6f85f2d5a64c9078b2f/src/AoMEngineLibrary/Graphics/Brg/BrgMatFlag.cs), [BrgBinaryReader.cs](https://github.com/ptasev/Age-of-Mythology/blob/c438e60b978e6900cbe7f6f85f2d5a64c9078b2f/src/AoMEngineLibrary/Graphics/Brg/BrgBinaryReader.cs)
- [AoM Blender Addon: brg_import.py](https://github.com/MrTheRich/AoM-Blender-Addon/blob/59f676c6bcafc5b4b64dd36e454dcc8358b9659e/io_scene_brg/brg_import.py), [brg_util.py](https://github.com/MrTheRich/AoM-Blender-Addon/blob/59f676c6bcafc5b4b64dd36e454dcc8358b9659e/io_scene_brg/brg_util.py)
