---
id: intermediate-data-text-format-idtf
name: "Intermediate Data Text Format (IDTF)"
also_known_as: ["IDTF"]
kinds: ["3D model or scene", "animation"]
extensions: ["idtf"]
mime_types: []
platforms: []
developers: ["Intel"]
first_released: "2005"
date_basis: "date of the description, version 100"
registry_ids:
  just_solve: "IDTF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Intermediate Data Text Format (IDTF)

IDTF is a text form of a 3D scene that exists for one purpose: to be turned into a Universal 3D file. Exporters of modelling programs write IDTF, and the program IDTFConverter of Intel's sample software makes the compact U3D from it. Many people met it when they wanted a 3D model in a PDF document.

## How to recognise it

Text that begins with `FILE_FORMAT "IDTF"`, followed by `FILE_VERSION 100`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| IDTFConverter | part of the Universal 3D Sample Software; converts IDTF to U3D |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Intel, IDTF Format Description, version 100](https://github.com/ClinicalGraphics/u3d/blob/4d75fccf839d1aa180ec53e519e307272957b625/Docs/IDTF_Format_Description.pdf), the maker's own text; it is the only source of the layout here, and no independent reader was looked at

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Universal 3D (U3D)](../u/universal-3d-u3d.md), the target
- [ILDA image data transfer format](../i/ilda-image-data-transfer-format.md), an unrelated format with the same short name

## Technical specification

The file is made of named blocks in curly brackets. They come in this order:

| Block | Contents |
|---|---|
| `FILE_FORMAT`, `FILE_VERSION` | Kind and version |
| `SCENE` | Metadata of the whole scene; optional |
| `FILE_REFERENCE` | Other files; optional |
| `NODE "GROUP"`, `"MODEL"`, `"LIGHT"`, `"VIEW"` | The tree of the scene |
| `RESOURCE_LIST` | Lights, views, models, shaders, materials, textures and movements |
| `MODIFIER` | Shading, animation, bone weights, level of detail, subdivision, glyphs |

**Nodes.** Each has a `NODE_NAME`, a `PARENT_LIST` with the name of every parent and a matrix `PARENT_TM` for it, and a `RESOURCE_NAME` that points to the mesh, light or view it shows.

**Mesh.** The block begins with the counts, then come the lists:

| List | One line each |
|---|---|
| `MODEL_SHADING_DESCRIPTION_LIST` | How many texture layers a shading has and which shader it uses |
| `MESH_FACE_POSITION_LIST` | Three numbers of positions |
| `MESH_FACE_NORMAL_LIST` | Three numbers of normals |
| `MESH_FACE_SHADING_LIST` | The number of the shading |
| `MESH_FACE_TEXTURE_COORD_LIST` | For each face and layer three numbers of texture coordinates |
| `MESH_FACE_DIFFUSE_COLOR_LIST`, `MESH_FACE_SPECULAR_COLOR_LIST` | Three numbers of colours |
| `MODEL_POSITION_LIST`, `MODEL_NORMAL_LIST` | x, y and z |
| `MODEL_DIFFUSE_COLOR_LIST`, `MODEL_SPECULAR_COLOR_LIST` | Red, green, blue and alpha |
| `MODEL_TEXTURE_COORD_LIST` | Four numbers |
| `MODEL_SKELETON` | Bones with name, parent, length, shift and rotation |

Line sets and point sets have the same kind of lists. Texts stand in straight quotation marks and are at most 256 characters long. `TRUE` and `FALSE` are the two logical values; indices count from 0.

## Open questions and notes

- The converter hands the numbers over as they are, so its indices count from 0 too. A search on GitHub found no second reader.
- The description itself is not quite consistent: its summary names the shading list `MESH_FACE_SHADER_LIST` and the texture list `MESH_FACE_TEXTURE_LAYER_LIST`, the detailed part uses the names above.

## Sources

- [Just Solve the File Format Problem, "IDTF"](http://fileformats.archiveteam.org/wiki/IDTF)
- [Intel, IDTF Format Description, version 100](https://github.com/ClinicalGraphics/u3d/blob/4d75fccf839d1aa180ec53e519e307272957b625/Docs/IDTF_Format_Description.pdf)
