---
id: universal-3d-u3d
name: "Universal 3D (U3D)"
also_known_as: ["U3D", "ECMA-363"]
kinds: ["3D model or scene", "animation"]
extensions: ["u3d"]
mime_types: ["model/u3d"]
platforms: []
developers: ["3D Industry Forum", "Intel", "Ecma International"]
first_released: "2005"
date_basis: "first edition of ECMA-363, August 2005, according to Wikipedia"
registry_ids:
  just_solve: "U3D"
  pronom: ["fmt/702"]
  wikidata: ["Q974182"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Universal 3D (U3D)

U3D is a compressed binary format for 3D scenes with meshes, points, lines, lights, cameras and movements. A group of companies led by Intel made it so that engineering models could be shown in ordinary documents. PDF adopted it, and Acrobat Reader shows such models since version 7. Its meshes are progressive, that is, a coarse model comes first and later blocks refine it.

## How to recognise it

The file begins with the block type of the header, `55 33 44 00` ("U3D" and a zero). Many U3D models exist only inside PDF files.

## Versions and variants

| Edition of ECMA-363 | Changes |
|---|---|
| 1, August 2005 | The basic format |
| 2 and 3 | Corrections; the third adds blocks defined by vendors |
| 4, June 2007 | Curved surfaces and curves (NURBS) |

A widespread vendor block is Right Hemisphere's "RHAdobeMesh", a denser packed mesh. The standard does not describe its contents, and neither of the open programs below reads it.

## What opens it

| Program | What it does |
|---|---|
| Universal 3D Sample Software | the reference program and library, open source; converts IDTF text to U3D and shows U3D files |
| u3d-to-stl | small open program built on the parser of the sample software |
| Adobe Acrobat and Reader | show U3D inside PDF files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ECMA-363, fourth edition](https://ecma-international.org/wp-content/uploads/ECMA-363_4th_edition_june_2007.pdf), the free standard; the main source of this page
- [Universal 3D Sample Software, a copy on GitHub](https://github.com/ClinicalGraphics/u3d/blob/4d75fccf839d1aa180ec53e519e307272957b625/Docs/License.txt)
- [u3d-to-stl, base mesh](https://github.com/mradugin/u3d-to-stl/blob/126b9dfac24e700eec2cc40c3d7dff066db08a33/apps/u3d-to-stl/block_0xFFFFFF3B.c), [file header](https://github.com/mradugin/u3d-to-stl/blob/126b9dfac24e700eec2cc40c3d7dff066db08a33/apps/u3d-to-stl/block_0x00443355.c) and [model node](https://github.com/mradugin/u3d-to-stl/blob/126b9dfac24e700eec2cc40c3d7dff066db08a33/apps/u3d-to-stl/block_0xFFFFFF22.c): readable code, but not independent of the sample software

## Samples

- Test scenes of the Universal 3D Sample Software: [`box.u3d`](https://github.com/ClinicalGraphics/u3d/blob/4d75fccf839d1aa180ec53e519e307272957b625/Samples/TestScenes/box.u3d) (1,276 bytes), [`ColorChannels.u3d`](https://github.com/ClinicalGraphics/u3d/blob/4d75fccf839d1aa180ec53e519e307272957b625/Samples/TestScenes/ColorChannels.u3d) (38,384), [`shading.u3d`](https://github.com/ClinicalGraphics/u3d/blob/4d75fccf839d1aa180ec53e519e307272957b625/Samples/TestScenes/shading.u3d) (58,088) and more in the same folder

## Original software

- [Universal 3D Sample Software](https://sourceforge.net/projects/u3d/), free, with source: the reader and writer made by the group behind the format

## Related formats

- [Intermediate Data Text Format (IDTF)](../i/intermediate-data-text-format-idtf.md), the text form from which the sample software makes U3D files

## Technical specification

All numbers are little-endian. The file is a row of blocks, each starting on a multiple of four bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | Block type |
| 4 | 4 | Size of the data in bytes, without filling |
| 8 | 4 | Size of the metadata in bytes, without filling |
| 12 | n | Data |
|  | 0–3 | Zeros up to a multiple of four |
|  | n | Metadata: the number of pairs, then each with flags, a key and a value |
|  | 0–3 | Zeros up to a multiple of four |

A text is a 16-bit number of bytes followed by the characters, without an end mark. An unknown block can be skipped by its sizes.

**Header block**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `55 33 44 00` |
| 4 | 4 | Size of the data |
| 8 | 4 | Size of the metadata |
| 12 | 2 | Major version, 0; below 0 if the writing program has not been tested for conformity |
| 14 | 2 | Minor version, free for the writing program |
| 16 | 4 | Flags: 2 = uses extensions, 4 = nothing is compressed, 8 = has a unit |
| 20 | 4 | Bytes from the start of the file to the end of the declaration blocks |
| 24 | 8 | Size of the file |
| 32 | 4 | Character encoding, always 106 (UTF-8) |
| 36 | 8 | Only with flag 8: length of one unit in metres, a 64-bit float |

**Block types**

| Type | Block |
|---|---|
| `FFFFFF12` | Reference to another U3D file |
| `FFFFFF14` | Chain of modifiers; contains other blocks |
| `FFFFFF15` | Change of priority |
| `FFFFFF16` | Declares a new block type; those blocks use `00000100` to `00FFFFFF` |
| `FFFFFF21` to `FFFFFF24` | Nodes: group, model, light, view |
| `FFFFFF31`, `3B`, `3C` | Mesh: declaration, base mesh, refinements |
| `FFFFFF36`, `3E` | Points: declaration, data |
| `FFFFFF37`, `3F` | Lines: declaration, data |
| `FFFFFF41` to `FFFFFF46` | Modifiers: glyphs, subdivision, animation, bone weights, shading, level of detail |
| `FFFFFF51` to `FFFFFF54` | Light, view, shader, material |
| `FFFFFF55`, `5C` | Texture: declaration, picture data |
| `FFFFFF56` | Movement |

Declarations of all objects come first, then the blocks with their data. Each has a priority; blocks with low numbers come before those with high ones, so that a viewer can show the scene early.

**Nodes.** A node has a name, the number of its parents and for each parent the parent's name and a 4×4 matrix of 32-bit floats. The matrix is stored column by column, so the shift is in the elements 13 to 15. A model node then has the name of its mesh and a number: 0 invisible, 1 front, 2 back, 3 both sides. A node may appear several times in the scene through several parents.

**Mesh.** The declaration gives the numbers of faces, positions, normals, colours and texture coordinates and the factors by which refinement data are multiplied. The base mesh follows, uncompressed except for its indices:

| Size | Meaning |
|---|---|
| 2 + n | Name of the mesh |
| 4 | Position in the modifier chain, 0 |
| 4 | Number of faces |
| 4 | Number of positions |
| 4 | Number of normals |
| 4 | Number of diffuse colours |
| 4 | Number of specular colours |
| 4 | Number of texture coordinates |
| 12 each | Positions, three 32-bit floats |
| 12 each | Normals |
| 16 each | Diffuse colours: red, green, blue, alpha, normally 0 to 1 |
| 16 each | Specular colours, the same |
| 16 each | Texture coordinates, always four floats |
| varies | Faces: a shading number, then for each of three corners the numbers of its position, normal, colours and texture coordinates |

Colours and texture coordinates appear in a corner only if the shading description asks for them. The numbers count from 0. Each refinement in a `3C` block adds exactly one position with its faces and changes old faces to use it.

**Compression.** Compressed values go through an arithmetic coder. Each belongs to a context: a fixed one spreads the values evenly from 0 to a known limit, for instance an index below the number of positions; a changing one learns which values are frequent. Uncompressed numbers pass through the same coder as single bytes with 256 equal chances and come out unchanged. The coder starts afresh in every block.

**Textures.** The pictures are ordinary JPEG (type 1 in colour, 3 in grey), PNG (2) or TIFF (4) files inside the blocks, or outside files. One texture can be put together from several pictures, for example a JPEG for the colour and a PNG for the transparency.

**Movements.** Each track has key frames with a time, a shift, a rotation and a scale. The rotation is a quaternion with the real part first. The first and last key frames are plain floats; those between are stored as differences.

## Open questions and notes

- The standard prefers scenes with the Z axis up, but does not require it.
- The standard describes the coder only for writing; a reader has to do the reverse.

## Sources

- [Wikipedia, "Universal 3D"](https://en.wikipedia.org/wiki/Universal_3D)
- [Just Solve the File Format Problem, "U3D"](http://fileformats.archiveteam.org/wiki/U3D)
- [ECMA-363, fourth edition](https://ecma-international.org/wp-content/uploads/ECMA-363_4th_edition_june_2007.pdf)
- [Universal 3D Sample Software, a copy on GitHub](https://github.com/ClinicalGraphics/u3d/blob/4d75fccf839d1aa180ec53e519e307272957b625/Docs/License.txt)
- [u3d-to-stl, base mesh](https://github.com/mradugin/u3d-to-stl/blob/126b9dfac24e700eec2cc40c3d7dff066db08a33/apps/u3d-to-stl/block_0xFFFFFF3B.c)
- [file header](https://github.com/mradugin/u3d-to-stl/blob/126b9dfac24e700eec2cc40c3d7dff066db08a33/apps/u3d-to-stl/block_0x00443355.c)
- [model node](https://github.com/mradugin/u3d-to-stl/blob/126b9dfac24e700eec2cc40c3d7dff066db08a33/apps/u3d-to-stl/block_0xFFFFFF22.c)
