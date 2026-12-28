---
id: haydee-models
name: "Haydee models (MESH, SKEL, SKIN, MOTION)"
also_known_as: ["HD_CHUNK", "HD_DATA_TXT", "DMESH", "DSKEL", "DMOT", "DPOSE", "OUTFIT"]
kinds: ["3D model or scene", "animation"]
extensions: ["mesh", "skel", "skeleton", "skin", "motion", "pose", "mtl", "dmesh", "dskel", "dmot", "dpose", "outfit"]
mime_types: []
platforms: ["Windows"]
developers: ["Haydee Interactive"]
first_released: "<=2016"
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

# Haydee models (MESH, SKEL, SKIN, MOTION)

The models, skeletons, movements and materials of the game Haydee (2016) and its successor. The game comes with an editor, and players make their own figures for it. Most kinds exist twice: as text for the editor, with a "d" before the ending, and as binary for the game.

## How to recognise it

- Binary: the text `HD_CHUNK` at 0. In files of skeletons, movements and materials the kind stands at 28: `skeleton`, `motion` or `material`.
- Text: `HD_DATA_TXT` at the start, as UTF-8, or as UTF-16 with the mark `FF FE`.
- Older movements: the text `HD_MOTION` at 0.

## Versions and variants

| Contents | Binary | Text |
|---|---|---|
| mesh | `.mesh` | `.dmesh` |
| skeleton | `.skel`, `.skeleton` | `.dskel` |
| link between mesh and skeleton | `.skin` | in the `.dmesh` |
| movement | `.motion` | `.dmot` |
| pose | `.pose` | `.dpose` |
| material | `.mtl` | `.mtl` |
| list of meshes, skins and materials of a figure | | `.outfit` |

## What opens it

| Program | What it does |
|---|---|
| [HaydeeTools](https://github.com/johnzero7/HaydeeTools) | add-on for Blender; reads and writes the files of both games |
| Edith | the editor that comes with the game (closed program) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [HaydeeImporter.py](https://github.com/johnzero7/HaydeeTools/blob/0c9cf092443490559be61d9ad81eb8e5d8560845/HaydeeImporter.py) in HaydeeTools: the only reader found in a search on GitHub.
- No description by the maker was found.

## Samples

None recorded yet.

## Original software

- [Haydee, demo](https://archive.org/details/haydee-demo): August 2016, `Haydee Demo.rar` (80,376,251 bytes); the figures are in `Haydee/Packs/Actors.pack` (109,317,971 bytes)
- [Haydee on Steam](https://store.steampowered.com/app/530890/): sold for Windows, 26 September 2016

## Related formats

None known.

## Technical specification

### Binary files

Little-endian; numbers have 32 bits and "float" is a 32-bit floating-point number.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 20 | `HD_CHUNK`, filled with zero bytes |
| 20 | 4 | number of entries |
| 24 | 4 | size of the data |
| 28 | … | entries of 48 bytes |
|  | … | the data |

An entry is a name of 32 bytes, the size and the offset of its value, the number of entries below it, and the first of them. Offsets count from the end of the table. The first entry names the kind of the file.

- **Mesh:** the data start with the number of vertices, the number of indices, and two corners of a box (six floats). Then 60 bytes for each vertex: position x, y, z, texture coordinate u, v (floats), colour R, G, B, A (bytes), normal, tangent and bitangent (three floats each). Then the indices, 32 bits each, counted from 0, three per triangle.
- **Skin:** the number of vertices and of bones. For each vertex four weights (floats) and four bone numbers (bytes). For each bone 112 bytes: its name (32 bytes), a matrix of 16 floats, and four floats more.
- **Skeleton:** the entry `bones` has at least 112 bytes for each bone: name (32 bytes), a matrix of 16 floats, number of the parent, width, height, length (floats), flags. The four floats of an axis stand together, the position last. `joints` holds limits for twisting and swinging, `fixes` rules for helper bones.
- **Movement:** `tracks` has 36 bytes for each bone: its name (32 bytes) and the number of its first key. `keys` has 28 bytes for each key: position x, y, z and a quaternion, all floats, one key per picture of the movement. The add-on names the quaternion's numbers x, z, y, w in this order.
- **Older movement:** the text in 20 bytes, then the number of keys, bones, first picture, duration, number of pictures and size of the data. Keys start at 44 and the tracks follow them, both as above.
- **Pose:** the number of bones, then 60 bytes for each: position and quaternion as in a key, then the name (32 bytes).
- **Material:** entries `type` (0 opaque, 1 mask, 2 hair), `twoSided`, `width`, `height`, `autouv`, `diffuseMap`, `normalMap`, `specularMap`, `emissionMap`, `censorMap`, `maskMap`, `surface` and `speculars` (three floats). A map is a file name: its length in characters, then UTF-16.

### Text files

Lines of a keyword and values, closed by a semicolon, in groups with braces. In a `.dmesh`:

- `vert` x y z and `uv` u v give lists of points and texture coordinates.
- `group` with a name holds the faces: `count` is the number of corners, `verts` and `uvs` are numbers into the lists, `smoothGroup` a number.
- `joint` with a name holds `parent`, `origin` (three numbers) and `axis` (a quaternion).
- `weight` has the number of a vertex, the number of a joint, and the weight.

### Directions

The add-on turns a point (x, y, z) of a mesh into (-x, -z, y) for Blender, where z points up. So y points up in the file. It also turns round the order of the corners of each triangle. For files of Haydee 2 it takes the texture coordinate v from the other edge.

## Open questions and notes

- HaydeeTools' settings differ for Haydee 1 and 2 only in the direction of the texture coordinate.
- The page rests on a single reader.

## Sources

- Date: <https://store.steampowered.com/app/530890/Haydee/>
- [HaydeeImporter.py](https://github.com/johnzero7/HaydeeTools/blob/0c9cf092443490559be61d9ad81eb8e5d8560845/HaydeeImporter.py)
