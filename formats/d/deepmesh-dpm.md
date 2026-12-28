---
id: deepmesh-dpm
name: "DeepMesh model (DPM)"
also_known_as: ["DPM Scene", "IDM200"]
kinds: ["3D model or scene"]
extensions: ["dpm"]
mime_types: []
platforms: ["Windows"]
developers: ["deepMesh3D"]
first_released: "<=2011"
date_basis: "sourced limit: the maker's list of versions, which names the format for beta 0.3 of 7 April 2011"
registry_ids:
  just_solve: "DPM"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# DeepMesh model (DPM)

deepMesh was a modelling program for people who make games, sold as shareware. It drew shapes, unwrapped and painted textures, set bones and key frames, and placed lights. A `.dpm` file keeps all of that. The maker published the layout as a short text on its web site, which is gone; archive copies remain.

## How to recognise it

The first text of the file is the mark of the version, `IDM200` for deepMesh 2.0. By the rule of the document a length of 4 bytes stands before every text, so the letters should start at byte 4 and the first number be 6. The document also gives this field a fixed size of 6 letters, and no file was opened to settle it.

## Versions and variants

The document describes `IDM200`, the format of deepMesh 2.0. Older versions lack one number in the record of a mesh, see below. How they are marked is not stated.

## What opens it

| Program | What it does |
|---|---|
| deepMesh | the maker's program; no longer offered |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [DEEPMESH .DPM MODEL FORMAT SPECS](http://web.archive.org/web/2009id_/http://www.deepmesh3d.com/help/formatspecs.txt), the maker's description, archive copy
- [DPM at Just Solve](http://fileformats.archiveteam.org/wiki/DPM)

## Samples

None recorded yet.

## Original software

- [deepMesh 2.0, demo](https://web.archive.org/web/20130807173041/http://www.deepmesh3d.com/downloads/Setup_deepMesh20_DEMO.zip), the maker's trial, saved in August 2013, for Windows

It was not opened for this page.

## Related formats

- [Wavefront OBJ model and MTL material](../w/wavefront-obj.md) and [MilkShape 3D model](../m/milkshape-3d-model.md): other models for small games

## Technical specification

Whole numbers and floating-point numbers have 4 bytes. The order of the bytes is not stated. A text is a length of 4 bytes and as many characters of 1 byte, with no zero at the end. Colours are one number written as hexadecimal ARGB, those of the lights RGB.

The blocks always follow in this order. Each starts with the number of its entries.

**Header.** Two texts: the version `IDM200` and the name of the editor, for example `deepMesh v2.0`. This block has no count.

**Materials.** Each has 23 whole numbers, two floating-point numbers and four textures:

| Field | Meaning |
|---|---|
| index | number of the material |
| type | kind of material of the Irrlicht engine: 0 solid, 1 solid with two layers, 2 light map and so on |
| wireframe, point cloud, Gouraud, lighting | 0 off, 1 on |
| depth test, depth write, hide back faces, hide front faces | 0 off, 1 on |
| bilinear, trilinear, anisotropic filter | 0 off, 1 on |
| fog, normalise the normals | 0 off, 1 on |
| texture wrap | value of Irrlicht: 0 repeat, 1 clamp, 2 clamp to edge, 3 clamp to border, 4 mirror, 5 to 7 mirror and clamp |
| antialias | 0 off, 1 on |
| colour mask | bits |
| colour material | value of Irrlicht: which colour the vertex colour replaces; 0 none, 1 diffuse, 2 ambient, 3 emissive, 4 specular, 5 diffuse and ambient |
| ambient, diffuse, emissive, specular | colours |
| shininess | floating point, 0 to 128 |
| thickness | floating point, width of lines |
| 4 × texture | file name as text, then a whole number for the wrap |

**Meshes.** Name, name of the parent, position x y z and rotation (pitch, yaw, roll in degrees), both relative to the parent. Then a whole number that says whether the program should compute tangents; only `IDM200` and later have it. Then the number of buffers. A buffer has the index of its material, the number of vertices, the vertices, the number of triangles and three vertex numbers for each.

A vertex has 44 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | position x y z |
| 12 | 12 | normal x y z |
| 24 | 8 | first texture coordinates u v |
| 32 | 8 | second texture coordinates u v |
| 40 | 4 | colour, ARGB |

**Bones.** Name, name of the parent, position and rotation.

**Weights.** Name of the bone, name of the mesh, index of the buffer, index of the vertex, weight from 0 to 1 and the transformed position of the vertex.

**Key frames.** Name of the bone or mesh, number of the frame, position and rotation.

**Lights.** First the ambient colour, then the number of lights. A light has a name, a type (0 point, 1 spot, 2 directional), a colour, seven floating-point numbers (range, inner and outer angle of the cone, constant, linear and quadratic loss, falloff), a position in the scene and a rotation.

## Open questions and notes

- The names and values of the Irrlicht engine come from its headers in a later copy; the document only gives the names of the lists.
- No second description and no other reader was found. The code on GitHub was searched for the mark `IDM200`.
- The document does not state which way the axes point, nor whether the numbers of vertices count from 0.

## Sources

- [Irrlicht: EMaterialTypes.h](https://github.com/zaki/irrlicht/blob/97472da9c22ae4a49dfcefb9da5156601fa6a82a/include/EMaterialTypes.h), [SMaterialLayer.h](https://github.com/zaki/irrlicht/blob/97472da9c22ae4a49dfcefb9da5156601fa6a82a/include/SMaterialLayer.h) and [SMaterial.h](https://github.com/zaki/irrlicht/blob/97472da9c22ae4a49dfcefb9da5156601fa6a82a/include/SMaterial.h)
- [DEEPMESH .DPM MODEL FORMAT SPECS](http://web.archive.org/web/2009id_/http://www.deepmesh3d.com/help/formatspecs.txt)
- [DPM at Just Solve](http://fileformats.archiveteam.org/wiki/DPM)
- Date: [list of versions of deepMesh](https://web.archive.org/web/20130216045624/http://www.deepmesh3d.com/blog/version-history/), saved in 2013. The first version, 0.1, is from 19 December 2010
