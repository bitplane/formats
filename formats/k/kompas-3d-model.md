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
needs: ["date", "versions", "reverse engineering"]
---

# KOMPAS-3D model

3D parts (`.m3d`) and assemblies (`.a3d`) from KOMPAS-3D, a Russian computer-aided design program by ASCON.

## How to recognise it

Newer files are ZIP archives (`50 4B 03 04`) whose first file is called `FileInfo`. Older files begin with `4B 46` (`KF`). Both hold a directory, which has the u16 4 for a part (see [KOMPAS drawing](../k/kompas-drawing.md)).

## Versions and variants

| Kind | How it is stored | Source |
|---|---|---|
| version 8, 2006 | begins `KF`; not packed, not a ZIP | 22 known parts |
| stamp 15.0 | the same with larger numbers. Files of 2020 | one file opened; [kompas-3d-viewer](https://github.com/turovnikoff/kompas-3d-viewer/blob/main/FORMAT.md) read 16 |
| newer | ZIP. TrID puts the change at version 15 | [TrID's definition list](https://mark0.net/soft-trid-deflist.html) |

## What opens it

| Program | What it does |
|---|---|
| [kompas-3d-viewer](https://github.com/turovnikoff/kompas-3d-viewer) | shows `.m3d` and `.a3d`; its source can be read, but all rights are reserved |
| KOMPAS-3D | the original program |

This comes from the tool's own source, documentation or format list. The tool wasn't run.

## Documentation

- [kompas-3d-viewer: FORMAT.md](https://github.com/turovnikoff/kompas-3d-viewer/blob/main/FORMAT.md) (in Russian): the ready-made triangles in the file, worked out by the author

## Samples

- The viewer's folder [examples](https://github.com/turovnikoff/kompas-3d-viewer/tree/main/examples) has parts and assemblies of version 24

## Original software

- KOMPAS-3D LT V8 Plus (2006, in Russian, free for learning), on a magazine disc on [DiscMaster](https://discmaster.textfiles.com/browse/45568). It can't make assemblies

## Related formats

- [KOMPAS drawing](../k/kompas-drawing.md): flat drawings from the same program

## Technical specification

The outer file, its directory and the way objects are written are on the page of the [KOMPAS drawing](../k/kompas-drawing.md).

### Newer files

From the viewer's description. The ZIP holds `FileInfo` (text in UTF-16, high byte first), `Contents` and a preview picture. `Contents` begins with `KF`, and then has zlib streams one after another and a directory, which was read in one file.

A part has the triangles of each face, in millimetres:

1. The number of points N, a zero, and N × 3 floats: the points
2. N, a zero, and N × 3 floats: the directions of the surface
3. The number of triangles T, a zero, and T × 3 numbers: which points make each triangle

All are 32-bit. An assembly has no triangles, only places: three doubles for the shift, nine doubles for the turn, and the path of the part's file in UTF-16.

The two zeros and the one before the triangles are the upper halves of 64-bit counts.

### Version 8

A part is stored three times: as steps, as exact faces and as triangles.

| Stream | Content |
|---|---|
| `/100` | name, number, RGB and a zero, six u8 in percent (all light, spread, mirrored, shine, solidity, glow), two f64, material as text, f64 density in g/cm³, 16 zeros, colours for each kind of step |
| `/160/130` | the steps in order |
| `/160/150/N/...` | the sketches, each a small drawing with the same shapes as a sheet. The first is 65535, then 1, 2 and so on |
| `/160/110` | the exact faces |
| `/160/157/N/Triangle` | the triangles |

In the later files 170 stands in place of 160.

**Triangles.** Each face has u32 N and N × 3 f32 for the points, u32 N and N × 3 f32 for the directions, and u32 T and T × 3 u32. After that come strips, each a count and that many u32: every three neighbours are a triangle, and every second one is turned round. Flat faces are often only strips. The volumes of eight test parts with flat faces come out exactly.

**Steps.** A record has a class, u32 number, name, colour and settings. Classes seen: `5377` sketch, `0135` plane at a distance, `7F12` and `7F0A` pulled from an outline, `2D36` the same cut away, `1778` turned, `131F` through several outlines, `6405` along a path, `0C68` rounding, `3F2C` bevel, `4D48` hollowed out, `4658` sloped faces, `2525` rib, `3418` pattern, `3C66` and `415F` mirrored, `137A` cut by a plane, `0473` spiral, `717D` sign for a thread. Which numbers in the settings mean what isn't written down for most.

**Exact faces.** Shell `3962`, faces `6E66`, outlines `687D`, edges `1343`, corners `040B`. A face lies on a plane `1E60`, cylinder `5D14`, cone `4818`, ball `2E62`, ring `665D`, or a surface through outlines `6957`, along a path `460E` or of a spring `3C7C`. An edge is where two surfaces meet, with a flat curve in each of them.

Every face, edge and corner has a name: the u32 number of the step that made it, a u32 code and a u8. The faces at both ends of a pulled outline have the number of the step plus 1, and the same below 0. For the others the code differs from file to file. The triangles use the same names for their faces, and a later step names the face it works on in this way (seen for sloped faces).

**Sketch rules.** Lines that meet use the same two numbers for x and y. `/129` in a sketch lists the rules: `001E` level, `6571` upright. Others weren't worked out.

## Open questions and notes

- The settings of most steps, and the other sketch rules
- One part that a script made has triangles with corners 10^16 mm away, which the program shows broken too. A reader should check the size of numbers
- Assemblies of the older kind

## Sources

- Date: no source. Parts that came with version 8 say they were made from November 1999 on
- Experiments with KOMPAS-3D LT V8 Plus: 22 parts with known contents
- <https://github.com/turovnikoff/kompas-3d-viewer/blob/main/FORMAT.md>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Kompas-3D Model; Kompas-3D (v15-,ZIP))
