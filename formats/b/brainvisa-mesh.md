---
id: brainvisa-mesh
name: "BrainVISA mesh (MESH, TRI)"
also_known_as: ["AIMS mesh", "Anatomist mesh"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["mesh", "tri"]
mime_types: []
platforms: ["Linux", "macOS", "Windows"]
developers: ["BrainVISA"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date"]
---

# BrainVISA mesh (MESH, TRI)

Surfaces, or lines in space, for the programs BrainVISA and Anatomist. One file can hold the mesh at several times.

## How to recognise it

The file starts with `ascii`, `binarABCD` or `binarDCBA`.

## Versions and variants

- `ascii`: text
- `binarABCD`: binary, big-endian
- `binarDCBA`: binary, little-endian

## What opens it

| Program | What it does |
|---|---|
| [AIMS](https://github.com/brainvisa/aims-free/tree/4959e30a5bf71b36123cd6bf73e612abcc78fe70) (C++, open) | the makers' library |
| [FieldTrip](https://github.com/fieldtrip/fieldtrip/blob/1dc3bf1d56f7641564e4dc2e9427fd2fd3140c80/fileio/ft_filetype.m) (Matlab, open) | recognises the file |

## Documentation

- [AIMS-specific file formats](https://github.com/brainvisa/aims-free/blob/4959e30a5bf71b36123cd6bf73e612abcc78fe70/aimsdata/sphinx/user_doc/formats.rst): the makers' own description, with two examples

## Samples

- the [description](https://github.com/brainvisa/aims-free/blob/4959e30a5bf71b36123cd6bf73e612abcc78fe70/aimsdata/sphinx/user_doc/formats.rst) prints a tetrahedron and a spiral, and names a packed file of more examples

## Original software

- [BrainVISA and Anatomist](https://brainvisa.info/download.html), free from the makers

## Related formats

- [TRI (Paul Bourke)](../t/tri-paul-bourke.md): another `.tri`

## Technical specification

| Part | Content |
|---|---|
| mode | one of the three words above |
| texture type | `VOID`; in a binary file its length, 4, comes first |
| points in each polygon | 3, or 4; 2 for lines |
| number of times | how many meshes follow |

Each mesh has a time, the points, the normals (as many as points, or none), an empty list and the polygons. A list starts with its length. Whole numbers and floating-point numbers have 32 bits. Polygons count the points from 0. In a text file a point is written like `(0.8,-1,0)`.

## Open questions and notes

- `.tri` comes from the list where this name was found; the description names only `.mesh`.

## Sources

- Date: no source
- [AIMS-specific file formats](https://github.com/brainvisa/aims-free/blob/4959e30a5bf71b36123cd6bf73e612abcc78fe70/aimsdata/sphinx/user_doc/formats.rst)
