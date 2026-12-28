---
id: cal3d
name: "Cal3D character animation files"
also_known_as: ["Cal3D skeleton", "Cal3D mesh", "Cal3D animation", "Cal3D material", "CSF", "CMF", "CAF", "CRF", "XSF", "XMF", "XAF", "XRF"]
kinds: ["3D model or scene", "animation"]
extensions: ["csf", "caf", "cmf", "crf", "cpf", "xsf", "xaf", "xmf", "xrf", "xpf", "cal3d"]
mime_types: []
platforms: []
developers: ["Bruno Heidelberger and the Cal3D project"]
first_released: "2001"
date_basis: "the history of changes: the project was set up on 17 February 2001; the present marks came with release 0.6 of 4 August 2001"
registry_ids:
  just_solve: "Cal3D"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Cal3D character animation files

Cal3D is a free C++ library that moves figures by their bones. It keeps a figure in several small files: a skeleton, meshes, animations and materials. Each kind exists in a binary form and in an XML form. A list of the parts, often with the ending `.cfg` or `.cal3d`, belongs to the program that uses the library and not to the library.

## How to recognise it

A binary file starts with three letters and a zero byte; the letters are the usual ending. The next four bytes hold the version of the format.

## Versions and variants

| Content | Binary | Mark | XML |
|---|---|---|---|
| Skeleton | `.csf` | `CSF`, 0 | `.xsf` |
| Animation | `.caf` | `CAF`, 0 | `.xaf` |
| Mesh | `.cmf` | `CMF`, 0 | `.xmf` |
| Material | `.crf` | `CRF`, 0 | `.xrf` |
| Animation of shapes (morphs) | `.cpf` | `CPF`, 0 | `.xpf` |

The library that was opened reads the versions 699 to 1301. From version 1300 a mesh may hold morph targets, a material names the kind of each texture, and an animation may be packed. Release 0.9 of August 2003 brought the XML files. The `.crf` file and the version number came with release 0.6; older files have other marks and cannot be read by later releases.

## What opens it

| Program | What it does |
|---|---|
| Cal3D | the library itself; reads and writes all kinds |
| Cal3D Importer for Unity | reads the binary files; it expects version 700, and version 900 for the XML material |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The library's own code: [`global.h`](https://github.com/mp3butcher/Cal3D/blob/a44143dff1cd461ec05f642a9e67a20a3228e3fc/cal3d/src/cal3d/global.h) with marks and versions, [`loader.cpp`](https://github.com/mp3butcher/Cal3D/blob/a44143dff1cd461ec05f642a9e67a20a3228e3fc/cal3d/src/cal3d/loader.cpp), [`saver.cpp`](https://github.com/mp3butcher/Cal3D/blob/a44143dff1cd461ec05f642a9e67a20a3228e3fc/cal3d/src/cal3d/saver.cpp) and [`buffersource.cpp`](https://github.com/mp3butcher/Cal3D/blob/a44143dff1cd461ec05f642a9e67a20a3228e3fc/cal3d/src/cal3d/buffersource.cpp)
- History and people: [`ChangeLog`](https://github.com/mp3butcher/Cal3D/blob/a44143dff1cd461ec05f642a9e67a20a3228e3fc/cal3d/ChangeLog) and [`AUTHORS`](https://github.com/mp3butcher/Cal3D/blob/a44143dff1cd461ec05f642a9e67a20a3228e3fc/cal3d/AUTHORS)
- An independent reader in C#: [`Cal3DTools.cs`](https://github.com/Bunny83/Cal3D-Importer/blob/9014b7de7eae51dd98b55e61bac66aab938de620/Cal3DTools.cs)
- Overview: [Cal3D](http://fileformats.archiveteam.org/wiki/Cal3D) at Just Solve

## Samples

- [Cal3D](https://github.com/mp3butcher/Cal3D/tree/a44143dff1cd461ec05f642a9e67a20a3228e3fc/cal3d/data): figures that come with the source, such as `DokuroChan/DokuroChan.csf` with its `.xrf` materials (not opened)
- [Cal3D for the PSP](https://archive.org/details/cal3D-RC1.7z): the figure Cally, with skeleton, meshes, movements and materials, for example `cal3D-RC1/cally.csf`, `cally_head.cmf` and `cally_jog.caf` of March 2006 (not opened)

## Original software

- [Cal3D](https://github.com/mp3butcher/Cal3D/tree/a44143dff1cd461ec05f642a9e67a20a3228e3fc), the source of the library, in a later copy
- [Cal3D for the PSP](https://archive.org/details/cal3D-RC1.7z), March 2006, a demonstration by somebody else

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Whole numbers and floating-point numbers have 4 bytes. A string is a length, which counts the closing zero byte, then the text and the zero byte. Every binary file begins like this:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mark |
| 4 | 4 | version |

**Skeleton.** The number of bones, then for each bone:

| Size | Meaning |
|---|---|
| string | name |
| 3 × 4 | position relative to the parent |
| 4 × 4 | rotation relative to the parent, as a quaternion x, y, z, w |
| 3 × 4 | position that brings a point from model space into the space of the bone |
| 4 × 4 | rotation for the same purpose |
| 4 | number of the parent, -1 for none |
| 4 | number of children |
| 4 × children | their numbers |

**Mesh.** The number of parts (submeshes), then for each part:

| Size | Meaning |
|---|---|
| 4 | number of the material |
| 4 | number of points |
| 4 | number of triangles |
| 4 | number of steps for the level of detail |
| 4 | number of springs, for cloth and hair |
| 4 | number of sets of texture coordinates |
| 4 | number of morph targets, only from version 1300 |
| points | see below |
| springs | two point numbers, a coefficient and a length at rest, 16 bytes each |
| morph targets | only from version 1300: name, number of changed points, then the changed points with their numbers |
| triangles | three point numbers of 4 bytes each, counted from 0 |

A point has a position and a normal of three floating-point numbers each, the number of the point it falls together with when detail is reduced (4 bytes), the number of triangles that vanish then (4 bytes), two floating-point numbers for each set of texture coordinates, a count of influences and for each of them a bone number and a weight. If the part has springs, a weight for the cloth follows.

**Animation.** From version 1300 a number says whether the tracks are packed. Then come the length in seconds, the number of tracks and, from version 1301, a number with flags. A plain track has the number of its bone and a count of key frames; a key frame is a time, a position (three floating-point numbers) and a rotation (x, y, z, w).

**Packed tracks.** The head of a track has 4 bytes: the low byte of the bone number, a byte with its upper five bits and three flags, and a count of 2 bytes. The flags are 0x80 (the position matters), 0x40 (wide range) and 0x20 (the position changes). A position takes 4 bytes, three times 9 bits and a sign, or 10 bytes in the wide range, three times 25 bits and a sign. It is stored with the first key frame only if it does not change. The rotation takes 6 bytes and the time 10 bits.

**Material.** Three colours of 4 bytes, ambient, diffuse and specular, each as red, green, blue and alpha. Then come the shininess (floating point), the number of textures, and their file names. From version 1300 a string with the kind of texture follows each name.

**Animation of shapes.** Length in seconds, number of tracks; each track names its morph target and has key frames with a time and a weight.

The XML files carry the same values in elements such as `SKELETON`, `BONE`, `MESH`, `SUBMESH`, `VERTEX`, `ANIMATION`, `TRACK` and `KEYFRAME`, with counts in attributes such as `NUMBONES` and `NUMTRACKS`.

## Open questions and notes

- The library turns the corner order of a whole part round if its first triangle disagrees with the normals of its points. The order in files is therefore not always the same.
- The library can turn the second texture coordinate upside down when loading; which way a file means it depends on the exporter.
- The Unity importer swaps the second and third corner because Unity's axes are left-handed.

## Sources

- [`global.h`](https://github.com/mp3butcher/Cal3D/blob/a44143dff1cd461ec05f642a9e67a20a3228e3fc/cal3d/src/cal3d/global.h)
- [`loader.cpp`](https://github.com/mp3butcher/Cal3D/blob/a44143dff1cd461ec05f642a9e67a20a3228e3fc/cal3d/src/cal3d/loader.cpp)
- [`saver.cpp`](https://github.com/mp3butcher/Cal3D/blob/a44143dff1cd461ec05f642a9e67a20a3228e3fc/cal3d/src/cal3d/saver.cpp)
- [`buffersource.cpp`](https://github.com/mp3butcher/Cal3D/blob/a44143dff1cd461ec05f642a9e67a20a3228e3fc/cal3d/src/cal3d/buffersource.cpp)
- [`ChangeLog`](https://github.com/mp3butcher/Cal3D/blob/a44143dff1cd461ec05f642a9e67a20a3228e3fc/cal3d/ChangeLog)
- [`AUTHORS`](https://github.com/mp3butcher/Cal3D/blob/a44143dff1cd461ec05f642a9e67a20a3228e3fc/cal3d/AUTHORS)
- [`Cal3DTools.cs`](https://github.com/Bunny83/Cal3D-Importer/blob/9014b7de7eae51dd98b55e61bac66aab938de620/Cal3DTools.cs)
- [Cal3D](http://fileformats.archiveteam.org/wiki/Cal3D)
