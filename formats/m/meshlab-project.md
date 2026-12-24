---
id: meshlab-project
name: "MeshLab project (MLP, MLB)"
also_known_as: ["MeshLab Project", "MeshLab Binary Project"]
kinds: ["3D model or scene"]
extensions: ["mlp", "mlb"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Visual Computing Lab, ISTI-CNR"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: "MeshLab"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# MeshLab project (MLP, MLB)

A MeshLab project lists the mesh files of a scene with the position of each one, for instance single scans that were moved to fit together, and also photographs with the position of the camera. It is XML. The meshes and pictures themselves stay in their own files. MeshLab is a free program for working on meshes, first made at the University of Pisa in late 2005.

## How to recognise it

- The file begins with `<!DOCTYPE MeshLabDocument>`; the outer element is `MeshLabProject`.

## Versions and variants

| Ending | Numbers of matrices and cameras |
|---|---|
| `.mlp` | written as text |
| `.mlb` | the bytes of the numbers, in Base64 |

The form with bytes keeps the numbers exactly. MeshLab can be compiled to work with 4-byte or 8-byte floats, and the length of the block depends on that.

## What opens it

| Program | What it does |
|---|---|
| MeshLab | opens and writes both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- MeshLab's own code: [load_project.cpp](https://github.com/cnr-isti-vclab/meshlab/blob/71e7b0b53cd98f520f84cb17b31bac6f1ef947cc/src/meshlabplugins/io_base/load_project.cpp) and [save_project.cpp](https://github.com/cnr-isti-vclab/meshlab/blob/71e7b0b53cd98f520f84cb17b31bac6f1ef947cc/src/meshlabplugins/io_base/save_project.cpp)
- Attributes of the camera, from the library that MeshLab uses: [shot_qt.h](https://github.com/cnr-isti-vclab/vcglib/blob/c3410d88322d43a84b312620bf372f14afaebf86/wrap/qt/shot_qt.h)
- Just Solve: [MeshLab](http://fileformats.archiveteam.org/wiki/MeshLab)

## Samples

- [partial.mlp](https://github.com/cnr-isti-vclab/meshlab/blob/71e7b0b53cd98f520f84cb17b31bac6f1ef947cc/sample/rangemaps/partial.mlp) and others in the same folder of MeshLab's source

## Original software

- [MeshLab on GitHub](https://github.com/cnr-isti-vclab/meshlab)

## Related formats

- [PLY Polygon File Format](../p/ply-polygon-file-format.md) – the format of the sample's meshes
- [Nexus multiresolution model (NXS, NXZ)](../n/nexus-multiresolution-model-nxs.md) – from the same laboratory

## Technical specification

| Element | Content |
|---|---|
| `MeshGroup` | the meshes, each an `MLMesh` |
| `MLMesh` | attributes `label`, `filename` (relative to the project), `visible`, `idInFile` |
| `MLMatrix44` | inside `MLMesh`: the position, 16 numbers in four lines, row by row, for column vectors |
| `RenderingOption` | inside `MLMesh`: `boxColor`, `pointColor`, `wireColor`, `solidColor`, `pointSize`, `wireWidth`, and a text of digits that switch ways of drawing on |
| `RasterGroup` | the photographs, each an `MLRaster` with a `label` |
| `VCGCamera` | inside `MLRaster`: the camera |
| `Plane` | inside `MLRaster`: `fileName` and `semantic` of a picture |

A file can hold more than one mesh. Then the project has an `MLMesh` for each, and `idInFile` tells which one it is; the loader opens the file only for the first.

**Camera.** `VCGCamera` has the attributes `TranslationVector`, `RotationMatrix` (16 numbers), `CameraType`, `FocalMm`, `ViewportPx`, `CenterPx`, `PixelSizeMm`, `LensDistortion`, and `BinaryData`, which is 1 when the numbers are in Base64.

## Open questions and notes

- No independent reader was found in the places that were looked at; the description follows MeshLab's own loader and writer.

## Sources

- [Wikipedia: MeshLab](https://en.wikipedia.org/wiki/MeshLab)
- [load_project.cpp](https://github.com/cnr-isti-vclab/meshlab/blob/71e7b0b53cd98f520f84cb17b31bac6f1ef947cc/src/meshlabplugins/io_base/load_project.cpp)
- [save_project.cpp](https://github.com/cnr-isti-vclab/meshlab/blob/71e7b0b53cd98f520f84cb17b31bac6f1ef947cc/src/meshlabplugins/io_base/save_project.cpp)
- [shot_qt.h](https://github.com/cnr-isti-vclab/vcglib/blob/c3410d88322d43a84b312620bf372f14afaebf86/wrap/qt/shot_qt.h)
- [MeshLab](http://fileformats.archiveteam.org/wiki/MeshLab)
