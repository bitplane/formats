---
id: 3ds-max-thumbnail
name: "3DS Max thumbnail"
also_known_as: ["3D Studio MAX scene preview"]
kinds: ["raster"]
extensions: ["max"]
mime_types: []
platforms: ["Windows"]
developers: ["Autodesk", "Kinetix", "Yost Group"]
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["specification", "samples", "reverse engineering"]
---

# 3DS Max thumbnail

The small preview picture inside a `.max` scene file from 3D Studio MAX, now Autodesk 3ds Max. The scene itself is a 3D model; only the preview is a picture.

## How to recognise it

A `.max` file is an OLE compound file, so it begins with `D0 CF 11 E0 A1 B1 1A E1`. TrID tells it from other compound files by stream names such as `ClassDirectory`, `DllDirectory`, `ClassData`, `Config` and `Scene`. No source describing where the preview is stored was found.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 3D Studio MAX 1.0 | 1996 | First version for Windows, a rewrite of the DOS 3D Studio | [Wikipedia](https://en.wikipedia.org/wiki/Autodesk_3ds_Max) |
| 3D Studio MAX R2 | 1997 |  | [Wikipedia](https://en.wikipedia.org/wiki/Autodesk_3ds_Max) |
| 3D Studio MAX R3 | 1999 |  | [Wikipedia](https://en.wikipedia.org/wiki/Autodesk_3ds_Max) |

Later releases are listed on Wikipedia. Whether the preview changed between them was not found.

## What opens it

| Program | What it does |
|---|---|
| XnView | preview only |

No other reader for the preview was found.

## Documentation

None found yet.

## Samples

The [CD of 3D Studio MAX 1.0](https://archive.org/details/3dsmax1) has 123 scenes. The small ones are:

- [`3DSMAX/SAMPLES/SCENES/TUT20_1.MAX`](https://archive.org/download/3dsmax1/3dsmax1.iso/3DSMAX%2FSAMPLES%2FSCENES%2FTUT20_1.MAX) (12,288 bytes)
- [`3DSMAX/SAMPLES/SCENES/TUT21_1.MAX`](https://archive.org/download/3dsmax1/3dsmax1.iso/3DSMAX%2FSAMPLES%2FSCENES%2FTUT21_1.MAX) (12,800 bytes)
- [`3DSMAX/SAMPLES/SCENES/TUT6_1.MAX`](https://archive.org/download/3dsmax1/3dsmax1.iso/3DSMAX%2FSAMPLES%2FSCENES%2FTUT6_1.MAX) (12,800 bytes)
- [`3DSMAX/SAMPLES/SCENES/TUT2_1.MAX`](https://archive.org/download/3dsmax1/3dsmax1.iso/3DSMAX%2FSAMPLES%2FSCENES%2FTUT2_1.MAX) (101,376 bytes)

Whether they hold a preview was not looked at.

## Original software

- 3D Studio MAX 1.0 (1996); Windows 32-bit; full program
- 3D Studio MAX 1.0 and 4.2 on archive.org

## Related formats

- [3D Studio 2D shape](../0-9/3d-studio-2d-shape.md): from the older DOS 3D Studio

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Autodesk_3ds_Max>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 16
- <https://archive.org/details/3dsmax1>
- [Wikipedia: Compound File Binary Format](https://en.wikipedia.org/wiki/Compound_File_Binary_Format)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `3D Studio Max Scene`, made from 1,093 files
