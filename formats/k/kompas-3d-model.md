---
id: kompas-3d-model
name: "KOMPAS-3D model"
also_known_as: ["Kompas-3D Model"]
kinds: ["3D model or scene"]
extensions: ["m3d", "a3d"]
mime_types: []
platforms: ["Windows"]
developers: ["ASCON"]
first_released: ""
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "versions", "reverse engineering"]
---

# KOMPAS-3D model

3D parts (`.m3d`) and assemblies (`.a3d`) from KOMPAS-3D, a Russian computer-aided design program by ASCON.

## How to recognise it

Newer files are ZIP archives (`50 4B 03 04`) whose first file is called `FileInfo`. Older files begin with `4B 46` (`KF`).

## Versions and variants

| Kind | How it is stored | Source |
|---|---|---|
| older | begins `KF`; not packed, not a ZIP. The viewer's author found this in files of 2020 | [kompas-3d-viewer](https://github.com/turovnikoff/kompas-3d-viewer/blob/main/FORMAT.md) |
| newer | ZIP. TrID puts the change at version 15 | [TrID's definition list](https://mark0.net/soft-trid-deflist.html) |

## What opens it

| Program | What it does |
|---|---|
| [kompas-3d-viewer](https://github.com/turovnikoff/kompas-3d-viewer) | shows `.m3d` and `.a3d`; its source can be read, but all rights are reserved |
| KOMPAS-3D | the original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [kompas-3d-viewer: FORMAT.md](https://github.com/turovnikoff/kompas-3d-viewer/blob/main/FORMAT.md) (in Russian): the ready-made triangles in the file, worked out by the author

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [KOMPAS drawing](../k/kompas-drawing.md): flat drawings from the same program

## Technical specification

From the viewer's description. The ZIP holds `FileInfo` (text in UTF-16, high byte first), `Contents` and a preview picture. `Contents` begins with `KF`, and then has zlib streams one after another.

A part has the triangles of each face, in millimetres:

1. The number of points N, a zero, and N × 3 floats: the points
2. N, a zero, and N × 3 floats: the directions of the surface
3. The number of triangles T, a zero, and T × 3 numbers: which points make each triangle

All are 32-bit. An assembly has no triangles, only places: three doubles for the shift, nine doubles for the turn, and the path of the part's file in UTF-16.

The exact surfaces and the steps by which the part was made are not described.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <https://github.com/turovnikoff/kompas-3d-viewer/blob/main/FORMAT.md>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Kompas-3D Model; Kompas-3D (v15-,ZIP))
