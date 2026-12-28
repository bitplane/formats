---
id: 3d-world-studio-map
name: "3D World Studio map (3DW)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["3dw"]
mime_types: []
platforms: ["Windows"]
developers: ["Leadwerks"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# 3D World Studio map (3DW)

A level made with the map editor 3D World Studio: solid blocks, meshes, ground, lights and other objects.

## How to recognise it

The open reader checks no mark. To it the file starts with a 16-bit version and one byte of flags, then two pairs of a count and a place in the file. Names in the file include `brush`, `mesh`, `entity`, `material` and `visgroup`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SCP-CB-Toolset](https://github.com/General-101/SCP-CB-Toolset/blob/4699fb2e02f28d890f5f21c8d6f009f35f484357/README.md) for Blender (Python, source on GitHub) | imports the file; its README calls this limited, only to add lights |

## Documentation

- [process_3dw.py](https://github.com/General-101/SCP-CB-Toolset/blob/4699fb2e02f28d890f5f21c8d6f009f35f484357/io_scene_cb/process_3dw.py): the reader
- [Leadwerks](https://en.wikipedia.org/wiki/Leadwerks) at Wikipedia: names 3D World Studio as the older editor beside which the Leadwerks engine began

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [3D World Studio mesh (SMF)](../0-9/3d-world-studio-mesh.md): the meshes of the same program

## Technical specification

The header is: version (16 bits), flags (8 bits), number of names, place of the names, number of objects, place of the objects (32 bits each). Names are ended by a zero.

Each object starts with the number of its kind in the table of names, counted from 1, and its size in bytes, so a reader can step over a kind that it does not know. The kinds are `group`, `visgroup`, `meshreference`, `material`, `mesh`, `entity`, `brush`, `terrain` and `lightmap`.

A `brush` has properties, a group, a colour, a byte with the number of points, the points, and a byte with the number of faces.

## Open questions and notes

- The [TrID list](https://mark0.net/soft-trid-deflist--.html) gives the start `33 44 57 00` (`3DW`) from only 2 files. That does not fit the header above, so it may be another kind of file with this ending.

## Sources

- Date: no source
- [process_3dw.py](https://github.com/General-101/SCP-CB-Toolset/blob/4699fb2e02f28d890f5f21c8d6f009f35f484357/io_scene_cb/process_3dw.py)
- [Leadwerks](https://en.wikipedia.org/wiki/Leadwerks)
