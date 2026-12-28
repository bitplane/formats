---
id: discworld-noir-models
name: "Discworld Noir models"
also_known_as: ["Tinsel Noir model"]
kinds: ["3D model or scene"]
extensions: ["rbh", "gbl", "vmc", "h"]
mime_types: []
platforms: ["Windows"]
developers: ["Perfect Entertainment"]
first_released: "<=1999"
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

# Discworld Noir models

The characters of the adventure game Discworld Noir (1999) are 3D models on painted backgrounds. A model takes four files: two text files with names and offsets, a binary file with the geometry and movement, and one with textures. Tinsel is the name of the game's engine.

## How to recognise it

The `.rbh` file begins with `PIFF`, a size of 4 bytes, and `RBHF` and `RBHH`. The `.h` and `.gbl` files are texts of lines that begin with `#define`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ScummVM | plays the game and loads the models |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM's loader: [spriter.cpp](https://github.com/scummvm/scummvm/blob/38b68a118dce2b247cfb0811f91748a509b61abb/engines/tinsel/noir/spriter.cpp) and [spriter.h](https://github.com/scummvm/scummvm/blob/38b68a118dce2b247cfb0811f91748a509b61abb/engines/tinsel/noir/spriter.h)

## Samples

- [Discworld Noir](https://archive.org/details/disc-noir): `DiscNoir/cd1/lewton.gbl`, `lewton.rbh`, `lewton.vmc`, `lewton_dagofish.rbh` (not opened)

## Original software

- [Discworld Noir, German edition](https://archive.org/details/disc-noir), 1999, for Windows
- [Discworld Noir, English edition](https://archive.org/details/discworld-noir-usa), 1999, three discs, for Windows
- [Discworld Noir, edition of 2003](https://archive.org/details/discworld-noir-europe-en-es-it-disc-1-rerelease-20030203), the first disc, in English, Spanish and Italian

## Related formats

- [Discworld film (BMV)](../d/discworld-2-bmv.md) is the film format of the game before it.

## Technical specification

Numbers in the binary files have the low byte first.

**`.h`** gives four numbers for each animation: `NAME_MESH_NUM`, `NAME_TRANSLATE_NUM`, `NAME_ROTATE_NUM`, `NAME_SCALE_NUM`.

**`.gbl`** says where the tables lie. For each table there is an offset and, with `_hunk` at the end of the name, the number of the hunk: `MESH_TABLES`, `RENDER_PROGRAM`, `TRANSLATE_TABLES`, `ROTATE_TABLES`, `SCALE_TABLES`. Names with `SHADOW` belong to the shadow.

**`.rbh`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PIFF` |
| 4 | 4 | file size |
| 8 | 4 | `RBHF` |
| 12 | 4 | `RBHH` |
| 16 | 4 | size of the list of hunks, 12 bytes for each |

An entry of the list has 4 bytes for a pointer, the size (4), bits (2) and 2 bytes of filling. Then come blocks with a name and a size. `BODY` holds the data of the next hunk. `RELC` holds the number of a hunk, the number of the hunk it points into, and the offsets of the pointers.

**Meshes.** At the place given in the `.gbl` file: number of frames, number of entries (2 bytes each) and an offset for each frame. There lie the numbers of points and normals in all (4 bytes each) and an offset for each mesh. A mesh has five numbers: offset and count of the points, offset and count of the normals, offset of the faces. Points and normals are three floating-point numbers each.

**Faces** come in groups. A group has a count (2), a type (2) and the size of its data (4); a count of 0 ends the list.

| Bits of the type | Meaning |
|---|---|
| 0 | set: four corners; not set: three |
| 1 to 6 | 0 plain colour, 1 solid, 2 with texture |
| 7 | set: the back of the face is drawn as well |

Each face has eight 2-byte numbers. The first three or four are the corners; each stands for a point and for the normal with the same number. ScummVM does not use the other ones. A face with a plain colour adds 4 bytes, with red in the lowest. A face with a texture adds two floating-point numbers per corner (the place in the texture in pixels), the number of the texture (2 bytes) and 2 bytes of filling.

**Movement.** The tables have the number of frames and of entries (2 bytes each) and an offset per frame. Positions and sizes are three floating-point numbers. Rotations are three 4-byte numbers of which 12 bits are used for a full turn.

**The render program** is a list of 2-byte commands that build the figure from its parts:

| Number | Command |
|---|---|
| 1, 2 | keep a copy of the matrix, take it away |
| 4 | transform with the next entry of the tables |
| 5, 6, 7, 8 | move along x, y, z, or all three |
| 9, 10, 11, 17 | turn around x, y, z, or all three |
| 16 | end |

**`.vmc`** holds the texture. ScummVM reads blocks with a place and a size, four 2-byte numbers each, until all four are zero, and fills four pages of 256 × 256 pixels with 1 byte per pixel. The colours come from a palette in the game's own files with 5, 6 and 5 bits.

## Open questions and notes

- ScummVM turns the 12-bit angle into degrees by dividing by 4095, not 4096.
- No reader other than ScummVM was looked for.

## Sources

- Date: <https://en.wikipedia.org/wiki/Discworld_Noir>
- [spriter.cpp](https://github.com/scummvm/scummvm/blob/38b68a118dce2b247cfb0811f91748a509b61abb/engines/tinsel/noir/spriter.cpp)
- [spriter.h](https://github.com/scummvm/scummvm/blob/38b68a118dce2b247cfb0811f91748a509b61abb/engines/tinsel/noir/spriter.h)
