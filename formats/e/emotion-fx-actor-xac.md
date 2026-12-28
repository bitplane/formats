---
id: emotion-fx-actor-xac
name: "EMotion FX actor (XAC)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["xac"]
mime_types: []
platforms: ["Windows"]
developers: ["MysticGD"]
first_released: "<=2012"
date_basis: "sourced limit: the plug-in for Noesis is dated December 2012"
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

# EMotion FX actor (XAC)

Figures for EMotion FX, a library that game makers build in to move characters. An actor file holds the bones, the meshes with their weights, and the materials; movements are in separate files with the ending `xsm`. The plug-in for Noesis names DK Online, War of Dragons, Yulgang 2, Argos Online and Crusader Kings 2 as games with such files.

## How to recognise it

The file begins with `XAC` and a space.

## Versions and variants

Later versions of EMotion FX, now part of the game engine O3DE, write another file with the mark `ACTR`. It keeps the idea of numbered chunks, and some of the numbers.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts models with a plug-in |
| lexy-efx | library in C++, begun for the files of Victoria 2; at an early stage |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis by Tsukihime: [`fmt_DKOnline_xac.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_DKOnline_xac.py)
- Reader for the files of GuJian 2: [`tools/xac.py`](https://github.com/jianmliu/Open-Gujian2/blob/3f5cf38eda2bc95ecd6fcb796b07be5cbc0ff70c/tools/xac.py); the project describes itself as work done with AI agents
- The later format in O3DE: [`ActorFileFormat.h`](https://github.com/o3de/o3de/blob/0d92ef7779ab6fbe6c5346636ed92a4ede04d77d/Gems/EMotionFX/Code/EMotionFX/Source/Importer/ActorFileFormat.h), [`SharedFileFormatStructs.h`](https://github.com/o3de/o3de/blob/0d92ef7779ab6fbe6c5346636ed92a4ede04d77d/Gems/EMotionFX/Code/EMotionFX/Source/Importer/SharedFileFormatStructs.h)
- [lexy-efx](https://github.com/Spartan322/lexy-efx)

## Samples

- [Western_Heavy_Infantry.zip](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/5781_Western_Heavy_Infantry.zip), put in a [thread at XeNTaX about these files](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/DK%20Online%20%28XAC%29_7613.md) when a sample was asked for. It was not opened for this page.

## Original software

The program EMotion FX itself was not found. Games that use the files:

- [Crusader Kings II](https://store.steampowered.com/app/203770) at Steam (Windows, 2012)
- [Yulgang 10.40](https://archive.org/details/YulgangFULLSETUP10.40) (Windows, Thai edition). The plug-in names Yulgang 2; whether this earlier game has such files is not known.

None of them was opened for this page.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `XAC ` |
| 4 | 1, 1 | main and minor version |
|  | 1 | 1 if numbers have the high byte first |
|  | 1 | order in which matrices are multiplied |

Chunks follow until the end of the file. Each has its kind, its length and its version, 4 bytes each, then the data. A text has its length in front, 4 bytes.

| Kind | Content |
|---|---|
| 1 | mesh |
| 2 | weights of a mesh |
| 3 | material |
| 5 | material for a shader |
| 7 | information: units, program, date |
| 0x0B | all bones |
| 0x0C | morph targets |
| 0x0D | number of materials: all, common ones, ones for a shader; chunks 3 and 5 follow |

**Bones (0x0B):** number of bones, number of bones without a parent. Then each bone: rotation and rotation of the scale (quaternions: x, y, z, w), position and scale (3 floating-point numbers each), 3 more floating-point numbers, twice -1, number of the parent (-1 for none), number of children, whether the bone counts for the box, a matrix of 16 floating-point numbers, one floating-point number, the name.

**Mesh (1):** number of the bone it hangs on, number of ranges of weights, number of corner points, of indices, of parts and of layers, a byte that marks a mesh for collisions, 3 empty bytes. The layers follow. Each has its kind, the size of an entry, two bytes for marks, 2 empty bytes, and one entry for each corner point:

| Kind of layer | Entry |
|---|---|
| 0 | position |
| 1 | normal |
| 2 | tangent, 4 floating-point numbers |
| 3 | texture coordinates |
| 4 | colour, 4 bytes |
| 5 | number of the original point, 4 bytes; the weights refer to it |
| 6 | colour, 4 floating-point numbers |

Then come the parts, one after the other: number of indices, of corner points, the material, number of bones, the indices (4 bytes each) and the numbers of the bones. Indices count from the first corner point of the part.

**Weights (2):** number of the bone of the mesh, number of bones used, number of entries, a mark; then the entries: weight (floating-point number), bone (16 bits), 2 empty bytes. At the end there is a pair for each original point: the first entry and the number of entries.

**Material (3):** ambient, diffuse, specular and emitted colour (4 floating-point numbers each), shininess, its strength, opacity, refraction, marks for two sides and wire frame, number of layers, name. A layer has 6 floating-point numbers, the number of the material, the kind of map and the name of the texture. The length of the chunk doesn't include the layers.

## Open questions and notes

- The two readers agree in the parts described here. In a later version of the mesh chunk the number of original points stands in the header too.
- The O3DE files state x to the right, y forward and z up for the later format. Whether that also holds for XAC is not known.

## Sources

- Date: <https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_DKOnline_xac.py>
- [`fmt_DKOnline_xac.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_DKOnline_xac.py)
- [`tools/xac.py`](https://github.com/jianmliu/Open-Gujian2/blob/3f5cf38eda2bc95ecd6fcb796b07be5cbc0ff70c/tools/xac.py)
- [`ActorFileFormat.h`](https://github.com/o3de/o3de/blob/0d92ef7779ab6fbe6c5346636ed92a4ede04d77d/Gems/EMotionFX/Code/EMotionFX/Source/Importer/ActorFileFormat.h)
- [`SharedFileFormatStructs.h`](https://github.com/o3de/o3de/blob/0d92ef7779ab6fbe6c5346636ed92a4ede04d77d/Gems/EMotionFX/Code/EMotionFX/Source/Importer/SharedFileFormatStructs.h)
- [lexy-efx](https://github.com/Spartan322/lexy-efx)
- Maker: <https://mcvuk.com/development-news/mysticgd-releases-emotion-fx-v3-9/>
