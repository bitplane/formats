---
id: infini-d-scene
name: "Infini-D scene and object library"
also_known_as: ["Infini3D", "Elmo"]
kinds: ["3D model or scene", "animation"]
extensions: ["ids", "id4"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Specular International"]
first_released: "1995"
date_basis: "sourced: Infini-D 3.0, the first version with this format, came out in August 1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["samples", "original software"]
---

# Infini-D scene and object library

Infini-D was a 3D modeller, renderer and animation program by Specular. From version 3.0 on, its scenes are kept in a nested block structure called Elmo, which the company described in full. A second kind of file with the same structure holds a single object for the library.

## How to recognise it

The file starts with a block of type `elmo`. After its 16 bytes of header comes the version of the structure as a 4-byte number, 0x200 for version 2, and then the signature of the program.

## Versions and variants

| Infini-D | Released | Change |
|---|---|---|
| 3.0 | August 1995 | first version with a published format |
| 3.1 | October 1995 | `qtsp`, and a correction for models with 65,535 or more faces |
| 3.5 | August 1996 | `lnsf`, `lfev`, `obx1`, `vwx2`, `sprf` |

Versions before 3.0 used another format, which is not described there. The ending `.id4`, which the program dexvert lists, may belong to version 4. We found no description of its files.

## What opens it

No open program that reads these files was found.

## Documentation

- [The Infini-D file format for versions 3.0 to 3.5, Specular, 6 September 1996, converted by Paul Bourke](https://paulbourke.net/dataformats/infini/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers are big-endian and floats are IEEE. A file is a list of blocks, and a block can hold other blocks after its own data.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | type, four letters |
| 4 | 4 | tag, a number no other block of the file has |
| 8 | 4 | size of the block in bytes, with this header and all blocks inside |
| 12 | 4 | position of the first inner block, from the start of this block; the size of the block if there is none |
| 16 | … | data |

Blocks refer to each other by their tags. Unknown types are skipped.

| Type | Contents |
|---|---|
| `elmo` | the file; all others are inside it |
| `scen` | the scene |
| `surf` | a surface, with `rgb`, `tile`, `frct`, `nois`, `marb`, `wood`, `natw`, `wave` or `imag` inside |
| `csrf` `csla` | a surface made of layers, and a layer |
| `lite` | a light |
| `obj` | an object, with `modl`, `terr` or `evtm` inside |
| `modl` | a mesh, with `verl`, `edgl` and `facl` inside |
| `terr` | terrain |
| `evtm` | a point in the time line, with blocks for movement, surface, light, camera and so on |
| `pmdl` `ppro` `ol3d` `pf2d` `ol2d` | an object built from a path, four rails and cross-sections with Bezier curves |
| `view` | a view of the scene |
| `sqin` `sqob` | the sequencer |
| `end!` | end of the file |

**A mesh.** `modl` counts its vertices, edges and faces and names the blocks that hold them.

- `verl`: number of vertices (4 bytes), then 12 bytes for each: x, y, z as floats.
- `edgl`: number of edges, then 8 bytes for each: the numbers of its two vertices.
- `facl`: number of faces, then 38 bytes for each. A face lists its edges, not its vertices, counter-clockwise from the outside, and the faces next to it. For five or more edges the lists are in separate `indl` blocks.

All these numbers count from 0.

A file of the object library has one `pmdl`, one `ppro`, five `ol3d` (the path and four rails), a `pf2d` for each cross-section and an `ol2d` for each curve in it.

## Open questions and notes

- The description is long: its table of blocks counts 47 pages. The other blocks and the exact fields of a face are found there.

## Sources

- [The Infini-D file format for versions 3.0 to 3.5, Specular, 6 September 1996, converted by Paul Bourke](https://paulbourke.net/dataformats/infini/)
