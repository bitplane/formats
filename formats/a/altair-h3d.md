---
id: altair-h3d
name: "Altair HyperView results (H3D)"
also_known_as: ["H3D", "Hyper3D"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["h3d"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["Altair Engineering"]
first_released: "<=1997"
date_basis: "sourced limit: [header of the H3D library](https://github.com/QiangF/OpenRadioss_nolfs/blob/bac0d485b248a409159ebfdc616fe26462579a9d/extlib/h3d/includes/h3dpublic_export.h), copyright from 1997"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "second reader"]
---

# Altair HyperView results (H3D)

Results of engineering simulations, together with the 3D model that they belong to. One file holds the parts and their mesh, and values such as stress and movement for every step. Altair's programs write it to share results with people who only have the free viewer.

## How to recognise it

The file begins with the text `HYPER3D`, by TrID's definition, which was made from four files.

Another format with the ending `.h3d` is a template of the program Hun3D.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| HyperView, HyperView Player (Altair) | show the models and results |
| OpenRadioss (source code public) | writes the files through Altair's closed library |

## Documentation

- [HyperView Player, help](https://help.altair.com/hwdesktop/hvp/topics/chapter_heads/get_started_hvp_r.htm)
- [Header of the H3D writing library](https://github.com/QiangF/OpenRadioss_nolfs/blob/bac0d485b248a409159ebfdc616fe26462579a9d/extlib/h3d/includes/h3dpublic_export.h): the words and data types of the format. By its terms the library is only for use with OpenRadioss.
- [Code that opens an H3D file for writing](https://github.com/OpenCourant/OpenCourant/blob/b86362f3e70a24fd6bc0d7b0cfdfaf8dd810d592/engine/source/output/h3d/h3d_build_cpp/c_h3d_open_file.cpp) in OpenCourant: it loads the closed library
- [Notes on Altair's result files](https://github.com/wzqlalala/mxmotion/blob/b8c719ef6b9349965da7a6611de1874d1f328e4a/GUI/src/PostIOFile/AltairResultIO/doc/altair_ascii_format_notes.md) by the project mxmotion
- [TrID's list](https://mark0.net/soft-trid-deflist-h.html), entry "Altair HyperView 3D results"

## Samples

From exercises for Altair's program HyperLife:

- [`sn_carm.h3d`](https://github.com/caefeagroup/Altair-Hyperlife-Time_Domain/raw/34deb7fae0768710df3d48ad8c4ae43ad28369a5/STUDENT-EXERCISE/Exercise%203A%20-%20SN%20%28Uniaxial%29%20Analysis%20of%20a%20Control%20Arm/sn_carm.h3d) (285,364 bytes)
- [`SpringLink_Static.h3d`](https://github.com/caefeagroup/Altair-Hyperlife-Time_Domain/raw/34deb7fae0768710df3d48ad8c4ae43ad28369a5/STUDENT-EXERCISE/Exercise%205A%20-%20Dang%20Van%20FOS%20Analysis%20of%20a%20Spring%20Link/SpringLink_Static.h3d) (2,278,168 bytes)
- [`Hook_withoutSkin.h3d`](https://github.com/caefeagroup/Altair-Hyperlife-Time_Domain/raw/34deb7fae0768710df3d48ad8c4ae43ad28369a5/STUDENT-EXERCISE/Exercise%201A%20-%20HyperLife%20Workflow/Hook_withoutSkin.h3d) (4,819,268 bytes)

## Original software

[HyperView Player](https://help.altair.com/hwdesktop/hvp/index.htm) is still documented by Altair. Its download was not looked for.

## Related formats

- [Nastran bulk data](../n/nastran-bulk-data.md): a model for a simulation, without results

## Technical specification

The bytes are not described in public. The header shows how a file is ordered:

- A model has assemblies, components, elements, positions and simple shapes.
- The results are split into load cases ("subcases"). Each has simulations, and a simulation is one moment in time.
- Each simulation holds sets of values: stress, strain, speed and others.
- Meshes that change during a run, and elements that are removed, have their own records.

## Open questions and notes

- The notes of mxmotion say that Altair's tool HvTrans can turn a file back into text. This was not proved.

## Sources

- [HyperView Player, help](https://help.altair.com/hwdesktop/hvp/topics/chapter_heads/get_started_hvp_r.htm)
- [Header of the H3D writing library](https://github.com/QiangF/OpenRadioss_nolfs/blob/bac0d485b248a409159ebfdc616fe26462579a9d/extlib/h3d/includes/h3dpublic_export.h)
- [Code that opens an H3D file for writing](https://github.com/OpenCourant/OpenCourant/blob/b86362f3e70a24fd6bc0d7b0cfdfaf8dd810d592/engine/source/output/h3d/h3d_build_cpp/c_h3d_open_file.cpp)
- [Notes on Altair's result files](https://github.com/wzqlalala/mxmotion/blob/b8c719ef6b9349965da7a6611de1874d1f328e4a/GUI/src/PostIOFile/AltairResultIO/doc/altair_ascii_format_notes.md)
- [TrID's list](https://mark0.net/soft-trid-deflist-h.html), entry "Altair HyperView 3D results"
