---
id: gfg-gpu-friendly-graphics
name: "GFG (GPU Friendly Graphics)"
also_known_as: ["GPU Friendly Graphics"]
kinds: ["3D model or scene"]
extensions: ["gfg"]
mime_types: []
platforms: ["any"]
developers: ["yalcinerbora"]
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
needs: ["date", "samples"]
---

# GFG (GPU Friendly Graphics)

3D models in a form that a graphics card can use without much work. The file holds meshes, materials, skeletons and animations. The program loads the data as it stands and hands it over.

## How to recognise it

By the author, the file starts with a space and `GFG`. TrID's list says `GFG` and then a space. No file was opened to settle this.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GFG](https://github.com/yalcinerbora/GFGFileFormat) | the author's library for C++, open source |
| plug-in for Maya, in the same place | writes the files; reading them isn't finished |

## Documentation

- [`README.md`](https://github.com/yalcinerbora/GFGFileFormat/blob/5947cfc46c1af67e760bfa273ce43966af8bf8f8/README.md), by the author: the layout
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/g/gfg.trid.xml), from 2 files

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [glTF](../g/gltf.md): a common format with the same aim

## Technical specification

From the author's description. A file has a header and then the data. The start of the header:

| Size | Meaning |
|---|---|
| 4 | mark, see above |
| 8 | size of the header |
| 8 | place of the list of positions |
| 4 lists | meshes, materials, skeletons and animations: a 32-bit count each, and a 64-bit place for each entry |

After that come the tree of parts, the pairs of mesh and material, the pairs of mesh and skeleton, and a small header for each thing.

The header of a mesh has the number of points and of indexes, the size of an index, where both start, the box around the mesh, and a list of its parts. Each part says what it is (such as position, normal or texture coordinate), its kind of number, where it starts and the step to the next one. The points can form triangles, strips of triangles, lines or dots.

A position is a shift, three angles and a scale, with 3 floating-point numbers each.

An animation turns the bones and moves the hip, nothing more. The things in a file have numbers but no names.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [`README.md`](https://github.com/yalcinerbora/GFGFileFormat/blob/5947cfc46c1af67e760bfa273ce43966af8bf8f8/README.md)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/g/gfg.trid.xml)
