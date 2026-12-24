---
id: softimage-dotxsi
name: "Softimage dotXSI (XSI)"
also_known_as: ["dotXSI", "XSI", "Softimage XSI"]
kinds: ["3D model or scene"]
extensions: ["xsi"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["Softimage", "Autodesk"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: "DotXSI"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Softimage dotXSI (XSI)

The exchange format of Softimage|3D and of its successor Softimage|XSI, a 3D animation program that Autodesk bought and gave up after the 2015 release. Games used it to get models and movement out of the program: Half-Life 2 and Toontown Online are two examples. It is a text of nested, named templates and reminds of the DirectX `.x` format. The program can also write the same data in binary. The scenes that Softimage itself saves are another format, [Softimage scene and model (SCN, EMDL)](../s/softimage-scene-scn.md).

## How to recognise it

- The first line starts with `xsi ` and goes on with four digits for the version, `txt` or `bin`, and the size of floating-point numbers in bits: `xsi 0300txt 0032`.
- Several unrelated formats share the ending `.xsi`.

## Versions and variants

The digits are the version: `0300` is 3.0. Autodesk's help for Softimage 2012 names the versions 3.0, 3.5, 3.6, 5.0 and 6.0, and says that 3.0, 3.5 and 3.6 could be saved as text or as binary. Templates of the older versions start with `SI_`, those added later with `XSI_`.

## What opens it

| Program | What it does |
|---|---|
| Softimage | up to the 2015 release (closed program, no longer sold) |
| [Blender_XSI](https://github.com/Tzeentchnet/Blender_XSI/blob/4d732e53486989fa25c72592e3714df119100a74/README.md) | extension for Blender 5.2, reads the text form of versions 3.0 to 6.0 |
| [TTO Softimage XSI Importer](https://github.com/chrismoliere-prog/TTO-Softimage-XSI-Importer/blob/81b00419b88890ca088475a081fc18e814d2bb44/README.md) | reader for Blender, made for the files of Toontown Online |
| Blender 2.36 to 2.49 | wrote version 3.0 with [a script](https://github.com/blender/blender/blob/v2.49b/release/scripts/xsi_export.py) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Notes on dotXSI](https://github.com/Tzeentchnet/Blender_XSI/blob/4d732e53486989fa25c72592e3714df119100a74/docs/dotxsi.md) in the repository of Blender_XSI: templates, their values, and what is not understood.
- [Importing and Exporting dotXSI Files](https://download.autodesk.com/global/docs/softimage2012/en_us/userguide/files/import_export_ImportingandExportingdotXSIFiles.htm) in Autodesk's help for Softimage 2012: versions, not the layout.
- [dotXSI](http://fileformats.archiveteam.org/wiki/DotXSI) at Just Solve. It links to a description of version 3.0 on a site that doesn't let us in; that text was not opened for this page.
- The maker's own list of templates came with its development kit (`dotXSITemplates3_0.h` and others). It was not opened for this page.

## Samples

None recorded yet.

## Original software

Autodesk no longer offers Softimage.

## Related formats

- [Softimage scene and model (SCN, EMDL)](../s/softimage-scene-scn.md): the program's own scene files.
- [Valve studiomdl data (SMD, VTA)](../v/valve-studiomdl-data-smd.md): the text format that Half-Life models were usually turned into.

## Technical specification

A template is an identifier, an optional name, and a pair of braces. Between the braces stand values, each followed by a comma, and further templates. Text stands in double quotes; a backslash in it is an ordinary character. Comments start with `//` or `#` or stand between `/*` and `*/`.

    xsi 0300txt 0032

    SI_Model MDL-cube {
        SI_Transform SRT-cube {
            1.0, 1.0, 1.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
        }
    }

### Templates for the whole file

| Template | Values |
|---|---|
| `SI_FileInfo` | project, author, date, program |
| `SI_Scene` | `"FRAMES"` or `"SECONDS"`, first frame, last frame, frames per second |
| `SI_CoordinateSystem` | six whole numbers for handedness and axes; Blender's script writes 1, 0, 1, 0, 5, 2 |
| `SI_Angle` | 0 degrees, 1 radians |
| `SI_Ambience` | red, green, blue of the ambient light |
| `SI_MaterialLibrary` | number of materials, then the `SI_Material` templates |

### Material (`SI_Material`)

| Values | Meaning |
|---|---|
| 4 | colour as red, green, blue, alpha |
| 1 | specular power |
| 3 | specular colour |
| 3 | emissive colour |
| 1 | shading: 0 constant, 1 Lambert, 2 Phong, 3 Blinn, 4 shadow object, 5 vertex colour |
| 3 | ambient colour |

Colours go from 0 to 1. The texture is an `SI_Texture2D` template inside the material, with 41 values:

| Values | Meaning |
|---|---|
| 1 | image file |
| 1 | mapping: 0 XY, 1 XZ, 2 YZ, 3 UV, 4 UV wrapped, 5 cylindrical, 6 spherical, 7 reflection |
| 2 | width, height |
| 4 | crop in pixels: smallest and largest u, smallest and largest v |
| 1 | u and v swapped |
| 2 | repeat in u and v |
| 2 | mirrored repeat in u and v |
| 2 | scale in u and v |
| 2 | offset in u and v |
| 16 | projection matrix |
| 2 | type and strength of blending |
| 6 | weights: ambient, diffuse, specular, transparency, reflection, roughness |

### Models

`SI_Model` nests to form the tree of objects. By custom the names carry a prefix: `MDL-` model, `SRT-` transform, `MSH-` mesh, `SHP-` shape. Inside stand:

| Template | Values |
|---|---|
| `SI_Transform` | nine numbers: scale, rotation, position, each as x, y, z. A second one whose name starts with `BASEPOSE` gives the pose at rest |
| `SI_Visibility` | 1 visible, 0 hidden |
| `SI_GlobalMaterial` | name of a material, then `"NODE"`, `"BRANCH"` or `"INHERITED"`: for this object, also for its children, or taken from the parent |
| `SI_Mesh` | holds the shape and the lists of faces |

`SI_Shape` starts with the number of arrays and the word `"ORDERED"` or `"INDEXED"`. Each array has a count and a word that names it: `"POSITION"` and `"NORMAL"` with three numbers for each entry, `"COLOR"` with four, `"TEX_COORD_UV"` with two. In the indexed layout every entry is preceded by its number.

`SI_TriangleList` has the number of triangles, a text such as `"NORMAL|COLOR|TEX_COORD_UV"`, the name of the material, and then the index numbers: first three positions for each triangle, then, for each word in the text, three more for each triangle in an array of their own. Counting starts at 0. `SI_PolygonList` does the same for faces with any number of corners and gives the numbers of corners first; `SI_TriStrip` holds strips.

### Skeletons and movement

| Template | Values |
|---|---|
| `SI_IK_Root`, `SI_IK_Joint`, `SI_IK_Effector` | the parts of a chain of bones |
| `SI_Envelope` | mesh, bone, count, then pairs of vertex number and weight in percent |
| `SI_FCurve` | object, parameter, kind of curve, number of curves, values for each key, number of keys, keys |
| `SI_ShapeAnimation` | kind of curve, count, one `SI_Shape` for each step |

A key is the frame and its values: one number for `CONSTANT` and `LINEAR`; value and two slopes for `HERMITE`; value and two handles, each as a pair relative to the key, for `CUBIC`. The number of values does not count the frame, but some files count it.

## Open questions and notes

- The axes in `SI_CoordinateSystem` can't be trusted. The notes of Blender_XSI report that one exporter for 3ds Max always declares z as up and yet writes data with y up below a turned root object. Softimage itself has y pointing up.
- The order of the corners of a triangle is not settled here: Blender's script swaps the second and third corner when it writes, and the readers seen don't say which side is the front.
- The binary form was not found described. Blender_XSI refuses it.
- Blender_XSI, TTO Softimage XSI Importer (both from 2026) and Blender's script of 2005 were written by different people and agree on the parts that they share.

## Sources

- [Wikipedia, Autodesk Softimage](https://en.wikipedia.org/wiki/Autodesk_Softimage)
- [TTO Softimage XSI Importer, xsi_parser.py](https://github.com/chrismoliere-prog/TTO-Softimage-XSI-Importer/blob/81b00419b88890ca088475a081fc18e814d2bb44/xsi_parser.py)
- [Notes on dotXSI](https://github.com/Tzeentchnet/Blender_XSI/blob/4d732e53486989fa25c72592e3714df119100a74/docs/dotxsi.md)
- [Importing and Exporting dotXSI Files](https://download.autodesk.com/global/docs/softimage2012/en_us/userguide/files/import_export_ImportingandExportingdotXSIFiles.htm)
- [dotXSI](http://fileformats.archiveteam.org/wiki/DotXSI)
