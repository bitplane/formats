---
id: pure3d-p3d
name: "Pure3D file (P3D)"
also_known_as: ["Radical Entertainment P3D", "Pure3D chunk file"]
kinds: ["3D model or scene", "animation", "texture"]
extensions: ["p3d"]
mime_types: []
platforms: ["Windows", "PlayStation 2", "Xbox", "GameCube"]
developers: ["Radical Entertainment"]
first_released: "<=2003"
date_basis: "sourced limit: the year of a game that uses it"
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

# Pure3D file (P3D)

The file of Radical Entertainment's graphics engine Pure3D. One file can hold meshes, skeletons, movements, pictures, materials, collision shapes and parts of a level, all as nested blocks. It is known from The Simpsons: Hit & Run (2003) and, with other blocks for meshes, from Prototype 2 (2012).

## How to recognise it

The file begins with the letters `P3D` and the byte FF (hex), then the number 12 as 4 bytes. A packed file begins with `P3DZ`. If the high byte comes first in the file's numbers, it begins with FF `D3P`. Unrelated formats use the same ending, for example [P3D (Pittsburgh Supercomputing Center)](../p/psc-p3d.md), [Bohemia Interactive model (P3D)](../b/bohemia-p3d-model.md) and [NHL Championship 2000 P3D picture](../n/nhl-championship-2000-p3d.md).

## Versions and variants

- The Simpsons: Hit & Run: every kind of value of a mesh has its own block.
- Prototype 2: a mesh is one block with a table of named values and a second block with the corner numbers.
- `P3DZ`: the same content, packed.

## What opens it

| Program | What it does |
|---|---|
| LuaP3DLib | library that reads and writes the blocks of The Simpsons: Hit & Run (open source, Lua) |
| p3dtool | takes a file apart into its blocks (open source) |
| Noesis | shows and converts models of Prototype 2 with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- LuaP3DLib, the file, its blocks and the unpacking: [`P3D2.lua`](https://github.com/Hampo/LuaP3DLib/blob/7a9587a58cb56148db15ba5ffd882c76c144423f/lib/P3D2.lua)
- LuaP3DLib, a mesh and its groups: [`MeshP3DChunk.lua`](https://github.com/Hampo/LuaP3DLib/blob/7a9587a58cb56148db15ba5ffd882c76c144423f/lib/P3DChunks/MeshP3DChunk.lua), [`OldPrimitiveGroupP3DChunk.lua`](https://github.com/Hampo/LuaP3DLib/blob/7a9587a58cb56148db15ba5ffd882c76c144423f/lib/P3DChunks/OldPrimitiveGroupP3DChunk.lua)
- LuaP3DLib, bones: [`SkeletonJointP3DChunk.lua`](https://github.com/Hampo/LuaP3DLib/blob/7a9587a58cb56148db15ba5ffd882c76c144423f/lib/P3DChunks/SkeletonJointP3DChunk.lua)
- LuaP3DLib, pictures: [`ImageP3DChunk.lua`](https://github.com/Hampo/LuaP3DLib/blob/7a9587a58cb56148db15ba5ffd882c76c144423f/lib/P3DChunks/ImageP3DChunk.lua)
- p3dtool: [`p3dtool.cpp`](https://github.com/ermaccer/p3dtool/blob/b45bbb927a49b628464c49e9126e70dc9a156217/p3dtool/p3dtool.cpp) and [`pure3d.h`](https://github.com/ermaccer/p3dtool/blob/b45bbb927a49b628464c49e9126e70dc9a156217/p3dtool/pure3d.h)
- Plug-in for Noesis: [`fmt_pt2_p3d.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/demonsangel/fmt_pt2_p3d.py)

## Samples

None recorded yet.

## Original software

- [The Simpsons: Hit & Run](https://archive.org/details/the-simpsons-hit-run_202107) (Windows, 2003)
- [Another copy](https://archive.org/details/The_Simpsons_Hit_and_Run) (three CDs)
- [Prototype 2](https://store.steampowered.com/app/115320/) at Steam (Windows, 2012)

## Related formats

None known.

## Technical specification

Low byte first, unless the first four bytes are the other way round.

**File head:** `P3D` and FF, the size of the head (12), the size of the file; 4 bytes each.

**Block head**, 12 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number that says what the block holds |
| 4 | 4 | size of this head and the block's own data |
| 8 | 4 | size of all, with the blocks inside it |

The blocks inside follow after the block's own data. A text is a length of 1 byte and the characters.

**Blocks in The Simpsons: Hit & Run** (numbers in hex; numbers in the data are 4 bytes):

| Block | Holds | Own data |
|---|---|---|
| 10000 | mesh | name, version, number of groups |
| 10002 | group of a mesh | version, name of the material, kind (0 triangles, 1 strip, 2 lines, 3 joined lines), bits of the corners, number of corners, of indices, of bones |
| 10005 | positions | number, then 3 floats each |
| 10006 | normals | number, then 3 floats each |
| 10007 | texture coordinates | number, channel, then 2 floats each |
| 10008 | colours | number, then blue, green, red, alpha |
| 1000A | corner numbers | number, then 4 bytes each |
| 1000B | bones of the corners | number, then 4 bytes each, the first of the four last |
| 1000C | weights | number, then 3 floats each |
| 1000D | bones of the group | number, then 4 bytes each |
| 4500 | skeleton | name, version, number of bones |
| 4501 | bone | name, parent, five numbers for the freedom and axes of the joint, matrix of 16 floats, row by row |
| 11000 | material | name and settings; blocks 11002 to 11005 hold one setting each: texture, whole number, float, colour |
| 19000 | texture | name, version, width, height, bits, depth of alpha, number of smaller levels, kind, use, priority |
| 19001 | picture | name, version, width, height, bits, palette yes or no, alpha yes or no, coding |
| 19002 | data of the picture | size, then the bytes |
| 121000 | movement | |

The coding of a picture: 0 raw, 1 PNG, 2 TGA, 3 BMP, 4 IPU, 5 DXT, 6 to 10 DXT1 to DXT5, 11 to 14 PlayStation 2 (4, 8, 16, 32 bits), 15 to 18 GameCube (the same four). With PNG, TGA and BMP the data is an ordinary file of that kind.

**Blocks of a mesh in Prototype 2:** 10040 names the values (`position`, `normal`, `tangent`, `tex0`) with offset, stride and number, and holds the corners; 10041 holds the corner numbers, 2 bytes each, as triangles; 11015 is the material, 11016 a texture with its use (`color`, `normal`, `specular`); 23000 is the skeleton, each bone with its parent and a matrix of 16 floats; 25002 joins meshes and materials.

**Packed files.** After `P3DZ` comes the size of the unpacked file. Then blocks until that size is reached: packed size, unpacked size (4 bytes each), data. The data is a row of steps, each begun by one byte:

- 16 or more: copy from what is already unpacked. The low 4 bits are the length. The distance back is the high 4 bits plus 16 times the next byte. If the low bits are 0, the length is 15, plus 255 for every zero byte that follows, plus the first byte that isn't zero; these bytes stand before the byte of the distance.
- 1 to 15: that many bytes are taken over as they are.
- 0: the same, with 15 more bytes than the number that follows, which is coded as above.

## Open questions and notes

- What the plug-in for Prototype 2 and LuaP3DLib have in common is the file head, the block head and the way texts are stored; the numbers of the mesh blocks differ.
- Packed files were checked against LuaP3DLib alone.
- p3dtool only lists block numbers and names; it says nothing about their content.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Simpsons:_Hit_%26_Run>
- [`P3D2.lua`](https://github.com/Hampo/LuaP3DLib/blob/7a9587a58cb56148db15ba5ffd882c76c144423f/lib/P3D2.lua)
- [`MeshP3DChunk.lua`](https://github.com/Hampo/LuaP3DLib/blob/7a9587a58cb56148db15ba5ffd882c76c144423f/lib/P3DChunks/MeshP3DChunk.lua)
- [`OldPrimitiveGroupP3DChunk.lua`](https://github.com/Hampo/LuaP3DLib/blob/7a9587a58cb56148db15ba5ffd882c76c144423f/lib/P3DChunks/OldPrimitiveGroupP3DChunk.lua)
- [`SkeletonJointP3DChunk.lua`](https://github.com/Hampo/LuaP3DLib/blob/7a9587a58cb56148db15ba5ffd882c76c144423f/lib/P3DChunks/SkeletonJointP3DChunk.lua)
- [`ImageP3DChunk.lua`](https://github.com/Hampo/LuaP3DLib/blob/7a9587a58cb56148db15ba5ffd882c76c144423f/lib/P3DChunks/ImageP3DChunk.lua)
- [`p3dtool.cpp`](https://github.com/ermaccer/p3dtool/blob/b45bbb927a49b628464c49e9126e70dc9a156217/p3dtool/p3dtool.cpp)
- [`pure3d.h`](https://github.com/ermaccer/p3dtool/blob/b45bbb927a49b628464c49e9126e70dc9a156217/p3dtool/pure3d.h)
- [`fmt_pt2_p3d.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/demonsangel/fmt_pt2_p3d.py)
