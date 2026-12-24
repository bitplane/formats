---
id: cheetah3d-jas
name: "Cheetah3D scene (JAS)"
also_known_as: ["Cheetah 3D", "JAS"]
kinds: ["3D model or scene", "animation"]
extensions: ["jas"]
mime_types: []
platforms: ["macOS"]
developers: ["Martin Wengenmayer"]
first_released: "<=2003"
date_basis: "sourced limit: first release of Cheetah3D"
registry_ids:
  just_solve: "JAS"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "date", "specification"]
---

# Cheetah3D scene (JAS)

The scene file of Cheetah3D, a program for the Mac to model, animate and draw in 3D. It is one of Apple's property lists, a general way of storing named values, so its outer structure is easy to read. The meshes, texture positions and movements inside it are blocks of bytes with their own layout. The author of the program calls the format parametric and has not published a description: an object may be stored as the steps that make it, and only the program can carry these out.

## How to recognise it

- A binary property list of Apple.
- The names `Render`, `Materials3`, `Objects` and `Takes` at the top of the tree.
- Just Solve reports, from posts in forums, that a text form in XML exists too. Property lists can be written that way. The files of the reader below were binary.

## Versions and variants

A value `Version` at the top of the tree holds a text. Differences between versions were not found described.

## What opens it

| Program | What it does |
|---|---|
| Cheetah3D | the original program; it also exports to common formats |
| [Cheetah3DParser](https://github.com/wholder/Cheetah3DParser) | shows the contents and can write the meshes as [OBJ](../w/wavefront-obj.md) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [README of Cheetah3DParser](https://github.com/wholder/Cheetah3DParser/blob/8720353eb7f0b2f72f201cbd33337aa5ac237e3a/README.md): the byte blocks explained with examples, found by study of files and with some hints from the author of the program.
- [Cheetah3DParser.java](https://github.com/wholder/Cheetah3DParser/blob/8720353eb7f0b2f72f201cbd33337aa5ac237e3a/src/Cheetah3DParser.java), the code of this reader.
- [Thread in the user forum](https://www.cheetah3d.com/forum/index.php?threads/2088/) in which the author of the program advises to use another format for exchange (2007).
- A second description was searched for among the projects on GitHub and not found.

## Samples

Just Solve names a [thread in the Unity forum](https://forum.unity.com/threads/cheetah-3d-jas-to-fbx.53580/) with a file attached. It was not opened.

## Original software

[Cheetah3D](https://www.cheetah3d.com/) is a commercial program for macOS.

## Related formats

- [Wavefront OBJ model and MTL material](../w/wavefront-obj.md), [COLLADA](../c/collada.md): formats for exchange.

## Technical specification

### The tree

| Key at the top | Contents |
|---|---|
| `Render` | settings for drawing the scene |
| `Takes` | the movements, with name and length |
| `Materials3` | materials, each with a name, a number `ID` and nodes for colours and pictures |
| `Dynamics` | not seen in use by the author of the reader |
| `Animation` | speed of the animation and the like |
| `Layer` | layers with name and colour |
| `Objects` | cameras, joints and meshes; an object's children stand in a list |
| `Version` | a text |

A mesh finds its material by a tag of the type `SHADERTAG`: its value `shaderTagMaterial` is the `ID` of the material.

### Blocks of a mesh

Numbers in these blocks have 32 bits with the high byte first.

| Key | Contents |
|---|---|
| `vertexcount`, `polygoncount` | the numbers of vertices and faces, normal values of the list |
| `vertex` | four floats for each vertex: x, y, z and the strength of a soft selection, mostly 0 |
| `polygons` | integers: a negative number −n opens a face with n corners, then follow n vertices, counted from 0 |
| `uvcoords` | four floats for each corner of each face, in the order of `polygons`: u and v of the first set, u and v of the second |
| `activeuvset` | 0 or 1, the set in use |

The reader can turn v upside down (1 − v) for OBJ files. No directions of vertices were found in the files.

Some objects also have a parameter `pointArray` with the same vertices once more. This block is different: the low byte comes first, a head of 16 bytes stands before the data, and each vertex has three floats.

### Joints and movement

A skin has a list `linkData`. Each entry names a joint (`linkID`), its pose at rest (`bindPoseT`, `bindPoseR`, `bindPoseS` for shift, rotation and size), three matrices, and a block `cdata` with pairs of a vertex number and its weight as a float.

Movements are blocks with the key `keys`: the number of keys, the number 27, then 27 bytes for each key. These are six floats and three more bytes. The sixth float is the value; the meaning of the others was not found out.

## Open questions and notes

- The first five floats and the last three bytes of a key.
- The structure of objects that are stored as steps, such as subdivision surfaces.

## Sources

- Date: <https://en.wikipedia.org/wiki/Cheetah3D>
- [README of Cheetah3DParser](https://github.com/wholder/Cheetah3DParser/blob/8720353eb7f0b2f72f201cbd33337aa5ac237e3a/README.md)
- [Cheetah3DParser.java](https://github.com/wholder/Cheetah3DParser/blob/8720353eb7f0b2f72f201cbd33337aa5ac237e3a/src/Cheetah3DParser.java)
- [Thread in the user forum](https://www.cheetah3d.com/forum/index.php?threads/2088/)
