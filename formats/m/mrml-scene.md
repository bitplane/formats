---
id: mrml-scene
name: "MRML scene (3D Slicer)"
also_known_as: ["Medical Reality Modeling Language", "Medical Reality Bundle (MRB)"]
kinds: ["document, catalogue or container"]
extensions: ["mrml", "mrb"]
mime_types: []
platforms: ["Linux", "macOS", "Windows"]
developers: ["3D Slicer"]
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
needs: ["date", "specification"]
---

# MRML scene (3D Slicer)

A saved session of the medical imaging program 3D Slicer: which scans, models and markings are loaded, how they are shown and how they lie to each other.

## How to recognise it

An `.mrml` file is XML with the root `<MRML`. An `.mrb` file is a ZIP archive with an `.mrml` file one folder down.

## Versions and variants

| Ending | Content |
|---|---|
| `.mrml` | Only the scene. Pictures and models stay in files of their own |
| `.mrb` | The scene and all its files in one ZIP archive |
| `.seq.mrb` | A row of states over time (a sequence) as an MRB |

## What opens it

| Program | What it does |
|---|---|
| [3D Slicer](https://www.slicer.org/) | Reads and writes it. Its source code is open |
| Any program that unpacks ZIP files | Takes the files out of an MRB |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- 3D Slicer, [MRML overview](https://slicer.readthedocs.io/en/latest/developer_guide/mrml_overview.html)
- 3D Slicer, [Data loading and saving](https://slicer.readthedocs.io/en/latest/user_guide/data_loading_and_saving.html)
- Code: [vtkMRMLScene.cxx](https://github.com/Slicer/Slicer/blob/8f8ff9da92e42c58d7e8ff802d45ac0e1be1c4a3/Libs/MRML/Core/vtkMRMLScene.cxx), [vtkMRMLParser.cxx](https://github.com/Slicer/Slicer/blob/8f8ff9da92e42c58d7e8ff802d45ac0e1be1c4a3/Libs/MRML/Core/vtkMRMLParser.cxx)

## Samples

- [18 scenes among the tests of 3D Slicer](https://github.com/Slicer/Slicer/tree/8f8ff9da92e42c58d7e8ff802d45ac0e1be1c4a3/Libs/MRML/Core/Testing), for example `cube.mrml` and `vol_and_cube.mrml`

No `.mrb` file is among them.

## Original software

- [3D Slicer](https://www.slicer.org/), free, for Windows, macOS and Linux

## Related formats

- [3D Slicer colour table (CTBL)](../s/slicer-color-table.md): colours for the values of a scan, from the same program.
- [NRRD](../n/nrrd.md): a format for the scans.

## Technical specification

**Scene.** XML in UTF-8. The root `MRML` has the attributes `version`, `extensions` (the add-ons that were in use) and `userTags`.

Each thing in the scene is one element. Its name is the name of its class in the program without `vtkMRML` at the front and `Node` at the end. So the class `vtkMRMLScalarVolumeNode` becomes `ScalarVolume`. All properties are attributes. Elements name each other by their `id`.

| Kind of element | Content |
|---|---|
| data | a scan, a model, a transform, markings, a table |
| storage | the name of the file in which the data lies |
| display | colour, opacity, light |
| view, camera | the windows and the point of view |
| hierarchy | the tree in which the user has sorted the data |

Places are given in patient coordinates: right, front, up.

**Bundle.** The ZIP archive holds one folder with the name of the bundle. In it are the `.mrml` file, a picture of the scene and the folder `Data` with all files that the scene names. If there are several `.mrml` files, the program takes the one nearest to the top. The guide says that any ZIP file with a complete scene can be opened this way.

## Open questions and notes

- The name of the preview picture inside an MRB was not found in what was read.

## Sources

- Date: no source. [Wikipedia: 3D Slicer](https://en.wikipedia.org/wiki/3D_Slicer) says that the program began in 1998, but not when it got this format
- Platforms: [Wikipedia: 3D Slicer](https://en.wikipedia.org/wiki/3D_Slicer)
- [MRML overview](https://slicer.readthedocs.io/en/latest/developer_guide/mrml_overview.html)
- [Data loading and saving](https://slicer.readthedocs.io/en/latest/user_guide/data_loading_and_saving.html)
- [vtkMRMLScene.cxx](https://github.com/Slicer/Slicer/blob/8f8ff9da92e42c58d7e8ff802d45ac0e1be1c4a3/Libs/MRML/Core/vtkMRMLScene.cxx)
- [vtkMRMLParser.cxx](https://github.com/Slicer/Slicer/blob/8f8ff9da92e42c58d7e8ff802d45ac0e1be1c4a3/Libs/MRML/Core/vtkMRMLParser.cxx)
