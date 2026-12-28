---
id: samsung-medison-mvl
name: "Samsung Medison ultrasound volume"
also_known_as: ["MVL", "Medison Volume"]
kinds: ["scientific or geospatial"]
extensions: ["mvl"]
mime_types: []
platforms: []
developers: ["Medison", "Samsung"]
first_released: "<=2018"
date_basis: "sourced limit: first question about it in the 3D Slicer forum"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "documentation", "platform", "software that opens it", "second reader", "MIME type", "original software"]
---

# Samsung Medison ultrasound volume

A volume saved by the 3D ultrasound machines of Medison, later Samsung. No published description of the layout was found.

## How to recognise it

Ending `.mvl`. No other mark is known.

## Versions and variants

Some files hold plain voxels. Others, seen in 2021, are packed or encrypted in an unknown way.

## What opens it

| Program | What it does |
|---|---|
| [3D Slicer](https://www.slicer.org) with [RawImageGuess](https://github.com/acetylsalicyl/SlicerRawImageGuess) | shows files with plain voxels, once the right numbers have been found by trial |
| BabySliceO by TomoVision | paid program; users in the forum say that it opens these files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Could not load ultrasound from .mvl](https://discourse.slicer.org/t/could-not-load-ultrasound-from-mvl-medison-file-format/3928), forum thread with the numbers for one file
- [Load 3D ultrasound from Samsung .mvl or DICOM files](https://discourse.slicer.org/t/load-3d-ultrasound-from-samsung-mvl-or-dicom-files/16784), forum thread about files that could not be read

## Samples

No file that is certainly `.mvl` was found. Medison's site had packages with volumes, probably for the viewer below. They are `.exe` files, archived in March 2006, and were not opened, so what is in them is not known:

- [Fetal Heart](https://web.archive.org/web/20060322130002/http://www.medison.com/file/Data/Fetal%20Heart.exe) (3.1 MB)
- [Breast Cyst](https://web.archive.org/web/20060322130947/http://www.medison.com/file/Data/Breast%20Cyst.exe)
- [Kidney](https://web.archive.org/web/20060322130105/http://www.medison.com/file/Data/Kidney.exe)
- [Twins](https://web.archive.org/web/20060322130655/http://www.medison.com/file/Data/Twins.exe)

## Original software

- The software of the ultrasound machines; no copy of it was found
- View3DXI, a viewer for Windows by Medison: [trial 1.1.0.723](https://web.archive.org/web/20060322130616/http://www.medison.com/file/View3DXI%20Trial1.1.0.723.exe) (2.0 MB), archived in March 2006. Whether it reads `.mvl` is not known; it was not opened

 The forum names the Samsung HM70A, RS85, SonoAce and Accuvix.

## Related formats

- [Analyze AVW](../a/analyze-avw.md) is an open format for medical volumes.

## Technical specification

Only the numbers for one file from an HM70A are known. They were found by trial:

| What | Value in that file |
|---|---|
| Start of the voxels | byte 620,919 |
| Voxel | 1 byte, grey, without sign |
| Size | 376 x 124 x 158, the first number running fastest |
| Distance between voxels | 0.30, 0.60 and 0.90 mm |

What the first 620,919 bytes hold is not known, nor where the size is stored. Other files have other numbers.

## Open questions and notes

- The guide of RawImageGuess explains how to find the numbers: change the width until the columns stand straight, then the size of the header, then height and depth.

## Sources

- Date: [first question in the forum](https://discourse.slicer.org/t/how-to-import-a-mvl-file-format-3d-ultrasound-image/3294), June 2018
- [Could not load ultrasound from .mvl](https://discourse.slicer.org/t/could-not-load-ultrasound-from-mvl-medison-file-format/3928)
- [Load 3D ultrasound from Samsung .mvl or DICOM files](https://discourse.slicer.org/t/load-3d-ultrasound-from-samsung-mvl-or-dicom-files/16784)
