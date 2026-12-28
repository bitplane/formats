---
id: 3d-manufacturing-format-3mf
name: "3D Manufacturing Format (3MF)"
also_known_as: ["3MF", ".model.3mf"]
kinds: ["3D model or scene"]
extensions: ["3mf"]
mime_types: ["model/3mf"]
platforms: ["any"]
developers: ["3MF Consortium"]
first_released: "2015"
date_basis: "sourced: the first version of the specification"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# 3D Manufacturing Format (3MF)

3MF was made for 3D printing. Unlike STL it says in which unit the numbers are, can hold several objects with their places on the printer's bed, and has colours and materials. Microsoft and makers of printers and design programs founded the consortium behind it. ISO took it over as ISO/IEC 25422.

## How to recognise it

A zip archive with a file `_rels/.rels` and a model that usually is `3D/3dmodel.model`. The model is XML with the namespace `http://schemas.microsoft.com/3dmanufacturing/core/2015/02`.

## Versions and variants

The core can be extended. Extensions have their own namespaces and version numbers. Those of the consortium cover materials and properties, production, beam lattices, slices, secure content, displacement, volumetric data and boolean operations. A model lists in `requiredextensions` those that a reader has to know.

## What opens it

| Program | What it does |
|---|---|
| lib3mf | the library of the consortium |
| assimp | reads the core and part of the materials |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [3MF Core Specification](https://github.com/3MFConsortium/spec_core/blob/997b385e06f3181cf9aae0c578e0b45ccd48ccb2/3MF%20Core%20Specification.md): version 1.4.0, by the consortium
- [3MFXmlTags.h](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/3MF/3MFXmlTags.h) of assimp: the elements that this reader knows
- [3D Manufacturing Format, at Wikipedia](https://en.wikipedia.org/wiki/3D_Manufacturing_Format): history and extensions

## Samples

The consortium has [sample files](https://github.com/3MFConsortium/3mf-samples/tree/665e20dc4d7777fd4c9702bca86a2d4028440337), with a folder of examples and one of files to test a reader.

## Original software

- 3MF is an open format, and many programs write it
- [Microsoft 3D Builder, 16.1 to 18.0](https://archive.org/details/microsoft-3d-builder-for-win10), by one of the founders of the consortium, for Windows 8.1 and 10
- [Microsoft 3D Builder 20.0.4.0](https://archive.org/details/microsoft.-3-dbuilder-20.0.4.0-neutral-8wekyb-3d-8bbwe.-appx-bundle), 2023, for Windows

None of them was opened for this page.

## Related formats

- [STL (stereolithography)](../s/stl-stereolithography.md) is the older format of 3D printing. It has no units and no colours.
- [3D Systems SLC](../0-9/3d-systems-slc.md) is an older format for slices.

## Technical specification

**Package.** The archive follows the Open Packaging Conventions, like the files of Microsoft Office. Its files are stored or packed with Deflate. `_rels/.rels` names the main model with a relationship of the type `http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel`. The package may also have pictures as a preview (JPEG or PNG) and settings of a printer.

**Model.** The root element `model` has the attribute `unit`: `micron`, `millimeter` (the default), `centimeter`, `inch`, `foot` or `meter`. It holds `metadata`, `resources` and `build`.

- `resources` has the objects. An `object` is a `mesh` or a list of `components`, which place other objects.
- A `mesh` has `vertices`, each a `vertex` with `x`, `y` and `z`, and `triangles`, each with `v1`, `v2` and `v3`. The indexes count from 0. The corners run counter-clockwise when seen from outside.
- `basematerials` has names and colours, as `#RRGGBB` or `#RRGGBBAA`, in sRGB. An object or a triangle points to one with `pid` and an index.
- `build` has an `item` for each object to be printed.

**Axes.** Right-handed. The origin is the front left corner of the bed. X goes to the right, Y to the back and Z up.

**Matrices.** A `transform` has 12 numbers, `m00 m01 m02 m10` … `m32`: four rows of three. The fourth column is always 0, 0, 0, 1. The last three numbers are the move.

## Open questions and notes

- The extensions were not read for this page.

## Sources

- Date: <https://en.wikipedia.org/wiki/3D_Manufacturing_Format>
- [3MF Core Specification](https://github.com/3MFConsortium/spec_core/blob/997b385e06f3181cf9aae0c578e0b45ccd48ccb2/3MF%20Core%20Specification.md)
- [3MFXmlTags.h](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/3MF/3MFXmlTags.h)
- [3D Manufacturing Format, at Wikipedia](https://en.wikipedia.org/wiki/3D_Manufacturing_Format)
