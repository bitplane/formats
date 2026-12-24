---
id: alembic
name: "Alembic"
also_known_as: ["Ogawa archive", "ABC geometry cache"]
kinds: ["3D model or scene", "animation"]
extensions: ["abc"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Sony Pictures Imageworks", "Industrial Light & Magic"]
first_released: "2011"
date_basis: "Version 1.0 was announced on 9 August 2011 ([Wikipedia](https://en.wikipedia.org/wiki/Alembic_%28computer_graphics%29))"
registry_ids:
  just_solve: "Alembic"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# Alembic

Alembic carries finished ("baked") animated geometry from one film or effects program to another. A file holds a tree of named objects such as meshes, curves, points, cameras and transforms; each has properties, and each property has a list of samples over time. How the scene was made – rigs, simulations, procedures – is not kept.

There are two quite different containers under the same ending: the first versions wrote [HDF5](https://en.wikipedia.org/wiki/Hierarchical_Data_Format), later ones write a small container of their own named Ogawa. The tree inside is the same.

## How to recognise it

- An Ogawa file starts with the five letters `Ogawa`, then the byte FF. The byte is 0 while a file is still being written, so a 0 there means that it was not finished.
- An HDF5 file starts with the usual HDF5 signature. It has an attribute named `abc_version` and a group named `ABC` at its root.
- The ending `.abc` is also used by sheet music in text form and by several games.

## Versions and variants

| Container | How to tell | Program part that reads it |
|---|---|---|
| Ogawa | first five bytes `Ogawa` | [AbcCoreOgawa](https://github.com/alembic/alembic/blob/2bcc4e59d5ca66c41badad7713786c79dc030d4e/lib/Alembic/AbcCoreOgawa/ArImpl.cpp) |
| HDF5 | attribute `abc_version` | [AbcCoreHDF5](https://github.com/alembic/alembic/blob/2bcc4e59d5ca66c41badad7713786c79dc030d4e/lib/Alembic/AbcCoreHDF5/ArImpl.cpp); an option when the library is built |

## What opens it

| Program | What it does |
|---|---|
| Alembic library | reads and writes both containers; open source |
| Autodesk Maya, 3ds Max, Houdini, Katana, Flame | read the files themselves, according to Wikipedia |
| tinyabc | small reader and writer in Python for Ogawa files only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The format has no written specification that we found; the library's source is the reference. The container: [IStreams.cpp](https://github.com/alembic/alembic/blob/2bcc4e59d5ca66c41badad7713786c79dc030d4e/lib/Alembic/Ogawa/IStreams.cpp), [IGroup.cpp](https://github.com/alembic/alembic/blob/2bcc4e59d5ca66c41badad7713786c79dc030d4e/lib/Alembic/Ogawa/IGroup.cpp). The tree: [ArImpl.cpp](https://github.com/alembic/alembic/blob/2bcc4e59d5ca66c41badad7713786c79dc030d4e/lib/Alembic/AbcCoreOgawa/ArImpl.cpp), [ReadUtil.cpp](https://github.com/alembic/alembic/blob/2bcc4e59d5ca66c41badad7713786c79dc030d4e/lib/Alembic/AbcCoreOgawa/ReadUtil.cpp), [AprImpl.cpp](https://github.com/alembic/alembic/blob/2bcc4e59d5ca66c41badad7713786c79dc030d4e/lib/Alembic/AbcCoreOgawa/AprImpl.cpp).
- Names of the geometry properties: [OPolyMesh.cpp](https://github.com/alembic/alembic/blob/2bcc4e59d5ca66c41badad7713786c79dc030d4e/lib/Alembic/AbcGeom/OPolyMesh.cpp), [OXform.cpp](https://github.com/alembic/alembic/blob/2bcc4e59d5ca66c41badad7713786c79dc030d4e/lib/Alembic/AbcGeom/OXform.cpp), [SchemaInfoDeclarations.h](https://github.com/alembic/alembic/blob/2bcc4e59d5ca66c41badad7713786c79dc030d4e/lib/Alembic/AbcGeom/SchemaInfoDeclarations.h).
- A separate reader in Python: [ogawa.py](https://github.com/rdeioris/tinyabc/blob/d0f871039f5f2e0463fbcecfe8774c12fe926b34/tinyabc/ogawa.py), [archive.py](https://github.com/rdeioris/tinyabc/blob/d0f871039f5f2e0463fbcecfe8774c12fe926b34/tinyabc/archive.py), [properties.py](https://github.com/rdeioris/tinyabc/blob/d0f871039f5f2e0463fbcecfe8774c12fe926b34/tinyabc/properties.py).

## Samples

None recorded yet.

## Original software

- [alembic.io](https://www.alembic.io/), the project's own site (not opened for this page), and its [source](https://github.com/alembic/alembic/blob/2bcc4e59d5ca66c41badad7713786c79dc030d4e/README.txt)

## Related formats

None known.

## Technical specification

All numbers in an Ogawa file are little-endian.

**File header**, 16 bytes

| Offset | Size | Meaning |
|---|---|---|
| 0 | 5 | the letters `Ogawa` |
| 5 | 1 | FF when the file is complete, 0 before |
| 6 | 2 | version of the container, high byte first; tinyabc writes 0, 1 |
| 8 | 8 | position of the root group |

**Groups and data.** The container knows two things. A *data* block is a 64-bit size followed by that many bytes. A *group* is a 64-bit count followed by that many 64-bit entries, one for each child. An entry is a position from the start of the file; its highest bit tells what stands there: set for data, clear for a group. A position of 0 without the bit is an empty group, and one of 0 with the bit is empty data.

**Root group**

| Child | Kind | Meaning |
|---|---|---|
| 0 | data | version of the Alembic tree in Ogawa, 32 bits |
| 1 | data | version of the library that wrote the file, 32 bits |
| 2 | group | the top object, named `ABC` |
| 3 | data | text with notes on the file, `key=value` pairs separated by semicolons |
| 4 | data | time samplings |
| 5 | data | list of shared metadata texts |

*Time samplings* follow each other to the end of the block: highest number of samples (32 bits), time per cycle (64-bit float), count of times (32 bits) and that many 64-bit floats, in seconds or whatever unit the writer chose. When the time per cycle is a certain very large number, the times are a plain list that never repeats.

*Shared metadata*: one byte of length and the text, repeated. The list is numbered from 1; number 0 is the empty text.

**Object.** A group. Its first child is the group of the object's properties, then comes one group for each child object, and last a data block with the names of the children. That block ends with 32 bytes of hashes; before them stands for each child: length of the name (32 bits), the name, and one byte with the number of a shared metadata text. The value FF there means that a 32-bit length and the text itself follow.

**Properties.** A group with one child for each property, and last a data block that describes them one after the other. Each description starts with 32 bits:

| Bits | Meaning |
|---|---|
| 0–1 | 0 compound (a group of further properties), 1 scalar, 2 array, 3 array that holds one value in each sample |
| 2–3 | width of the numbers that follow: 0 one byte, 1 two bytes, 2 four bytes |
| 4–7 | type: 0 boolean, 1 and 2 unsigned and signed 8 bits, 3 and 4 the same with 16 bits, 5 and 6 with 32, 7 and 8 with 64, 9 to 11 floats of 16, 32 and 64 bits, 12 string, 13 string of wide characters |
| 8 | a number of a time sampling follows; otherwise it is 0 |
| 9 | the numbers of the first and last changed sample follow |
| 10 | all samples have the same number of values |
| 11 | first and last changed sample are both 0: nothing changes |
| 12–19 | values in one element, for example 3 for a point |
| 20–27 | number of the shared metadata text; FF: the text follows at the end |

Bits 4 to 27 have no meaning for a compound. After the 32 bits come, in the width given: the number of samples (not for compounds), first and last changed sample (bit 9), number of the time sampling (bit 8), length of the name, the name, and with metadata number FF its length and text. If neither bit 9 nor bit 11 is set, every sample from 1 to the last one is stored.

**Samples.** Sample 0 is always stored, then those from the first changed one to the last changed one; samples before that range equal sample 0 and samples after it equal the last. A scalar property has one data block for each stored sample. An array property has two: the values, and the dimensions as 64-bit numbers. An empty block of dimensions means a plain list, whose length follows from the size. Each block of values starts with 16 bytes of hash, which readers skip.

**Geometry.** What an object is, is told by a schema name in its metadata, such as `AbcGeom_PolyMesh_v1`, `AbcGeom_SubD_v1`, `AbcGeom_Curve_v2`, `AbcGeom_NuPatch_v2`, `AbcGeom_Points_v1`, `AbcGeom_Camera_v1` or `AbcGeom_Xform_v3`. A polygon mesh has these properties:

| Property | Meaning |
|---|---|
| `P` | corner positions, three 32-bit floats |
| `.faceCounts` | number of corners of each polygon |
| `.faceIndices` | the corners of all polygons one after the other |
| `N`, `uv` | normals and texture coordinates, optional; either plain or as a list of values with a list of indices |
| `.velocities` | speed of each point, optional |

A transform keeps its steps in `.ops`, one byte each: the upper four bits are 0 scale, 1 move, 2 rotate about any axis, 3 matrix, 4 to 6 rotate about X, Y or Z. The numbers that belong to them stand one after the other in `.vals`. `.inherits` tells whether the parent's transform applies.

## Open questions and notes

- tinyabc and the library disagree about metadata that is not shared. The library looks for the value FF and then reads a length; tinyabc takes any number beyond the end of the list as the length itself.
- The files read for this page don't say in which direction the corners of a polygon run.
- The HDF5 form was only read as far as its root (attributes and the group `ABC`).

## Sources

- [IStreams.cpp](https://github.com/alembic/alembic/blob/2bcc4e59d5ca66c41badad7713786c79dc030d4e/lib/Alembic/Ogawa/IStreams.cpp)
- [IGroup.cpp](https://github.com/alembic/alembic/blob/2bcc4e59d5ca66c41badad7713786c79dc030d4e/lib/Alembic/Ogawa/IGroup.cpp)
- [ArImpl.cpp](https://github.com/alembic/alembic/blob/2bcc4e59d5ca66c41badad7713786c79dc030d4e/lib/Alembic/AbcCoreOgawa/ArImpl.cpp)
- [ReadUtil.cpp](https://github.com/alembic/alembic/blob/2bcc4e59d5ca66c41badad7713786c79dc030d4e/lib/Alembic/AbcCoreOgawa/ReadUtil.cpp)
- [AprImpl.cpp](https://github.com/alembic/alembic/blob/2bcc4e59d5ca66c41badad7713786c79dc030d4e/lib/Alembic/AbcCoreOgawa/AprImpl.cpp)
- [OPolyMesh.cpp](https://github.com/alembic/alembic/blob/2bcc4e59d5ca66c41badad7713786c79dc030d4e/lib/Alembic/AbcGeom/OPolyMesh.cpp)
- [OXform.cpp](https://github.com/alembic/alembic/blob/2bcc4e59d5ca66c41badad7713786c79dc030d4e/lib/Alembic/AbcGeom/OXform.cpp)
- [SchemaInfoDeclarations.h](https://github.com/alembic/alembic/blob/2bcc4e59d5ca66c41badad7713786c79dc030d4e/lib/Alembic/AbcGeom/SchemaInfoDeclarations.h)
- [ogawa.py](https://github.com/rdeioris/tinyabc/blob/d0f871039f5f2e0463fbcecfe8774c12fe926b34/tinyabc/ogawa.py)
- [archive.py](https://github.com/rdeioris/tinyabc/blob/d0f871039f5f2e0463fbcecfe8774c12fe926b34/tinyabc/archive.py)
- [properties.py](https://github.com/rdeioris/tinyabc/blob/d0f871039f5f2e0463fbcecfe8774c12fe926b34/tinyabc/properties.py)
