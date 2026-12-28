---
id: mikumikudance-pmx
name: "MikuMikuDance model, extended (PMX)"
also_known_as: ["PMX", "Polygon Model eXtended"]
kinds: ["3D model or scene"]
extensions: ["pmx"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ">=2008"
date_basis: "sourced limit: MikuMikuDance came out on 24 February 2008, and the format is younger"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["developer"]
---

# MikuMikuDance model, extended (PMX)

Models of dancers and stages for MikuMikuDance and similar animation programs. The format is the successor of [PMD model (MikuMikuDance)](../m/mikumikudance-pmd.md) and has more kinds of joints, materials and morphs.

## How to recognise it

`50 4D 58 20` ("PMX ") at the start, then the version as a float, 2.0 or 2.1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Assimp | reads version 2.0 and parts of 2.1 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Felix Jones: PMX (Polygon Model eXtended) 2.0, 2.1](https://gist.github.com/felixjones/f8a06bd48f9da9a4539f)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/MMD/MMDPmxParser.cpp)
- [Wikipedia: MikuMikuDance](https://en.wikipedia.org/wiki/MikuMikuDance)

The first text calls itself unfinished.

## Samples

- In the archive of PMX Editor 0.2 below: `_plugin/CSScript/SampleScript/旧仕様/S027_Path.pmx` (499 bytes, October 2010)

## Original software

- [PMX Editor](https://archive.org/details/pmxeditor-english-v.20-backup), Windows, 2010, with English texts
- [PMX Editor 0.2.5.7](https://archive.org/details/pmxeditor-0.2.5.7-win), Windows
- [MikuMikuDance 9.32](https://archive.org/details/mikumikudance-ver.9.32-backup), Windows
- [MikuMikuDance 7.39](https://archive.org/details/mikumikudance-ver.7.39-backup), Windows
- [MikuMikuDance 1.30](https://archive.org/details/mikumikudance-e130), Windows, March 2008, older than this format

None of them was opened for this page.

## Related formats

- [PMD model (MikuMikuDance)](../m/mikumikudance-pmd.md): the older model format

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | "PMX " |
| 4 | 4 | version, float |
| 8 | 1 | number of settings, 8 |
| 9 | 8 | the settings, one byte each |

| Setting | Meaning |
|---|---|
| 1 | text: 0 is UTF-16 little-endian, 1 is UTF-8 |
| 2 | how many extra sets of 4 floats each vertex has, 0 to 4 |
| 3 to 8 | size in bytes (1, 2 or 4) of the number of a vertex, texture, material, bone, morph and rigid body |

Vertex numbers of 1 or 2 bytes have no sign. The other numbers have one, and -1 means none. A text is a 32-bit length in bytes and the characters.

Then come four texts: the name in the local language, the name for everybody, and a comment in both. The rest is a chain of lists. Each starts with a 32-bit count.

| List | Contents of an entry |
|---|---|
| vertices | position, normal, texture position, the extra sets, how it follows the bones, width of the outline |
| surfaces | numbers of vertices; three make a triangle, clockwise. The count is that of the numbers |
| textures | file name |
| materials | names, colours, flags, textures, number of surface entries that use it |
| bones | names, position, parent, layer, flags and what the flags call for |
| morphs | names, place in the menu, kind, and a list of changes |
| display groups | names, and a list of bones and morphs, for the menus |
| rigid bodies | names, bone, shape and values for physics |
| joints | names, two rigid bodies, limits and springs |
| soft bodies | version 2.1 only |

**Bones of a vertex.** A byte gives the way:

| Value | What follows |
|---|---|
| 0 | one bone |
| 1 | two bones and the weight of the first |
| 2 | four bones and four weights |
| 3 | two bones, the weight of the first, and three points C, R0 and R1 for rounder bending |
| 4 | like 2, blended with dual quaternions; version 2.1 |

**Material.** Two names, diffuse colour (4 floats), specular colour (3), its strength, ambient colour (3), a byte with flags, outline colour (4), outline width, texture, second texture for reflections, a byte for its blending (0 off, 1 multiply, 2 add, 3 extra vertex set), a byte that tells where the shading picture comes from (0 a texture number follows, 1 a byte for one of the ten built-in pictures), a memo, and the count of surface entries.

Flags, from the lowest bit: both sides visible, shadow on the ground, throws shadow, receives shadow, has an outline. Version 2.1 adds vertex colours, drawing as points and drawing as lines.

**Bone.** Bit 0 of the 16-bit flags tells whether the end is another bone or a shift from this one. Others say that it follows the turn (0x0100) or move (0x0200) of another bone, has a fixed axis (0x0400), its own axes (0x0800) or an outside parent (0x2000), or is moved by its end point (0x0020, inverse kinematics).

**Kinds of morphs:** 0 group, 1 vertex, 2 bone, 3 texture position, 4 to 7 extra sets, 8 material. Version 2.1 adds 9 flip and 10 impulse.

## Open questions and notes

The two sources disagree on the limits of a joint in inverse kinematics. The text says the least angles come first, Assimp names the first three numbers the greatest.

Who designed the format and when could not be found in the opened sources.

## Sources

- [Felix Jones: PMX (Polygon Model eXtended) 2.0, 2.1](https://gist.github.com/felixjones/f8a06bd48f9da9a4539f)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/MMD/MMDPmxParser.cpp)
- [Wikipedia: MikuMikuDance](https://en.wikipedia.org/wiki/MikuMikuDance)
