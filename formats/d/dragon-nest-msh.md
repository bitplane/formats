---
id: dragon-nest-msh
name: "MSH mesh (Dragon Nest)"
also_known_as: ["Eternity Engine mesh"]
kinds: ["3D model or scene"]
extensions: ["msh"]
mime_types: []
platforms: ["Windows"]
developers: ["Eyedentity Games"]
first_released: "<=2010"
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

# MSH mesh (Dragon Nest)

The meshes of the online game Dragon Nest (2010). A file has several parts and the names and places of the bones.

## How to recognise it

The file starts with the letters `Eternity Engine Mesh File 0.1`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis with the [plugin by finale00](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_DragonNest_msh.py) | reads the mesh, without the bones |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Noesis plugin `fmt_DragonNest_msh.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_DragonNest_msh.py)

## Samples

None recorded yet.

## Original software

- [Dragon Nest client 1362](https://archive.org/details/dragon-nest-v1362_202302), the edition by Nexon, February 2023, for Windows
- [Dragon Nest client 227](https://archive.org/details/data2_20260307), March 2017, for Windows

## Related formats

None known.

## Technical specification

Numbers have the low byte first. All names have 256 bytes, filled up with 0.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 256 | `Eternity Engine Mesh File 0.1` |
| 256 | 4 | version |
| 260 | 4 | number of parts |
| 264 | 8 | unknown |
| 272 | 24 | 6 floating point numbers, not used by the reader |
| 296 | 4 | number of bones |
| 300 | 8 | unknown |
| 308 | 716 | unknown |
| 1024 | 320 each | bones: name, then 64 bytes, called a matrix |
| | | parts |

**Part:**

1. a name (the remark says that it is the root of the scene) and the name of the part
2. number of points, number of indexes and an unknown number (4 bytes each)
3. a byte that is 0 for single triangles and anything else for a strip, then three bytes
4. 496 unknown bytes
5. the indexes, 2 bytes each
6. all places (x, y, z), then all normals, then all places on the texture (u, v), as floating point numbers of 4 bytes
7. only if the file has bones: for each point four bone numbers (2 bytes each), after them for each point four weights (floating point). Then the number of bones of this part (4 bytes) and their names. The bone numbers probably count in this list

The file doesn't name a texture. The reader takes the name of the part with the ending `.dds`.

## Open questions and notes

- The header before the bones has exactly 1024 bytes, which supports the reader's numbers.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dragon_Nest>
- [Noesis plugin `fmt_DragonNest_msh.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_DragonNest_msh.py)
