---
id: softimage-hrc
name: "Softimage HRC model"
also_known_as: ["Softimage hierarchy"]
kinds: ["3D model or scene"]
extensions: ["hrc"]
mime_types: []
platforms: ["IRIX", "Windows"]
developers: ["Softimage"]
first_released: "<=1999"
date_basis: "sourced limit: IVCON's reader with an example of version 3.00 is from 1999"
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

# Softimage HRC model

A model file of the animation program Softimage 3D, in its text form. It holds a tree of models with polygon meshes, materials and textures.

## How to recognise it

The first line of version 3 is `HRCH: Softimage 4D Creative Environment v3.00`. An older text form starts with `SOFTIMAGE 4D Creative Environment`, the version, and `"ASCII"`.

## Versions and variants

| Size | Meaning |
|---|---|
| First line | Form |
| `SOFTIMAGE 4D Creative Environment v 1.6 "ASCII"` | blocks `MODL` and `PMSH`; one file for the model, one for the mesh |
| `HRCH: Softimage 4D Creative Environment v3.00` | nested blocks `model`, `mesh`, `material`, `texture` in one file |

A binary form isn't described in the sources of this page.

## What opens it

| Program | What it does |
|---|---|
| IVCON | reads and writes the text form of version 3 |
| Surface Evolver | writes the text form of version 1.6 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- John Burkardt: [reader and writer in IVCON, with an example file in a comment](https://github.com/johannesgerer/jburkardt-cpp/blob/92f5302e9442757b4a1f8e4f335b34395847c096/ivcon/ivcon.cpp) (free, open source)
- Surface Evolver: [writer for version 1.6](https://github.com/kashif/evolver/blob/311714617a630afabf72411bff184f3c42b4aa58/src/softimag.c) (source)
- [Avid Softimage 3D 4.0](https://archive.org/details/avidsoftimage3d4.0english), CD 4: the manuals of the program as PDF and as web pages, in English and Japanese. The set also has files for getting round the copy protection
- [Softimage 3D 4.0 Library CD](https://archive.org/details/softimage-3d-4.0-docs): the manuals of the program. Changed copy: the help pages were altered to work in newer browsers, and manuals of 3.8 were added

## Samples

- [Avid Softimage 3D 4.0](https://archive.org/details/avidsoftimage3d4.0english), CD 6: 11 `.hrc` files in the folder `intel/dist/plugins/actor`, and the same names in `irix/dist/plugins/actor`, such as `PT_BlowUpIcon` (14,482 bytes), `PT_FlakesIcon` (8,477), `PT_ClothExtremeIcon` (31,316) and `PT_ViewerIcon` (24,330). The set also has files for getting round the copy protection

## Original software

- [Softimage 2.61 and 2.62](https://archive.org/details/softimage-2.tar), 1993, IRIX
- [Softimage 2.6](https://archive.org/details/softimage-2.6), June 1994, IRIX
- [Softimage 3D 3.8 SP2](https://archive.org/details/soft-image-cd-3-8-sp2), 1999, IRIX and Windows NT, 3 CDs. The second and third hold sample databases and reference works
- [Softimage 3D 3.9.1](https://archive.org/details/si3d39install), 1999
- [Softimage 3D 3.9.2](https://archive.org/details/si3d_irix), IRIX
- [Avid Softimage 3D 4.0](https://archive.org/details/avidsoftimage3d4.0english), IRIX and Windows NT, 6 CDs. Changed copy: the set also has files for getting round the copy protection; no unchanged copy was found

## Related formats

- [Softimage PIC](../s/softimage-pic.md): the pictures of the same program

## Technical specification

**Version 3.** Words and numbers are separated by spaces and line ends. Blocks stand between `{ }`.

| Part of a model | Contents |
|---|---|
| `name` | in quotation marks |
| `scaling`, `rotation`, `translation` | three numbers each |
| `mesh` | the lists below |

| Part of a mesh | Contents |
|---|---|
| `flag`, `discontinuity` | for example `( PROCESS )` and `60.000` |
| `vertices n` | one line per point: `[i] position x y z`, numbered from 0 |
| `polygons n` | per face `[i] nodes k` and a list; then `material` and its number |
| `edges n` | `[i] vertices a b` |

A node, one corner of a face, is `[j] vertex v normal x y z uvTexture u v vertexColor r g b a`. The parts of the colour run up to 255.

After the models come `material [n]` with a name, the shading type (for example `PHONG`), `ambient`, `diffuse`, `specular`, `exponent`, `reflectivity`, `transparency`, `refracIndex`, `glow` and `coc`, and `texture [n]` with the file name, the kind of projection, repeats, scale and offset, and the strength of its effects.

**Version 1.6**, as the Surface Evolver writes it. The model file has a block `MODL "name"` with the type `PMSH`, and `scal`, `rot` and `trans`. The mesh file has a block `PMSH "name"`: the word `vertex` with a count, then lines with a number (from 1) and x, y and z; then the word `polygon` with a count, and lines with four point numbers. A triangle repeats its last point.

## Open questions and notes

- The two sources describe different versions, so neither confirms the other.
- In IVCON's example the edges are numbered from 1, while points and faces start at 0.

## Sources

- [reader and writer in IVCON, with an example file in a comment](https://github.com/johannesgerer/jburkardt-cpp/blob/92f5302e9442757b4a1f8e4f335b34395847c096/ivcon/ivcon.cpp)
- [writer for version 1.6](https://github.com/kashif/evolver/blob/311714617a630afabf72411bff184f3c42b4aa58/src/softimag.c)
