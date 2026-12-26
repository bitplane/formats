---
id: indigo-mesh
name: "Indigo Renderer mesh"
also_known_as: ["IGMESH"]
kinds: ["3D model or scene"]
extensions: ["igmesh"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Glare Technologies"]
first_released: "<=2010"
date_basis: "sourced limit: the maker's Python module for version 1 of the format bears the years 2008 to 2010"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "versions"]
---

# Indigo Renderer mesh

IGMESH is the binary mesh format of Indigo Renderer. It holds the points, normals, texture coordinates, triangles and quadrilaterals of one object. Scenes, in a separate XML file, refer to it by name.

## How to recognise it

The first four bytes are the number 5456751 as a 32-bit whole number, least significant byte first: `6F 43 53 00`. The next four are the version.

## Versions and variants

| Version | Content |
|---|---|
| 1 | header with the number of texture layers, then materials, names of the texture layers, points, normals, texture coordinates and triangles |
| 4 | adds compression, a filter, a layout for the texture coordinates, and quadrilaterals; the names of the texture layers are gone |

Versions 2 and 3 were not seen.

## What opens it

| Program | What it does |
|---|---|
| Indigo Renderer | the renderer itself |
| Blendigo | the maker's exporter for Blender, writes version 1 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Specification of version 4, by the maker](https://www.indigorenderer.com/indigo-technical-reference/indigo-mesh-file-format-specification)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Indigo scene](../i/indigo-scene-igs.md): the scene that names the meshes

## Technical specification

All numbers have the least significant byte first. Counts are 32-bit and without sign. A string is a 32-bit length of at most 1024 and the text in UTF-8.

Version 4 begins with these fields:

| Field | Meaning |
|---|---|
| magic | 5456751 |
| version | 4 |
| compression | 0 none, 1 Zstandard |
| filtering | how the data were rearranged before compression |
| texture layers | number of sets of texture coordinates |

Then come, in this order:

- the number of materials, and a string with the name of each
- the number of points, and three floats for each
- the number of normals, either 0 or as many as points, and three floats for each
- the layout of the texture coordinates: 0 means point by point, 1 means layer by layer
- the number of pairs, and the texture coordinates, two floats per pair
- the number of triangles; for each three numbers of points, three numbers of texture coordinates and the number of the material
- the number of quadrilaterals; for each four numbers of points, four of texture coordinates and the number of the material

All these numbers count from 0.

In version 1 the header has only the magic number, the version and the number of texture layers. After the materials comes a list of the texture layers, each with a name and a number. There are no quadrilaterals.

## Open questions and notes

The maker's specification and the maker's Python module are the two sources; no reader from outside was found, and GitHub's search was not free for a proper look.

- Still to find: versions 2 and 3

## Sources

- [Python module for version 1, by Doug Hammond](https://github.com/indigorenderer/indigorenderer.github.com/blob/11eb2df253ff72e9f57709d45930541d50f56af8/igmesh/python/igmesh.py)
- [Blendigo, writer for version 1](https://github.com/glaretechnologies/blendigo/blob/15770b6cb57f979ce9a444342b814caabc3523d0/sources/indigo_exporter/export/_igmesh.py)
- [Specification of version 4, by the maker](https://www.indigorenderer.com/indigo-technical-reference/indigo-mesh-file-format-specification)
