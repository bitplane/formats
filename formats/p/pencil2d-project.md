---
id: pencil2d-project
name: "Pencil2D project (PCLX, PCL)"
also_known_as: []
kinds: ["animation", "raster", "vector"]
extensions: ["pclx", "pcl"]
mime_types: ["application/x-pencil2d-pclx"]
platforms: ["Windows", "macOS", "Linux"]
developers: ["Pencil2D"]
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
needs: ["date", "samples"]
---

# Pencil2D project (PCLX, PCL)

Drawn animations of Pencil2D, an open program for drawing films by hand. A project has layers for bitmaps, lines, sound and the camera.

## How to recognise it

A `.pclx` file is a ZIP file with `main.xml` in it. A `.pcl` file is XML; its document type is `PencilDocument` or `MyObject`.

## Versions and variants

| Ending | What it is |
|---|---|
| `.pclx` | everything in one ZIP file |
| `.pcl` | older form: an XML file, with the pictures in a folder beside it that has the same name and `.data` |

## What opens it

| Program | What it does |
|---|---|
| [Pencil2D](https://github.com/pencil2d/pencil) (Windows, macOS, Linux; open source) | opens and saves both |

## Documentation

- [Project file recovery guide](https://www.pencil2d.org/doc/project-file-recovery-guide), by the makers: what is in a project
- [`filemanager.cpp`](https://github.com/pencil2d/pencil/blob/409de755aa59660d2fbe61e22a527e84bd421d10/core_lib/src/structure/filemanager.cpp) and [`fileformat.h`](https://github.com/pencil2d/pencil/blob/409de755aa59660d2fbe61e22a527e84bd421d10/core_lib/src/util/fileformat.h)

## Samples

None recorded yet.

## Original software

[Pencil2D](https://www.pencil2d.org/), open source.

## Related formats

- [Synfig animation (SIF, SIFZ)](../s/synfig-sif.md): another open animation program
- [Moho project (MOHO, MOHOPROJ)](../m/moho-project.md): another project of this kind, closed
- [PNG](../p/png.md): the form of the drawings

## Technical specification

From the guide and the program's source. The ZIP file holds:

| Name | Content |
|---|---|
| `main.xml` | layers, times of the drawings, settings |
| `data` | folder with the drawings |
| `data/palette.xml` | the colours |

A bitmap drawing is a PNG file named after its layer and its frame: `003.001.png` is frame 1 on layer 3. The layers are counted from the bottom up. A drawing made of lines has the ending `.vec`, a format that only Pencil2D reads.

The root of `main.xml` is `document`. Files of version 0.4.3 and earlier use `object`. A `version` tag gives the version of the program.

## Open questions and notes

- If `main.xml` is broken, a project can be put together again from the names of the drawings. The guide says how.

## Sources

- Date: no source
- [Project file recovery guide](https://www.pencil2d.org/doc/project-file-recovery-guide)
- [`filemanager.cpp`](https://github.com/pencil2d/pencil/blob/409de755aa59660d2fbe61e22a527e84bd421d10/core_lib/src/structure/filemanager.cpp)
- [`fileformat.h`](https://github.com/pencil2d/pencil/blob/409de755aa59660d2fbe61e22a527e84bd421d10/core_lib/src/util/fileformat.h)
