---
id: zmodeler-z3d
name: "ZModeler scene (Z3D)"
also_known_as: ["Zanoza Modeler Z3D", "Z3D"]
kinds: ["3D model or scene"]
extensions: ["z3d"]
mime_types: []
platforms: ["Windows"]
developers: ["Zanoza Software Developing Team"]
first_released: "<=2002"
date_basis: "the maker's package for programmers of version 1.07 holds files of December 2002"
registry_ids:
  just_solve: "Z3D"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date"]
---

# ZModeler scene (Z3D)

The scene file of ZModeler, a modelling program for Windows that is mostly used for vehicles and other parts of computer games. It stores objects with their vertices and faces, materials, the names of textures and the state of the program's windows. The file changed with the program: version 1 and version 2 have little in common but the ending.

## How to recognise it

- **Version 1:** starts with the text `Z3DM`.
- **Version 2:** starts with the text `ZM2S`.
- The recognition of version 3 is not known here.

## Versions and variants

| Version | Structure |
|---|---|
| 1 | head of 12 bytes and nested chunks; the whole rest may be packed with zlib. Described by the maker |
| 2 | chunks with a number for each object and packed parts inside. Only the names of the chunks are described |
| 3 | not known; the program appeared in November 2012 |

## What opens it

| Program | What it does |
|---|---|
| ZModeler | the original program |
| [Z3D_1x_Import](https://github.com/Dummiesman/Z3D_1x_Import) | adds import of version 1 to Blender |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The maker's own description of version 1 is part of the help file in the [package for programmers of version 1.07](http://www.zmodeler2.com/files/old/ZModeler_v107_SDK.zip) on the [download page](http://www.zmodeler2.com/?mode=downloads). It leaves out splines and the settings for display.
- [List of chunks of version 2](http://www.zmodeler2.com/docs/sdk/refs/core/io/Z3D_ID.html) in the maker's documentation.
- [import_z3d1.py](https://github.com/Dummiesman/Z3D_1x_Import/blob/dcb518c78f0e02b341e33769a335608e0d33ed45/io_scene_z3d1/import_z3d1.py), [z3d1_classes.py](https://github.com/Dummiesman/Z3D_1x_Import/blob/dcb518c78f0e02b341e33769a335608e0d33ed45/io_scene_z3d1/z3d1_classes.py) and [z3d1_chunktypes.py](https://github.com/Dummiesman/Z3D_1x_Import/blob/dcb518c78f0e02b341e33769a335608e0d33ed45/io_scene_z3d1/z3d1_chunktypes.py): a reader for version 1. Its author names the source code of ZModeler 2 as one of the bases.

## Samples

None recorded yet.

## Original software

Older versions are on the maker's [download page](http://www.zmodeler2.com/?mode=downloads). Version 3 is a commercial program.

## Related formats

- [Wavefront OBJ model and MTL material](../w/wavefront-obj.md): common for exchange with other programs.

## Technical specification

This is version 1. All numbers are little-endian. The axis y points up.

### Head

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | text `Z3DM` |
| 4 | 4 | flags: bit 0 the rest is packed; higher bits tell what the file contains |
| 8 | 4 | length of the data that follows, before packing |

The maker calls the packing LZW but names zlib as the tool, and the reader for Blender unpacks it as zlib data. In old files the length is that of the whole file. Old files also end with the number hex F0E00F0E in place of a next chunk.

### Chunks

Each chunk has a kind (4 bytes) and the length of its data (4 bytes). Chunks may stand inside others, and there is no fixed order.

| Chunk | Contents |
|---|---|
| hex 0101 | table head for objects |
| hex 0110 | object |
| hex 0121, 0122 | table head and data of vertices |
| hex 0131, 0132 | table head and data of faces |
| hex 0160, 0161 | table head for materials, and one material |
| hex 0102 | name, ends with a zero byte |
| hex 0114 | matrix of the object |
| hex 0113, 0115 | how the program draws the object |
| hex 0140 | splines; not described |
| hex 0150, 0152 | folder and names of textures |
| hex 0203 | the four views of the program |
| hex 0300 | data of extensions that the program did not know |
| hex 8020 | tree of objects, written by an extension of the maker: pairs of names, parent and child |

A table head gives the number of entries, a set of flags and values that hold for all entries. An entry stores only what the flags allow. So the data cannot be read without its table head.

The head for objects and for vertices has 28 bytes: number, flags, and five values. The first value is the state (bit 0 selected, 1 marked, 2 disabled, 3 hidden), the other four are free for the user. Bit 0 of the flags says that each entry has its own state; bits 1 to 4 say the same for the free values.

### Object

An object holds its name chunk, the state and free values that the flags allow, then the chunks for vertices and faces, and at times a matrix. The matrix has 16 floats, row by row, with the shift in the last row. It is the place of the object's own axes; the vertices have it in them already and must not be moved by it.

### Vertices

Each has x, y, z and its direction as six floats, then the state and free values that the flags allow.

### Faces

The table head has the number, the flags, the five values as above, the material, six floats for the texture, a partner face that is not used, three words with flags for drawing, and three unused words.

Each face begins with its three vertices, counted from 0. A vertex number takes 1 byte if the object has at most 256 vertices, 2 bytes up to 65536, and 4 bytes above. Then comes a word with flags, and after it only the fields named there, in this order:

| Flag | Field |
|---|---|
| hex 1 | state, 4 bytes |
| hex 2, 4, 8, 10 | free values, 4 bytes each |
| hex 800 | material, 4 bytes |
| hex 4000 | three words with flags for drawing |
| hex 2000 | partner face, 4 bytes |
| hex 8000 | three unused words |
| hex 1000 | texture positions: u of the three corners, then v of the three corners, six floats |

What is missing comes from the table head. Materials are counted from 0 in the order of the file.

### Material

The head for materials has the number of materials and flags, where bit 0 means that each material has its own colours and bit 1 that it has its own settings. After it stand one block of colours and one of settings for the rest.

- **Colours:** the structure `D3DMATERIAL7` of DirectX 7. These are four floats each for diffuse, ambient, mirror and own light, and the power of the highlight.
- **Settings:** four numbers of textures (first texture, bumps, reflection, reserve; −1 for none), shine as a float, four numbers for the way each texture is applied, two for blending, four bytes for transparency, and two colours for a transparent range.

A material is its name chunk, its colours, its settings, and then a name chunk for each texture in use. The names stand in the order first texture, reflection, bumps, reserve, which is not the order of the numbers.

### Version 2

A chunk begins with four numbers of 4 bytes: kind, own number, version and size. The kinds are texts: `DECL` declares a class, `DATA` holds an object, `THMB` a small JPEG picture, `INFO` notes on the file, `SBST` a stream inside the stream, for example a packed one, and `ENDF` the end.

## Open questions and notes

- The contents of the objects in version 2, and all of version 3.
- PRONOM has three entries for the ending `.z3d`. They were not opened, since the site refuses automatic readers.

## Sources

- [package for programmers of version 1.07](http://www.zmodeler2.com/files/old/ZModeler_v107_SDK.zip)
- [download page](http://www.zmodeler2.com/?mode=downloads)
- [List of chunks of version 2](http://www.zmodeler2.com/docs/sdk/refs/core/io/Z3D_ID.html)
- [import_z3d1.py](https://github.com/Dummiesman/Z3D_1x_Import/blob/dcb518c78f0e02b341e33769a335608e0d33ed45/io_scene_z3d1/import_z3d1.py)
- [z3d1_classes.py](https://github.com/Dummiesman/Z3D_1x_Import/blob/dcb518c78f0e02b341e33769a335608e0d33ed45/io_scene_z3d1/z3d1_classes.py)
- [z3d1_chunktypes.py](https://github.com/Dummiesman/Z3D_1x_Import/blob/dcb518c78f0e02b341e33769a335608e0d33ed45/io_scene_z3d1/z3d1_chunktypes.py)
